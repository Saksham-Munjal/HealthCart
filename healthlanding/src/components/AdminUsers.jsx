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
          <>
          <div className=" hidden md:block overflow-x-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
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
                    <td className="py-3 px-4 capitalize">{user.role}</td>
                    <td className="py-3 px-4">
                        {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 flex flex-wrap gap-2">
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


          

          {/*mobile menu*/}
        
          
          <div className="md:hidden space-y-4">
            {users.map((user) => (
              <div
                key={user._id}  
                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md dark:border-gray-700"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {user.username}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-sm font-medium 
                      ${user.role === 'admin'
                       ? 'bg-green-100 text-green-800' 
                       : 'bg-gray-100 text-gray-800'}`}>
                      {user.role}
                    </span>
                  </div>
               <p className="text-sm text-gray-500 dark:text-white mb-4">
                        joined on {new Date(user.createdAt).toLocaleDateString()}
               </p>
               <div className="flex gap-2">
                  <button
                    onClick={() => handleDeleteUser(user._id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300 text-center"
                  >
                    Delete User
                  </button>
                  {user.role !== 'admin' && (
                  <button
                    onClick={() => handlePromoteUser(user._id)} 
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 text-center"
                  >
                    Promote to Admin  
                  </button>
                  )}
               </div>
              </div>
            ))}
            </div>
           </>
        )} 
        </div>
    </section>
  );
}
            

            
                
export default AdminUsers;