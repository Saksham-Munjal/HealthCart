import React from "react";
import { useState } from "react";
import { toast } from 'react-toastify';
import api from "../utils/api";
import { useNavigate } from "react-router-dom";


const ForgotPassword = () => {
const[email , setEmail]=useState("");
const[loading, setLoading] = useState(false);
const navigate = useNavigate();

const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);

    try{
        const res = await api.post("/auth/forgot-password",{email});
        toast.success(res.data.message || "Otp Sent Successfully");

        navigate("/verify-otp", { state: { email } });
    }
    catch(err){
        toast.error(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
};

return(
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
                Forgot Password
                </h2>
                 <form onSubmit={handleForgot} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
</form>
        </div>
    </div>
);
};
export default ForgotPassword;