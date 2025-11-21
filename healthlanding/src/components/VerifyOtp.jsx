import React from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";

const VerifyOtp = () => {
    const [otp , setOtp] = useState("");
    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email;
     const handleVerify = async (e) => {
        e.preventDefault();

        try{
            const res = await api.post("auth/verify-otp", {email , otp });
            toast.success("OTP Verified !");
            navigate("/reset-password", {state : {email , otp}});
        }
        catch(err){
            toast.error(err.response?.data?.message || "Invalid OTP");
        }
     };

     return(
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
                    Verify Otp
                </h2>
                <form onSubmit={handleVerify}
                className="space-y-4">
                    <input
            type="text"
            required
            maxLength="6"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700"
          >
            Verify OTP
          </button>
                </form>
            </div>
        </div>
     );
};
export default VerifyOtp;