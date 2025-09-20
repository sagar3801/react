import { useState } from "react";
import "./Form.css";
import { fieldName } from "./FormFiledName";

const Form = () => {
const initialValue = {
    firstName: "",
    lastName: "",
    fatherName: "",
    address: "",
    emailId: "",
    phone: "",
    resume: null,
};

const [formData, setFormData] = useState(initialValue);

const handleOnChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
    ...prev,
    [name]: type === "file" ? files[0] : value,
    }));
};

const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData, "FormData");
};

const handleReset = () => {
    setFormData(initialValue);
};

return (
    <div>
    <div className="head">Form Example</div>
    <div className="formContainer">
        <form className="formItem" onSubmit={handleSubmit}>
        {fieldName.map((item, index) => (
            <div className="formElement" key={index}>
            <div className="lableName">{item.labelName}</div>
            <input
                className="inputField"
                name={item.name}
                placeholder={item.placeholder}
                type={item.type}
                value={item.type !== "file" ? formData[item.name] || "" : ""}
                onChange={handleOnChange}
            />
            </div>
        ))}

        <div className="btnContainer">
            <button className="btn submit" type="submit">Submit</button>
            <button className="btn reset" type="button" onClick={handleReset}>Reset</button>
            <button className="btn cancel" type="button">Cancel</button>
        </div>
        </form>
    </div>
    </div>
);
};

export default Form;
