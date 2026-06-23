import axios from "axios";
const API=axios.create({
    
    
  baseURL: import.meta.env.VITE_API_URL || "https://mini-social-backend-9xoi.onrender.com/api",
});



export default API;
