import React from "react";
import { Filter, Download } from "lucide-react";
import DateSelector from "./DateSelector";

const Orders = () => {
  const orderData = [
    {
      id: "#FD1023",
      date: "10 Jan, 1:45 PM",
      slot: "Immediately",
      restaurant: "Spice Hub",
      partner: "Ramesh",
      customer: "Rahul",
      amount: "₹540",
      status: "Delivered",
      statusColor: "text-emerald-500",
      actions: ["View"],
    },
    {
      id: "#FD1024",
      date: "10 Jan, 1:45 PM",
      slot: "Immediately",
      restaurant: "Burger Town",
      partner: "Sakthi",
      customer: "Revathi",
      amount: "₹320",
      status: "Out For Delivery",
      statusColor: "text-blue-500",
      actions: ["View", "Track Partner", "Cancel"],
    },
    {
      id: "#FD1025",
      date: "10 Jan, 1:45 PM",
      slot: "Immediately",
      restaurant: "Food palace",
      partner: "-",
      customer: "Ramesh",
      amount: "₹680",
      status: "Preparing",
      statusColor: "text-amber-500",
      actions: ["View", "Notify Restaurant", "Cancel"],
    },
    {
      id: "#FD1026",
      date: "10 Jan, 1:45 PM",
      slot: "Immediately",
      restaurant: "Food palace",
      partner: "Raju",
      customer: "Rocky",
      amount: "₹780",
      status: "Cancelled",
      statusColor: "text-rose-500",
      actions: ["View", "Refund"],
    },
  ];

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">
      {/* ===== HEADER ACTIONS ===== */}
      <div className="flex justify-end items-center gap-2 md:gap-3 mb-4 flex-wrap">
        <DateSelector />

        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 transition-colors hover:bg-rose-100">
          <Filter size={14} /> <span className="hidden sm:inline">Filter</span>
        </button>

        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 transition-colors hover:bg-rose-100">
          <Download size={14} /> <span className="hidden sm:inline">Download</span>
        </button>
      </div>

      {/* ===== TABLE CONTAINER (Scroller Removed) ===== */}
      <div className="bg-white rounded-xl border border-amber-200/60 shadow-sm overflow-hidden">
        <table className="w-full border-collapse text-left table-auto">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500">
              <th className="px-3 md:px-6 py-4 text-[10px] md:text-xs font-bold">Order ID</th>
              <th className="hidden lg:table-cell px-4 py-4 text-[10px] md:text-xs font-bold">Date & Time</th>
              <th className="hidden xl:table-cell px-4 py-4 text-[10px] md:text-xs font-bold">Time Slot</th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold">Restaurant</th>
              <th className="hidden md:table-cell px-4 py-4 text-[10px] md:text-xs font-bold">Partner</th>
              <th className="hidden sm:table-cell px-4 py-4 text-[10px] md:text-xs font-bold">Customer</th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold">Amount</th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold">Status</th>
              <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {orderData.map((order, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 md:px-6 py-4 text-[10px] md:text-xs font-bold text-rose-400">
                  {order.id}
                </td>
                <td className="hidden lg:table-cell px-4 py-4 text-[10px] md:text-xs text-gray-600 font-medium">
                  {order.date}
                </td>
                <td className="hidden xl:table-cell px-4 py-4 text-[10px] md:text-xs text-gray-600 font-medium">
                  {order.slot}
                </td>
                <td className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold text-gray-900 truncate max-w-[80px] md:max-w-none">
                  {order.restaurant}
                </td>
                <td className="hidden md:table-cell px-4 py-4 text-[10px] md:text-xs text-gray-600 font-medium">
                  {order.partner}
                </td>
                <td className="hidden sm:table-cell px-4 py-4 text-[10px] md:text-xs text-gray-600 font-medium">
                  {order.customer}
                </td>
                <td className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold text-gray-900">
                  {order.amount}
                </td>
                <td className={`px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold ${order.statusColor}`}>
                  {order.status}
                </td>

                <td className="px-3 md:px-4 py-4 text-[10px] font-bold text-gray-500 text-right whitespace-nowrap">
                  <span className="cursor-pointer hover:text-rose-500">View</span>
                  {/* Hide extra actions on very small screens to save space */}
                  <span className="hidden md:inline">
                    {order.actions.slice(1).map((action, i) => (
                      <span key={i}>
                        <span className="mx-1 text-gray-300">|</span>
                        <span className="cursor-pointer hover:text-rose-500">{action}</span>
                      </span>
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;