import { useEffect, useState } from "react";
import { CreateEmp, DeleteEmp, GetEmpData, UpdateEmp } from "./Services";

const Table = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    address: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [empData, setEmpData] = useState([]);
  const [editId, setEditId] = useState(null);

  // ✅ Validation function for each field
  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) error = `${name} is required`;
        else if (!/^[A-Za-z]+$/.test(value))
          error = `${name} must contain only alphabets`;
        break;

      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/.test(value))
          error = "Email must be a valid Gmail address";
        break;

      case "contactNumber":
        if (!value.trim()) error = "Contact Number is required";
        else if (!/^[0-9]{10}$/.test(value))
          error = "Contact Number must be exactly 10 digits";
        break;

      case "address":
        if (!value.trim()) error = "Address is required";
        else if (value.length < 5)
          error = "Address must be at least 5 characters long";
        break;

      case "country":
        if (!value.trim()) error = "Country is required";
        else if (!/^[A-Za-z\s]+$/.test(value))
          error = "Country must contain only alphabets";
        break;

      default:
        break;
    }
    return error;
  };

  // ✅ Live input restriction
  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (["firstName", "lastName"].includes(name)) {
      if (!/^[A-Za-z]*$/.test(value)) return; // block invalid chars
    }

    if (name === "contactNumber") {
      if (!/^[0-9]*$/.test(value)) return; // only numbers
    }

    if (name === "country") {
      if (!/^[A-Za-z\s]*$/.test(value)) return; // only alphabets + space
    }

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, formattedValue),
    }));
  };

  // ✅ Validate whole form on submit
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });
    return newErrors;
  };

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      alert("❌ Form has errors. Please fix them before submitting.");
      return; // 🚫 stop submission
    }

    if (editId) {
      await UpdateEmp({ ...formData, id: editId });
      setEditId(null);
    } else {
      await CreateEmp(formData);
    }

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      contactNumber: "",
      address: "",
      country: "",
    });
    loadData();
  };

  // ✅ Load employees
  const loadData = async () => {
    const data = await GetEmpData();
    setEmpData(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Employee Form</h2>
      <form onSubmit={handleSubmit}>
        {["firstName", "lastName", "email", "contactNumber", "address", "country"].map((field) => (
          <div key={field} style={{ marginBottom: "10px" }}>
            <label style={{ width: "120px", display: "inline-block" }}>
              {field}
            </label>
            <input
              type={field === "email" ? "email" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              maxLength={field === "contactNumber" ? 10 : 50}
              placeholder={`Enter ${field}`}
              style={{ marginLeft: "10px" }}
            />
            {errors[field] && (
              <span style={{ color: "red", marginLeft: "10px" }}>
                {errors[field]}
              </span>
            )}
          </div>
        ))}
        <button type="submit">{editId ? "Update" : "Submit"}</button>
      </form>

      <h3>Employee Data</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Address</th>
            <th>Country</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {empData.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.contactNumber}</td>
              <td>{emp.address}</td>
              <td>{emp.country}</td>
              <td>
                <button
                  onClick={() => {
                    setEditId(emp.id);
                    setFormData(emp);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => DeleteEmp(emp.id).then(loadData)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
