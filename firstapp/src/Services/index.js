import axios from "axios";
import { baseUrl } from "../baseUrl";


//for getting data from api
export const GetEmpData = async () => {
    try {
        const res = await axios.get(baseUrl);
        return res.data;
    } catch (error) {
        return error.message;
    }
};

//for creating data for API
export const CreateEmp = async (item) => {
    try {
        const res = await axios.post(baseUrl, item);
        return res.data;
    } catch (error) {
        return error.message;
    }
};


export const UpdateEmp = async (item) => {
    try {
        const res = await axios.put(`${baseUrl}/${item.id}`, item);

        return res.data;
    } catch (error) {
        return error.message;
    }
};

export const DeleteEmp = async (id) => {
    try {
        const res = await axios.delete(`${baseUrl}/${id}`);

        return res.data;
    } catch (error) {
        return error.message;
    }
};