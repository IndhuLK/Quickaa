import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../config/firebase";
import {
  CheckCircle,
  AlertTriangle,
  CreditCard,
  MapPin,
} from "lucide-react";

const CustomerDetails = () => {
  const { customerId } = useParams();
  const { state } = useLocation();
  const [customer, setCustomer] = useState(state || null);

  useEffect(() => {
    if (!customer && customerId) {
      const unsub = onSnapshot(doc(db, "users", customerId), (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setCustomer({
            id: doc.id,
            name: data.displayName || data.name || "Unknown User",
            status: data.status || "Active",
            phone: data.phoneNumber || "N/A",
            email: data.email || "N/A",
            joined: data.createdAt ? new Date(data.createdAt.toDate()).toLocaleDateString() : "N/A",
            orders: data.ordersCount || 0,
            completed: data.completedOrders || 0,
            cancelled: data.cancelledOrders || 0,
            spent: `₹${data.totalSpent || 0}`,
            avgOrder: `₹${data.avgOrderValue || 0}`,
            addresses: data.addresses || [] // Assuming array of address objects
          });
        }
      });
      return () => unsub();
    }
  }, [customerId, customer]);

  // Fallback if still loading or not found
  if (!customer) return <div className="p-6">Loading...</div>;

  const data = customer;

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Customer Details
        </h2>

        <button className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600">
          Block Customer
        </button>
      </div>


      <div className="bg-rose-50 rounded-xl p-6 flex gap-6 mb-6 ">

        <div>
          <img
            src={data.photoURL || "https://via.placeholder.com/80"}
            alt="Customer"
            className="w-20 h-20 rounded-full border bg-white"
          />

          {/* Left Info */}
          <div className="flex-1 mt-5">
            <p className="text-sm text-gray-700 mb-1">
              <span className="font-medium">Customer ID:</span>{" "}
              <span className="text-blue-600">{data.id}</span>
            </p>

            <div className="flex items-center gap-1 text-sm ">
              <p>Status: {data.status}</p>
            </div>
          </div>


        </div>



        {/* Right Info */}
        <div className="ml-auto text-sm text-gray-700 space-y-2 mr-10">
          <div className="flex">
            <span className="w-36 font-bold text-right">Customer Name:</span>
            <span className="ml-2 text-red-500">{data.name}</span>
          </div>

          <div className="flex">
            <span className="w-36 font-medium text-right">Contact Number:</span>
            <span className="ml-2">{data.phone}</span>
          </div>

          <div className="flex">
            <span className="w-36 font-medium text-right">Email:</span>
            <span className="ml-2">{data.email}</span>
          </div>

          <div className="flex">
            <span className="w-36 font-medium text-right">Joined On:</span>
            <span className="ml-2">{data.joined}</span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Activity Summary */}
        <div className="h-[220px]">
          <h4 className="text-sm font-semibold text-red-500 mb-2 flex items-center gap-2">
            <CheckCircle size={14} /> Activity Summary (Last 30 Days)
          </h4>

          <div className="border border-gray-700 p-4 bg-white h-full">
            <ul className="text-l text-gray-700 space-y-5 gap-10 ml-5">
              <li>Total Orders: {data.orders}</li>
              <li>Completed Orders: {data.completed || 0}</li>
              <li>Cancelled Orders: {data.cancelled || 0}</li>
              <li>Total Spend: {data.spent}</li>
              <li>Avg Order Value: {data.avgOrder || 0}</li>
            </ul>
          </div>
        </div>

        {/* Payment Behavior */}
        <div className="h-[220px]">
          <h4 className="text-sm font-semibold text-blue-600 mb-2 flex items-center gap-2">
            <CreditCard size={14} /> Payment Behavior
          </h4>

          <div className="border border-gray-700 p-4 bg-white h-full">
            <ul className="text-l text-gray-700 space-y-5">
              <li>Preferred Payment: <strong>UPI</strong></li>
              <li>COD Usage: <strong>Enabled</strong></li>
              <li>COD Cancellations: 0</li>
            </ul>
          </div>
        </div>

        {/* Issues */}
        <div className="h-[220px]">
          <h4 className="text-sm font-semibold text-orange-500 mb-2 flex items-center gap-2">
            <AlertTriangle size={14} /> Issues & History
          </h4>

          <div className="border border-gray-700 p-4 bg-white h-full">
            <ul className="text-l text-gray-700 space-y-5">
              <li>No recent issues reported.</li>
            </ul>
          </div>
        </div>
      </div>


      {/* ================= BOTTOM ROW ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-15">
        {/* Recent Orders */}
        <div className="border border-gray-700 rounded-lg p-4 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-semibold text-green-600 flex items-center gap-2">
              <CheckCircle size={14} /> Recent Orders
            </h4>

            <button className="bg-rose-500 text-white text-xs px-3 py-1.5 rounded-md hover:bg-rose-600">
              View Order History
            </button>
          </div>

          <table className="w-full text-xs text-left border-collapse">
            {/* Header */}
            <thead>
              <tr className="font-bold text-l">
                <th className="py-1 px-2 font-medium">Order ID</th>
                <th className="py-1 px-2 font-medium">Date</th>
                <th className="py-1 px-2 font-medium">Status</th>
                <th className="py-1 px-2 font-medium text-right">Amount</th>
              </tr>
            </thead>


            {/* Body */}
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50 transition-colors">
                <td colSpan="4" className="py-2 text-center text-gray-400">No recent orders loaded</td>
              </tr>
            </tbody>
          </table>
        </div>


        {/* Saved Addresses */}
        <div className="bg-rose-100 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-red-500 mb-3 flex items-center gap-2">
            <MapPin size={14} /> Saved Addresses
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
            {data.addresses && data.addresses.length > 0 ? data.addresses.map((addr, idx) => (
              <div key={idx}>
                <p className="font-medium">{addr.type || "Home"}:</p>
                <p>
                  {addr.line1}, {addr.line2}
                  <br />
                  {addr.city}, {addr.zip}
                </p>
              </div>
            )) : (
              <p>No saved addresses.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
