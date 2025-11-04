import React,{useEffect, useState} from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AdminUsers() {

const[users,setUsers]=useState([]);
const[loading,setLoading]=useState(true);

const fetchUsers= async()=>{
  try{
    const res= await axios.get("http://localhost:8080/api/users",{
      withCredentials:true,
    });
    setUsers(res.data);
  }
    catch(err){ 
        console.error("Error fetching users:", err.response?.data || err);
        toast.error("❌ Failed to fetch users.");
    }finally{
        setLoading(false);
    }
};

useEffect(()=>{
    fetchUsers();
},[]);

const handleDeleteUser= async(userId)=>{
    if(!window.confirm("Are you sure you want to delete this user?")) return;   
    try{
        await axios.delete(`http://localhost:8080/api/users/${userId}`,{
            withCredentials:true,
        });
        setUsers(users.filter((u)=>u._id !== userId));
        toast.success("✅ User deleted successfully!");
    }catch(err){
        console.error("Error deleting user:", err.response?.data || err);
        toast.error("❌ Failed to delete user.");
    }
};

const handlePromoteUser= async(userId)=>{
    try{
        const res= await axios.put(`http://localhost:8080/api/users/promote/${userId}`,{},{
            withCredentials:true,
        });
        setUsers(users.map((u)=> u._id === userId ? res.data : u));
        toast.success("✅ User promoted to admin successfully!");
    }catch(err){
        console.error("Error promoting user:", err.response?.data || err);
        toast.error("❌ Failed to promote user.");
    }
};

if(loading){
    return (  
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-900 dark:text-white">Loading users...</p>
    </div>
    );
}

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
               Users Management
                </h2>
                 {users.length === 0 ? (
          <p className="text-gray-900 dark:text-white">No users found.</p>
        ) : (
          <div className="overflow-x-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <table className="w-full text-left text-gray-900 dark:text-white">
              <thead>
                <tr className="border-b border-gray-300 dark:border-gray-700">
                  <th className="py-3 px-4">Username</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Created</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4">{user.username}</td>
                    <td className="py-3 px-4">{user.role}</td>
                    <td className="py-3 px-4">
                        {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <button
                      onClick={() => handleDeleteUser(user._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"
                        >
                            Delete User
                        </button>
                        {user.role !== 'admin' && (
                        <button
                          onClick={() => handlePromoteUser(user._id)}
                            className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                            >
                            Promote to Admin
                        </button>
                        )}
                    </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        )} 
        </div>
    </section>
  );
}
            

            
                
export default AdminUsers;