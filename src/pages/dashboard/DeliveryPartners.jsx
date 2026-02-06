import React, { useState } from "react";
import { Filter, Download, Star, AlertTriangle } from "lucide-react";
import DateSelector from "./DateSelector";

const DeliveryPartners = () => {
  const [activeTab, setActiveTab] = useState("All Partners");

  const allPartnersData = [
    { id: "DP-1023", name: "Arun k", status: "Online", statusColor: "bg-green-500", vehicle: "Bike", rating: "4.1", orders: 8, earnings: "₹940", cod: "₹320" },
    { id: "DP-1189", name: "Priya m", status: "Offline", statusColor: "bg-red-500", vehicle: "Bike", rating: "4.3", orders: 6, earnings: "₹320", cod: "₹0" },
    { id: "DP-1302", name: "Mohan S", status: "On Duty", statusColor: "bg-amber-400", vehicle: "Bicycle", rating: "-", orders: 7, earnings: "₹680", cod: "₹680" },
    { id: "DP-1411", name: "Ravichandran M", status: "Suspended", statusColor: "bg-orange-400", vehicle: "EV", rating: "4.8", orders: 0, earnings: "₹0", cod: "₹0" },
  ];

  const pendingData = [
    { id: "DP-1023", name: "Arun k", phone: "98xxxx21", vehicle: "Bike", kyc: "Uploaded", applied: "2 Hrs ago" },
    { id: "DP-1189", name: "Priya m", phone: "99xxxx45", vehicle: "Bicycle", kyc: "Partial", applied: "1 Day ago" },
  ];

  const suspendedData = [
    { id: "DP-1411", name: "Ravichandran M", area: "Anna Nagar", reason: "Multiple Cancellations", date: "10 Jan 2026" }
  ];

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen font-sans">
      
      {/* ===== TAB NAVIGATION & ACTIONS ===== */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div className="flex items-center gap-2 text-[13px] font-medium text-gray-500">
          <button 
            onClick={() => setActiveTab("All Partners")}
            className={`transition-colors ${activeTab === "All Partners" ? "text-rose-400 font-bold" : "hover:text-gray-800"}`}
          >
            All Partners
          </button>
          <span className="text-gray-300">|</span>
          <button 
            onClick={() => setActiveTab("Pending Approval")}
            className={`transition-colors ${activeTab === "Pending Approval" ? "text-rose-400 font-bold" : "hover:text-gray-800"}`}
          >
            Pending Approval (2)
          </button>
          <span className="text-gray-300">|</span>
          <button 
             onClick={() => setActiveTab("Suspended")}
             className={`transition-colors ${activeTab === "Suspended" ? "text-rose-400 font-bold" : "hover:text-gray-800"}`}
          >
            Suspended (1)
          </button>
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto">
          <DateSelector />
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-2 rounded-lg text-rose-500 text-[11px] font-bold border border-rose-100">
            <Filter size={14} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-2 rounded-lg text-rose-500 text-[11px] font-bold border border-rose-100">
            <Download size={14} /> Download
          </button>
        </div>
      </div>

      {/* ===== TABLE CONTAINER (Scroller Removed) ===== */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse table-auto">
          <thead>
            <tr className="border-b border-gray-100 text-gray-800 font-bold text-[12px]">
              <th className="px-4 md:px-6 py-5">Partner ID</th>
              <th className="px-2 md:px-4 py-5">Name</th>
              
              {activeTab === "All Partners" && (
                <>
                  <th className="px-2 md:px-4 py-5">Status</th>
                  <th className="hidden md:table-cell px-4 py-5">Vehicle</th>
                  <th className="hidden sm:table-cell px-4 py-5 text-center">Rating</th>
                  <th className="hidden lg:table-cell px-4 py-5">Today Orders</th>
                  <th className="px-2 md:px-4 py-5">Today Earnings</th>
                  <th className="hidden xl:table-cell px-4 py-5">COD Collected</th>
                </>
              )}

              {activeTab === "Pending Approval" && (
                <>
                  <th className="px-2 md:px-4 py-5">Phone</th>
                  <th className="hidden md:table-cell px-4 py-5">Vehicle</th>
                  <th className="px-2 md:px-4 py-5">KYC Status</th>
                  <th className="hidden sm:table-cell px-4 py-5">Applied On</th>
                </>
              )}

              {activeTab === "Suspended" && (
                <>
                  <th className="px-2 md:px-4 py-5">Area</th>
                  <th className="px-2 md:px-4 py-5 text-rose-500">Reason</th>
                  <th className="hidden sm:table-cell px-4 py-5">Suspended On</th>
                </>
              )}
              
              <th className="px-4 py-5 text-right pr-6 md:pr-10">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {activeTab === "All Partners" && allPartnersData.map((p, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                <td className="px-4 md:px-6 py-5 font-bold text-rose-400">{p.id}</td>
                <td className="px-2 md:px-4 py-5 font-medium text-gray-700">{p.name}</td>
                <td className="px-2 md:px-4 py-5">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${p.statusColor}`}></div>
                    <span className="font-medium text-gray-600 hidden sm:inline">{p.status}</span>
                  </div>
                </td>
                <td className="hidden md:table-cell px-4 py-5 text-gray-600">{p.vehicle}</td>
                <td className="hidden sm:table-cell px-4 py-5 font-medium">
                  <div className="flex items-center justify-center gap-1">
                    <Star size={12} fill={p.rating !== "-" ? "#fbbf24" : "none"} stroke={p.rating !== "-" ? "#fbbf24" : "#9ca3af"} />
                    {p.rating}
                  </div>
                </td>
                <td className="hidden lg:table-cell px-4 py-5 text-gray-600">{p.orders}</td>
                <td className="px-2 md:px-4 py-5 font-bold text-gray-900">{p.earnings}</td>
                <td className="hidden xl:table-cell px-4 py-5 font-bold text-gray-900">{p.cod}</td>
                <td className="px-4 py-5 text-right pr-6 md:pr-10">
                  <button className="font-bold text-gray-500 hover:text-gray-800">View</button>
                </td>
              </tr>
            ))}

            {activeTab === "Pending Approval" && pendingData.map((p, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                <td className="px-4 md:px-6 py-5 font-bold text-rose-400">{p.id}</td>
                <td className="px-2 md:px-4 py-5 font-medium text-gray-700">{p.name}</td>
                <td className="px-2 md:px-4 py-5 text-gray-600">{p.phone}</td>
                <td className="hidden md:table-cell px-4 py-5 text-gray-600">{p.vehicle}</td>
                <td className="px-2 md:px-4 py-5 text-gray-600">{p.kyc}</td>
                <td className="hidden sm:table-cell px-4 py-5 text-gray-600">{p.applied}</td>
                <td className="px-4 py-5 text-right pr-6 md:pr-10">
                  <button className="font-bold text-gray-500 hover:text-gray-800 underline decoration-dotted">Review</button>
                </td>
              </tr>
            ))}

            {activeTab === "Suspended" && suspendedData.map((p, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                <td className="px-4 md:px-6 py-5 font-bold text-rose-400">{p.id}</td>
                <td className="px-2 md:px-4 py-5 font-medium text-gray-700">{p.name}</td>
                <td className="px-2 md:px-4 py-5 text-gray-600">{p.area}</td>
                <td className="px-2 md:px-4 py-5 text-rose-500 font-medium italic">
                  <div className="flex items-center gap-1">
                    <AlertTriangle size={12} className="hidden xs:block" /> {p.reason}
                  </div>
                </td>
                <td className="hidden sm:table-cell px-4 py-5 text-gray-600">{p.date}</td>
                <td className="px-4 py-5 text-right pr-6 md:pr-10">
                  <button className="font-bold text-gray-500 hover:text-gray-800">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DeliveryPartners;