import { Grid, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import FormControlLabel from '@mui/material/FormControlLabel';
import Modal from '@mui/material/Modal';
import Radio from '@mui/material/Radio';
import RadioGroup from "@mui/material/RadioGroup";
import Typography from '@mui/material/Typography';
import React, { useEffect, useState } from 'react';
import { EmpFieldName } from './EmployeeFormField';
import { CreateEmp, DeleteEmp, GetEmpData, UpdateEmp } from './Services';
import './Table.css';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

const Table = () => {
    const [formMode, setFormMode] = useState("add");
    const [show, setShow] = useState(false);
    const [empData, setEmpData] = useState([]);
    const [viewData, setViewData] = useState([]);
    const [error, setError] = useState('');
    const [open, setOpen] = React.useState(false);
    const [searchQuerry, setSearchQuerry] = useState(""); // should be string

    const handleClose = () => setOpen(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        gender: '',
        address: "",
        contactNo: "",
        emailId: "",
        country: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Fetch employees
    const fetchData = async () => {
        try {
            const data = await GetEmpData();
            if (Array.isArray(data)) {
                setEmpData(data);
            } else if (data && Array.isArray(data.employees)) {
                setEmpData(data.employees);
            } else {
                setEmpData([]);
            }
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Manual Validation
    const validateForm = () => {
        if (!formData.firstName.trim()) return "First Name is required";
        if (!formData.lastName.trim()) return "Last Name is required";
        if (!formData.gender) return "Gender is required";
        if (!formData.address.trim()) return "Address is required";
        if (!/^[0-9]{10}$/.test(formData.contactNo)) return "Contact must be 10 digits";
        if (!formData.emailId.includes("@")) return "Enter a valid Email ID";
        if (!formData.country.trim()) return "Country is required";
        return null;
    };

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        const payload = {
            id: formMode === "update" ? formData.id : undefined,
            firstName: formData.firstName,
            lastName: formData.lastName,
            gender: formData.gender,
            address: formData.address,
            contactNo: formData.contactNo,
            emailId: formData.emailId,
            country: formData.country,
        };

        try {
            formMode !== "add"
                ? await UpdateEmp(payload)
                : await CreateEmp(payload);

            fetchData();
            handleReset();
            setShow(false);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    const handleUpdate = (item) => {
        setShow(true);
        setFormMode("update");
        setFormData({ ...item });
    };

    const handleCancel = () => {
        setShow(false);
        setFormMode("add");
        setError("");
    };

    const handleadd = () => {
        setShow(true);
        setFormMode("add");
        setError("");
    };

    const handleOpen = (item) => {
        setOpen(true);
        setViewData(item);
    };

    const handleReset = () => {
        setShow(false);
        setFormData({
            firstName: "",
            lastName: "",
            gender: '',
            address: "",
            contactNo: "",
            emailId: "",
            country: "",
        });
        setError("");
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this?");
        if (!confirmDelete) return;
        try {
            await DeleteEmp(id);
            fetchData();
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>
            {/* Modal for viewing employee */}
            <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                open={open}
                onClose={handleClose}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{ backdrop: { timeout: 500 } }}
            >
                <Fade in={open}>
                    <Box sx={style}>
                        <Typography variant="h6" component="h2" className="modalTitle">
                            {`${viewData.firstName} ${viewData.lastName} Details`}
                        </Typography>
                        <Grid container spacing={2} sx={{ marginTop: 2 }}>
                            <Grid item xs={6}><b>FirstName:</b> {viewData.firstName}</Grid>
                            <Grid item xs={6}><b>LastName:</b> {viewData.lastName}</Grid>
                            <Grid item xs={6}><b>Address:</b> {viewData.address}</Grid>
                            <Grid item xs={6}><b>Gender:</b> {viewData.gender}</Grid>
                            <Grid item xs={6}><b>Contact No:</b> {viewData.contactNo}</Grid>
                            <Grid item xs={6}><b>Email-Id:</b> {viewData.emailId}</Grid>
                            <Grid item xs={6}><b>Country:</b> {viewData.country}</Grid>
                        </Grid>
                    </Box>
                </Fade>
            </Modal>

            <div className="tableCont">
                {show ? (
                    <div className="empform">
                        <form onSubmit={handleSubmit}>
                            <div className="formHead">
                                {formMode !== "add" ? "Update Employee" : "Create Employee"}
                            </div>

                            {error && <p style={{ color: "red" }}>{error}</p>}

                            <Grid container spacing={2} className="formFields">
                                {EmpFieldName.map((item, index) => (
                                    <Grid item key={index} sm={6} xs={12} md={4} lg={3}>
                                        {item.type === "radio" ? (
                                            <Grid sx={{ display: "flex", alignItems: "center" }}>
                                                <Grid sx={{ fontWeight: 500, color: '#807f7fff', marginRight: 4, fontSize: '18px' }}>{item.labelName}</Grid>
                                                <RadioGroup
                                                    row
                                                    name="gender"
                                                    value={formData.gender}
                                                    onChange={handleChange}
                                                >
                                                    <FormControlLabel value="male" control={<Radio />} label="Male" />
                                                    <FormControlLabel value="female" control={<Radio />} label="Female" />
                                                </RadioGroup>
                                            </Grid>
                                        ) : (
                                            <TextField
                                                size="small"
                                                fullWidth
                                                name={item.name}
                                                value={formData[item.name]}
                                                variant="outlined"
                                                label={item.labelName}
                                                onChange={handleChange}
                                            />
                                        )}
                                    </Grid>
                                ))}
                            </Grid>

                            <Grid className="btnContainer">
                                <Button variant="contained" color="primary" type="submit">
                                    {formMode !== "add" ? "Update" : "Submit"}
                                </Button>
                                <Button variant="contained" color="warning" onClick={handleReset}>
                                    Reset
                                </Button>
                                <Button variant="contained" color="error" onClick={handleCancel}>
                                    Cancel
                                </Button>
                            </Grid>
                        </form>
                    </div>
                ) : null}

                <div className="searchCont">
                    {formMode !== 'add' ? null : (
                        <button className="addBtn" onClick={handleadd}>+ Add</button>
                    )}
                    <input
                        type="search"
                        className="search"
                        placeholder="Search....!"
                        onChange={(e) => setSearchQuerry(e.target.value)}
                    />
                </div>

                <div className="tableContainer">
                    <table>
                        <thead>
                            <tr className="tableRow">
                                <th>Sr.No</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Gender</th>
                                <th>Address</th>
                                <th>Contact No</th>
                                <th>Email-ID</th>
                                <th>Country</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.isArray(empData) && empData.length > 0 &&
                                empData.filter((item) =>
                                    item.firstName.toLowerCase().includes(searchQuerry.toLowerCase()) ||
                                    item.lastName.toLowerCase().includes(searchQuerry.toLowerCase()) ||
                                    item.address.toLowerCase().includes(searchQuerry.toLowerCase()) ||
                                    item.country.toLowerCase().includes(searchQuerry.toLowerCase()) ||
                                    item.emailId.toLowerCase().includes(searchQuerry.toLowerCase()) ||
                                    item.contactNo.toLowerCase().includes(searchQuerry.toLowerCase())
                                ).map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>{item.firstName}</td>
                                        <td>{item.lastName}</td>
                                        <td>{item.gender}</td>
                                        <td>{item.address}</td>
                                        <td>{item.contactNo}</td>
                                        <td>{item.emailId}</td>
                                        <td>{item.country}</td>
                                        <td>
                                            <div className="actionBtnContainer">
                                                <button className="btnView" onClick={() => handleOpen(item)}>View</button>
                                                <button className="btnUpdate" onClick={() => handleUpdate(item)}>Edit</button>
                                                <button className="btnDelete" onClick={() => handleDelete(item.id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Table;
