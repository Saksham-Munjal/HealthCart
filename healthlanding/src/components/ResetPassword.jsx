import React, { useState } from "react";
import {useNavigate,useLocation} from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";
import { Eye,EyeOff } from 'lucide-react';

const ResetPassword =()=>{
    const navigate = useNavigate();
    const [password,setPassword] = useState("");
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);

    const { email } = location.state || {}; 

    const handleReset = async (e) =>{
        e.preventDefault();
        
    try {
      const res = await api.post("/auth/reset-password", {
        email,
        newPassword : password,
      });
      toast.success(res.data.message || "Password updated successful!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update password");
    }
  };
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
          Reset Password
        </h2>
        <div className="relative">
        <form onSubmit={handleReset} className="space-y-4">
          <input
            type={showPassword ? 'text' : 'password'}
            required
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <span>
                      <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 cursor-pointer text-gray-600 dark:text-gray-300 text-lg"
                          title="Show / Hide Password"
                        >
                          {showPassword ?  (
                          <EyeOff size={20} />
                          ):(
                            <Eye size={20} />)}
                        </button>
                        </span>
          
           <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 disabled:opacity-50"
          >
            Reset Password
          </button>
        
        </form>
         
        </div>
      </div>
    </div>
  );
}
export default ResetPassword;