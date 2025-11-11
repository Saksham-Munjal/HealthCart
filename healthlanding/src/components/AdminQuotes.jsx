import React from "react";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";

function AdminQuotes() {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);
   
    const fetchQuotes = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/quotes", 
                { withCredentials: true });
            setQuotes(response.data);
        }
        catch (err) {
            console.error("Error fetching quotes:", err.response?.data || err);
            toast.error("Failed to fetch quotes. Please try again.");
        }
        finally {
            console.log("Fetch quotes attempt finished.");
            setLoading(false);
        }   
    };

    useEffect(() => {
        fetchQuotes();
    }, []);

    const handleStatusChange = async (quoteId, newStatus) => {
        try {
            const response = await axios.put(
                `http://localhost:8080/api/quotes/${quoteId}/status`,
                { status: newStatus },
                { withCredentials: true }
            );
            setQuotes((prevQuotes) =>
                prevQuotes.map((quote) =>
                    quote._id === quoteId ? response.data.quote : quote
                )
            );
            toast.success("Quote status updated successfully!");
        } catch (err) {
            console.error("Error updating quote status:", err.response?.data || err);
            toast.error("Failed to update quote status. Please try again.");
        }
    };

    const handleDelete = async (quoteId) => {
         if (!window.confirm("Are you sure you want to delete this quote?")) return;
        try {
            await axios.delete(`http://localhost:8080/api/quotes/${quoteId}`,
                { withCredentials: true });
            setQuotes((prevQuotes) =>
                prevQuotes.filter((quote) => quote._id !== quoteId)
            );
            toast.success("Quote deleted successfully!");
        } catch (err) {
            console.error("Error deleting quote:", err.response?.data || err);
            toast.error("Failed to delete quote. Please try again.");
        }
    };

    if(loading){
       return(
       <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-900 dark:text-white text-xl">Loading quotes...</p>
       </div>
       );
    }
 

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-8 dark:text-white"
                >Manage Quote Requests
                </h2>

                {quotes.length === 0 ? (
                    <p className="text-center text-gray-900 dark:text-white"
                    >No quote requests found.
                    </p>
                ) : (
                    <>
                    {/*Desktop View*/}
                    <div className=" hidden md:block overflow-x-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                        <table className="w-full text-left text-gray-900 dark:text-white">
                            <thead>
                                <tr className="border-b border-gray-300 dark:border-gray-700">
                                    <th className="py-2 px-4 ">Name</th>
                                    <th className="py-2 px-4 ">Company</th>
                                    <th className="py-2 px-4 ">Quantity</th>
                                    <th className="py-2 px-4 ">Status</th>
                                    <th className="py-2 px-4 ">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {quotes.map((quote) => (
                                    <tr 
                                    key={quote._id} 
                                    className="border-b border-gray-300 dark:border-gray-700"
                                    >
                                        <td className="py-2 px-4 ">{quote.name}</td>
                                        <td className="py-2 px-4 ">{quote.company || 'N/A'}</td>
                                        <td className="py-2 px-4 ">{quote.quantity}</td>
                                        <td className="py-2 px-4 ">
                                            <span
                                                className={`px-2 py-1 rounded-full text-sm font-semibold ${
                                                    quote.status === 'pending'
                                                        ? 'bg-yellow-200 text-yellow-800'
                                                        : quote.status === 'approved'
                                                        ? 'bg-green-200 text-green-800'
                                                        : 'bg-red-200 text-red-800'
                                                }`}
                                            >
                                                {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="py-2 px-4  flex justify-end gap-2">
                                            {quote.status === "pending" && (
                                            <button
                                                onClick={() =>
                                                    handleStatusChange(quote._id, "approved" )}
                                                    className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                                                    >
                                                        Mark Approved
                                                    </button>
                                            )}
                                                     <button
                                            onClick={() => handleDelete(quote._id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
                                       >
                                        Delete
                                         </button>
                                         </td>
                                         </tr>
                                ))}
                                </tbody>
                                </table>
                                </div>

                            {/*Mobile Card View*/}  
                            <div className="md:hidden space-y-4">
                            {quotes.map((quote) => (
                            <div
                            key={quote._id}
                            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md"
                            >
                               <div className="flex justify-between items-center mb-2">
                               <h3
                               className="text-lg font-semibold text-gray-900 dark:text-white">
                                {quote.name}
                               </h3>
                                <span
                                                className={`px-2 py-1 rounded-full text-sm font-semibold ${
                                                    quote.status === 'pending'
                                                        ? 'bg-yellow-200 text-yellow-800'
                                                        : quote.status === 'approved'
                                                        ? 'bg-green-200 text-green-800'
                                                        : 'bg-red-200 text-red-800'
                                                }`}
                                            >
                                                {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                                            </span>
                                            </div>

                                            <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                                            <strong>Company:</strong>  {quote.company || "N/A"}
                                            </p>

                                             <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                                            <strong>Quantity:</strong>  {quote.quantity }
                                            </p>

                                             <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                                            <strong>Message:</strong>  {quote.message || "-"}
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {quote.status === "pending" && (
                                                    <button
                                                    onClick={()=> handleStatusChange(quote._id, "approved")}
                                                    className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition text-center">
                                                        Approve 
                                                    </button>
                                                )}
                                                 <button
                                                    onClick={() => handleDelete(quote._id)}
                                                        className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition text-center"
                                                        >
                                                         Delete
                                                    </button>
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
export default AdminQuotes;


                    