import React, { useState } from "react";
import {
  Filter, Download, Star, AlertTriangle, ArrowLeft, Bike,
  Phone, Mail, Calendar, CheckCircle2, Navigation
} from "lucide-react";
import DateSelector from "./DateSelector";

import { useCollection } from "../../hooks/useCollection";

const DeliveryPartners = () => {
  const [activeTab, setActiveTab] = useState("All Partners");
  const [selectedPartner, setSelectedPartner] = useState(null);

  const { documents: partners } = useCollection('delivery_partners');

  // Filter Logic
  const allPartnersData = partners ? partners.map(p => ({
    ...p, // keep raw data
    id: p.id.substring(0, 8).toUpperCase(),
    name: p.name || "Unknown",
    status: p.status || "Offline",
    statusColor: p.status === 'Online' ? "bg-green-500" : p.status === 'On Duty' ? "bg-amber-400" : p.status === 'Suspended' ? "bg-orange-400" : "bg-red-500",
    vehicle: p.vehicleType || "Bike",
    rating: p.rating || "-",
    orders: p.totalOrders || 0,
    earnings: `₹${p.totalEarnings || 0}`,
    cod: `₹${p.codCollected || 0}`,
    phone: p.phone || "N/A",
    email: p.email || "N/A",
    kyc: p.kycStatus || "Pending",
    applied: p.createdAt ? new Date(p.createdAt.toDate()).toLocaleDateString() : "N/A",
    joinDate: p.joinedAt ? new Date(p.joinedAt.toDate()).toLocaleDateString() : "N/A",
    area: p.serviceArea || "Chennai",
    reason: p.suspensionReason || "N/A",
    date: p.suspendedAt ? new Date(p.suspendedAt.toDate()).toLocaleDateString() : "N/A"
  })) : [];

  const pendingData = allPartnersData.filter(p => p.kyc !== 'Verified' && p.status !== 'Suspended'); // Logic assumption
  const suspendedData = allPartnersData.filter(p => p.status === 'Suspended');
  // For "All Partners", we might want to exclude pending ones or show all verified. 
  // Based on original code, "All Partners" seemed to show active/working ones.
  const activePartnersList = allPartnersData.filter(p => p.status !== 'Suspended' && p.kyc === 'Verified');

  // Actually, original code "All Partners" tab had mixed statuses. Let's just default to all non-pending/suspended for "All Partners" tab if that makes sense, or just all.
  // The original allPartnersData showed Online, Offline, On Duty, Suspended.

  const displayData = activeTab === "All Partners" ? allPartnersData
    : activeTab === "Pending Approval" ? pendingData
      : suspendedData;


  const PartnerDetailView = ({ partner }) => (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header & Back Action */}
      <div className="flex justify-between items-center">
        <button onClick={() => setSelectedPartner(null)} className="flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors font-semibold text-sm">
          <ArrowLeft size={18} /> Back to Partners
        </button>
        <button className="bg-rose-500 text-white px-6 py-2 rounded-lg text-xs font-bold shadow-md hover:bg-rose-600">Suspend</button>
      </div>

      {/* Profile Info Card */}
      <div className="bg-rose-50/50 rounded-3xl p-6 border border-rose-100 flex flex-col md:flex-row gap-8 items-start">
        <div className="flex gap-4 items-center">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-sm overflow-hidden bg-gray-200">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anand" alt="profile" />
          </div>
          <div>
            <p className="text-indigo-600 font-bold text-sm">Partner Id: {partner.id}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className={`w-2.5 h-2.5 rounded-full ${partner.statusColor}`}></div>
              <span className="text-xs font-bold text-gray-700">Status: {partner.status}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><Bike size={14} /> Vehicle: {partner.vehicle}</p>
          </div>
        </div>

        <div className="flex-1 space-y-2 border-l border-rose-200/50 pl-0 md:pl-8">
          <p className="text-sm font-medium text-gray-500">Full Name: <span className="text-rose-500 font-bold">{partner.name}</span></p>
          <p className="text-xs text-gray-600">Mobile: {partner.phone}</p>
          <p className="text-xs text-gray-600">Email: {partner.email}</p>
          <p className="text-xs text-gray-600">Joined On: {partner.joinDate}</p>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Verified Documents</p>
          <div className="grid grid-cols-1 gap-2">
            {['Aadhaar Verified', 'Driving License Verified', 'Vehicle RC Verified', 'Insurance Valid'].map((doc, idx) => (
              <div key={idx} className="flex items-center gap-2 text-emerald-600 font-bold text-[10px]">
                <CheckCircle2 size={14} /> {doc}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-rose-500 font-bold text-xs mb-4 flex items-center gap-2">📈 Performance Summary <span className="text-[10px] text-gray-400 font-normal">(Last 30 Days)</span></h3>
          <div className="space-y-3 text-xs text-gray-600 font-medium">
            <div className="flex justify-between"><span>Total Orders:</span> <span className="text-gray-900 font-bold">312</span></div>
            <div className="flex justify-between"><span>Completion Rate:</span> <span className="text-gray-900 font-bold">96%</span></div>
            <div className="flex justify-between"><span>Avg Delivery Time:</span> <span className="text-gray-900 font-bold">24 mins</span></div>
            <div className="flex justify-between items-center"><span>Customer Rating:</span> <span className="text-amber-500 font-bold flex items-center gap-1"><Star size={12} fill="#fbbf24" /> 4.6</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-blue-600 font-bold text-xs mb-4 flex items-center gap-2">💰 Earnings Snapshot</h3>
          <div className="space-y-3 text-xs text-gray-600 font-medium">
            <div className="flex justify-between"><span>Total Earnings:</span> <span className="text-emerald-500 font-bold">₹42,300</span></div>
            <div className="flex justify-between"><span>Pending Payout:</span> <span className="text-rose-500 font-bold">₹3,200</span></div>
            <div className="flex justify-between"><span>Last Payout:</span> <span className="text-gray-900 font-bold italic">Jan 10, 2026</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-rose-500 font-bold text-xs mb-4 flex items-center gap-2">⚠️ Issues & History</h3>
          <div className="space-y-3 text-xs text-gray-700">
            <p className="flex justify-between border-b border-gray-50 pb-2"><span>Late delivery — Jan 03</span></p>
            <p className="flex justify-between"><span>Customer complaint — Dec 21</span></p>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Orders & Live Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-emerald-500 font-bold text-xs flex items-center gap-2"><CheckCircle2 size={16} /> Recent Orders</h3>
            <button className="text-[10px] bg-rose-500 text-white px-3 py-1 rounded-md font-bold">View Order History</button>
          </div>
          <table className="w-full text-[11px]">
            <thead className="text-gray-400 font-bold border-b border-gray-50">
              <tr><th className="pb-2 text-left">Orders</th><th className="pb-2">Date</th><th className="pb-2 text-right">Status</th></tr>
            </thead>
            <tbody className="font-bold text-gray-700">
              {["ORD-88921", "ORD-88921", "ORD-88921"].map((id, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0">
                  <td className="py-3 text-indigo-400">{id}</td>
                  <td className="py-3 text-gray-500 text-center">11.01.2025</td>
                  <td className={`py-3 text-right ${i === 0 ? 'text-amber-500' : i === 1 ? 'text-emerald-500' : 'text-rose-500'}`}>{i === 0 ? 'Active' : i === 1 ? 'Delivered' : 'Cancelled'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-rose-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-rose-500 font-bold text-xs flex items-center gap-2"><Navigation size={16} /> Live Status</h3>
            <div className="text-[11px] font-bold">On Order: <span className="text-amber-500 font-extrabold italic">● Yes</span></div>
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="space-y-3 text-[12px] font-medium text-gray-600">
              <p>Current State: <span className="text-gray-900 font-bold">On Delivery</span></p>
              <p>Current Order: <span className="text-gray-900 font-bold uppercase">ORD-88921</span></p>
              <p>Location: <span className="text-gray-900 font-bold">T Nagar, Chennai</span></p>
              <p>Last Ping: <span className="text-gray-400 italic">20 seconds ago</span></p>
            </div>
            <div className="flex-1 h-32 bg-slate-100 rounded-xl relative overflow-hidden border border-gray-100">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:15px_15px]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Navigation className="text-rose-500 animate-bounce" size={28} />
              </div>
              <div className="absolute bottom-2 right-2 bg-rose-500 text-white px-2 py-0.5 rounded text-[8px] font-bold">MAP PREVIEW</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (selectedPartner) return <div className="p-4 md:p-8 bg-slate-50 min-h-screen"><PartnerDetailView partner={selectedPartner} /></div>;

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
                  <button onClick={() => setSelectedPartner(p)}
                    className="font-bold text-gray-500 hover:text-gray-800">View</button>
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
                  <button onClick={() => setSelectedPartner(p)}
                    className="font-bold text-gray-500 hover:text-gray-800 
                  underline decoration-dotted">Review</button>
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
                  <button onClick={() => setSelectedPartner(p)}
                    className="font-bold text-gray-500 hover:text-gray-800">View</button>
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