import React from "react";
import { useParams, useLocation } from "react-router-dom";
import {
 
  
  CheckCircle,
  AlertTriangle,
  CreditCard,
  MapPin,
} from "lucide-react";

const CustomerDetails = () => {
  // ✅ Hooks INSIDE component
  const { customerId } = useParams();
  const { state: customer } = useLocation();

  // Fallback static data (page refresh case)
  const fallbackCustomer = {
    id: customerId,
    name: "Rajesh Kumar",
    status: "Active",
    phone: "+91 9XXXXXX320",
    email: "spicehub@restaurant.com",
    joined: "18 Sep 2025",
    orders: 24,
    completed: 22,
    cancelled: 2,
    spent: "₹12,450",
    avgOrder: "₹519",
  };

  const data = customer || fallbackCustomer;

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
          src=""
          alt="Customer"
          className="w-20 h-20 rounded-full border"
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
        <li>Completed Orders: {data.completed}</li>
        <li>Cancelled Orders: {data.cancelled}</li>
        <li>Total Spend: {data.spent}</li>
        <li>Avg Order Value: {data.avgOrder}</li>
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
        <li>COD Cancellations: 1</li>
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
        <li>High cancellation rate – Jan 05</li>
        <li>Multiple COD cancellations – Dec 2025</li>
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
      {["Active", "Delivered", "Cancelled", "Cancelled"].map(
        (status, i) => (
          <tr
            key={i}
            className="hover:bg-gray-50 transition-colors"
          >
            <td className="py-2">ORD-88921</td>
            <td className="py-2">11.01.2025</td>
            <td className="py-2">{status}</td>
            <td className="py-2 text-right">₹450</td>
          </tr>
        )
      )}
    </tbody>
  </table>
</div>


        {/* Saved Addresses */}
        <div className="bg-rose-100 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-red-500 mb-3 flex items-center gap-2">
            <MapPin size={14} /> Saved Addresses
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <p className="font-medium">Home:</p>
              <p>
                12, Lake View Road,
                <br />
                T Nagar, Chennai – 600017
              </p>
            </div>
            <div>
              <p className="font-medium">Home:</p>
              <p>
                12, Lake View Road,
                <br />
                T Nagar, Chennai – 600017
              </p>
            </div>

            <div>
              <p className="font-medium">Work:</p>
              <p>
                RMZ Millenia Business Park,
                <br />
                Chennai – 600096
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
