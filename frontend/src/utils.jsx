import { toast } from "react-toastify";

export const handleSuccess = (msg, autoClose = 2000) => {
    toast.success(msg, {
        position: "top-right",
        autoClose: autoClose, 
        closeOnClick: true,
    })
};

export const handleError = (msg, autoClose = 2000) => {
    toast.error(msg, {
        position: "top-right", 
        autoClose: autoClose, 
        closeOnClick: true,
    })
}