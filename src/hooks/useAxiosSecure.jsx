import axios from "axios";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";

const axiosSecure = axios.create({
    baseURL:'http://localhost:5000',

})
const useAxiosSecure = () => {
    const navigate = useNavigate();
    const {logout} = useAuth();

    axiosSecure.interceptors.request.use((config)=>{
        const token = localStorage.getItem('Token');
        config.headers.authorization = `Bearer ${token}`;
        // console.log("request stop by interceptor",token);
        return config;
    },(error)=>{

    return axiosSecure;
};

export default useAxiosSecure;