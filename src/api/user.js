import axios from "axios";

const BASE_API_URL = "https://personal-task-manager-back-end.vercel.app/api/auth/register"

export const createUser = async (user) => {
    try {        
        const response = await axios.post(BASE_API_URL, user);
        return response.data
    } catch (error) {      
        console.log({ error });      
        return (error.response?.data?.message?.includes('duplicate key error') ? "Email Id exists.Please select a different one"
                : (error.response?.data?.message || 'Failed to Create User')  )          
    }
}
