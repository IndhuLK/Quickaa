import React, { useState } from "react";
import { Filter, Download, Star, AlertTriangle, ArrowLeft, CheckCircle2, Navigation, Clock, MapPin, Phone, Mail } from "lucide-react";
import DateSelector from "./DateSelector";

import { useCollection } from "../../hooks/useCollection";

const Restaurants = () => {
  const [activeTab, setActiveTab] = useState("All Partners");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const { documents: restaurants } = useCollection('restaurants');

  // Filter Logic
  const allPartnersData = restaurants ? restaurants.map(r => ({
    ...r,
    id: r.id.substring(0, 8).toUpperCase(),
    name: r.name || r.restaurantName || "Unknown",
    owner: r.ownerName || "Unknown",
    status: r.status || "Offline",
    statusColor: r.status === 'Online' ? "bg-green-500" : r.status === 'On Duty' ? "bg-amber-400" : r.status === 'Suspended' ? "bg-orange-400" : "bg-red-500",
    vehicle: r.vehicleType || "N/A", // Not relevant for restaurants but keeping for structure compatibility if needed or replace with something else
    rating: r.rating || "-",
    orders: r.totalOrders || 0,
    earnings: `₹${r.totalEarnings || 0}`,
    cod: `₹${r.codCollected || 0}`,
    phone: r.phone || "N/A",
    email: r.email || "N/A",
    kyc: r.kycStatus || "Pending",
    applied: r.createdAt ? new Date(r.createdAt.toDate()).toLocaleDateString() : "N/A",
    joinDate: r.joinedAt ? new Date(r.joinedAt.toDate()).toLocaleDateString() : "N/A",
    area: r.area || "Chennai",
    reason: r.suspensionReason || "N/A",
    suspendedOn: r.suspendedAt ? new Date(r.suspendedAt.toDate()).toLocaleDateString() : "N/A"
  })) : [];

  const pendingData = allPartnersData.filter(r => r.kyc !== 'Verified' && r.status !== 'Suspended');
  const suspendedData = allPartnersData.filter(r => r.status === 'Suspended');


  // ===== DETAIL VIEW COMPONENT (Based on your image) =====
  const RestaurantDetailView = ({ data }) => (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header & Back Action */}
      <div className="flex justify-between items-center">
        <button onClick={() => setSelectedRestaurant(null)} className="flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors font-bold text-sm">
          <ArrowLeft size={18} /> Back to List
        </button>
        <button className="bg-rose-500 text-white px-6 py-2 rounded-lg text-xs font-bold shadow-md hover:bg-rose-600 transition-all">Suspend</button>
      </div>

      {/* Main Profile Card */}
      <div className="bg-rose-50/50 rounded-3xl p-6 border border-rose-100 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
        <div className="flex gap-5 items-center z-10">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200">
            <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${data.name}`} alt="restaurant" />
          </div>
          <div className="space-y-1">
            <p className="text-indigo-600 font-bold text-sm">Restaurant ID: {data.id}</p>
            <h2 className="text-xl font-black text-rose-500 leading-none">{data.name}</h2>
            <p className="text-xs text-gray-500 font-medium mt-1">Outlet ID: OUT-77</p>
            <div className="flex items-center gap-1.5 mt-2">
              <div className={`w-2.5 h-2.5 rounded-full ${data.statusColor} animate-pulse`}></div>
              <span className="text-[11px] font-bold text-gray-700 uppercase tracking-tight">Status: {data.status}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-2 border-l border-rose-200/50 pl-0 md:pl-8 z-10">
          <p className="text-sm font-medium text-gray-600">Owner Name: <span className="text-rose-500 font-bold">{data.owner}</span></p>
          <p className="text-xs text-gray-500 flex items-center gap-2"><Phone size={12} /> Contact Number: {data.phone}</p>
          <p className="text-xs text-gray-500 flex items-center gap-2"><Mail size={12} /> Email: {data.email}</p>
          <p className="text-xs text-gray-500 flex items-center gap-2"><Clock size={12} /> Joined On: {data.joinDate}</p>
        </div>

        <div className="z-10 bg-white/40 p-4 rounded-2xl border border-white">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Verified Documents</p>
          <div className="grid grid-cols-1 gap-2.5">
            {['FSSAI License', 'Driving License Verified', 'Vehicle RC Verified', 'Insurance Valid'].map((doc, idx) => (
              <div key={idx} className="flex items-center gap-2 text-emerald-600 font-bold text-[10px]">
                <CheckCircle2 size={14} className="text-emerald-500" /> {doc}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-rose-500 font-bold text-xs mb-5 flex items-center gap-2">📈 Performance Summary <span className="text-[10px] text-gray-400 font-normal">(Last 30 Days)</span></h3>
          <div className="space-y-4 text-[12px] text-gray-600 font-semibold">
            <div className="flex justify-between"><span>Total Orders:</span> <span className="text-gray-900">{data.orders}</span></div>
            <div className="flex justify-between"><span>Acceptance Rate:</span> <span className="text-gray-900">94%</span></div>
            <div className="flex justify-between"><span>Cancellation Rate:</span> <span className="text-gray-900">3%</span></div>
            <div className="flex justify-between"><span>Avg Prep Time:</span> <span className="text-gray-900">22 mins</span></div>
            <div className="flex justify-between items-center"><span>Rating:</span> <span className="text-amber-500 font-black flex items-center gap-1"><Star size={12} fill="#fbbf24" stroke="#fbbf24" /> {data.rating}</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-blue-600 font-bold text-xs mb-5 flex items-center gap-2">💰 Financial Snapshot</h3>
          <div className="space-y-4 text-[12px] text-gray-600 font-semibold">
            <div className="flex justify-between"><span>Gross Order Value:</span> <span className="text-gray-900">₹6,42,300</span></div>
            <div className="flex justify-between"><span>Platform Commission:</span> <span className="text-gray-900">₹1,15,600</span></div>
            <div className="flex justify-between"><span>Net Payable:</span> <span className="text-emerald-500 font-bold">{data.earnings}</span></div>
            <div className="flex justify-between"><span>Pending Settlement:</span> <span className="text-rose-500 font-bold">{data.cod}</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-rose-500 font-bold text-xs mb-5 flex items-center gap-2">⚠️ Issues & History</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-xl border-l-4 border-rose-400">
              <p className="text-[11px] font-bold text-gray-700">High cancellation rate — Jan 05</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl border-l-4 border-amber-400">
              <p className="text-[11px] font-bold text-gray-700">Late order preparation — Dec 28</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Orders & Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-emerald-500 font-bold text-xs flex items-center gap-2"><CheckCircle2 size={16} /> Recent Orders</h3>
            <button className="text-[10px] bg-rose-500 text-white px-3 py-1.5 rounded-lg font-bold">View Order History</button>
          </div>
          <table className="w-full text-[11px]">
            <thead className="text-gray-400 font-bold border-b border-gray-100">
              <tr><th className="pb-3 text-left">Orders</th><th className="pb-3">Date</th><th className="pb-3 text-center">Status</th><th className="pb-3 text-right">Amount</th></tr>
            </thead>
            <tbody className="font-bold text-gray-700">
              {[1, 2, 3, 4].map((item, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="py-3 text-indigo-500">ORD-88921</td>
                  <td className="py-3 text-gray-500">11.01.2025</td>
                  <td className="py-3 text-center"><span className={i === 0 ? "text-amber-500" : i === 1 ? "text-emerald-500" : "text-rose-500"}>{i === 0 ? "Active" : i === 1 ? "Delivered" : "Cancelled"}</span></td>
                  <td className="py-3 text-right text-gray-900">₹450</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-rose-100 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div className="space-y-1">
              <h3 className="text-rose-500 font-bold text-sm flex items-center gap-2"><MapPin size={18} /> Address</h3>
              <p className="text-xs text-gray-600 font-medium">No 45, Anna Nagar East, Chennai - 600102</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Order Status</p>
              <div className="flex items-center gap-2 justify-end mt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="text-[11px] font-bold text-gray-700">Accepting Orders</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-10">
            <div className="space-y-3">
              <p className="text-rose-500 font-bold text-xs flex items-center gap-2"><Clock size={16} /> Opening Hours:</p>
              <p className="text-[12px] font-black text-gray-700 pl-6">Mon-Sun: 10:00 AM - 11:00 PM</p>
            </div>
            <div className="space-y-2 text-[11px] font-semibold text-gray-500 border-l border-gray-100 pl-8">
              <p>Service Radius: <span className="text-gray-900">5 km</span></p>
              <p>Delivery Type: <span className="text-gray-900">Platform Delivery</span></p>
              <p>Auto-Accept Orders: <span className="text-emerald-500 uppercase">Enabled</span></p>
              <p>Preparation Time: <span className="text-gray-900">20 mins</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Detail view open aayiruntha atha mattum kaatu
  if (selectedRestaurant) return (
    <div className="p-4 md:p-8 bg-slate-50 min-h-screen">
      <RestaurantDetailView data={selectedRestaurant} />
    </div>
  );

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen font-sans">
      {/* ===== HEADER NAVIGATION & ACTIONS ===== */}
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
            Pending Approval ({pendingData.length})
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={() => setActiveTab("Suspended")}
            className={`transition-colors ${activeTab === "Suspended" ? "text-rose-400 font-bold" : "hover:text-gray-800"}`}
          >
            Suspended ({suspendedData.length})
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-3 w-full lg:w-auto">
          <DateSelector />
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-2 rounded-lg text-rose-500 text-[11px] font-bold border border-rose-100 hover:bg-rose-100">
            <Filter size={14} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-2 rounded-lg text-rose-500 text-[11px] font-bold border border-rose-100 hover:bg-rose-100">
            <Download size={14} /> Download
          </button>
        </div>
      </div>

      {/* ===== DYNAMIC TABLE SECTION ===== */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100 text-gray-800 font-bold text-[12px]">
                <th className="px-6 py-5">Partner ID</th>
                <th className="px-4 py-5">Name</th>

                {activeTab === "All Partners" && (
                  <>
                    <th className="px-4 py-5">Status</th>
                    <th className="px-4 py-5">Vehicle</th>
                    <th className="px-4 py-5">Rating</th>
                    <th className="px-4 py-5">Today Orders</th>
                    <th className="px-4 py-5">Today Earnings</th>
                    <th className="px-4 py-5">COD Collected</th>
                  </>
                )}

                {activeTab === "Pending Approval" && (
                  <>
                    <th className="px-4 py-5">Phone</th>
                    <th className="px-4 py-5">Vehicle</th>
                    <th className="px-4 py-5">KYC Status</th>
                    <th className="px-4 py-5">Applied On</th>
                  </>
                )}

                {activeTab === "Suspended" && (
                  <>
                    <th className="px-4 py-5">Area</th>
                    <th className="px-4 py-5 text-rose-500">Suspension Reason</th>
                    <th className="px-4 py-5">Suspended On</th>
                  </>
                )}

                <th className="px-4 py-5 text-right pr-10">Admin Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {/* Conditional Rendering of Rows based on Active Tab */}
              {activeTab === "All Partners" && allPartnersData.map((p, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                  <td className="px-6 py-5 font-bold text-rose-400">{p.id}</td>
                  <td className="px-4 py-5 font-medium text-gray-700">{p.name}</td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${p.statusColor}`}></div>
                      <span className="font-medium text-gray-600">{p.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-5 text-gray-600">{p.vehicle}</td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-1">
                      <Star size={12} fill={p.rating !== "-" ? "#fbbf24" : "none"} stroke={p.rating !== "-" ? "#fbbf24" : "#9ca3af"} />
                      {p.rating}
                    </div>
                  </td>
                  <td className="px-4 py-5">{p.orders}</td>
                  <td className="px-4 py-5 font-bold text-gray-900">{p.earnings}</td>
                  <td className="px-4 py-5 font-bold text-gray-900">{p.cod}</td>
                  <td className="px-4 py-5 text-right pr-10">
                    <button
                      onClick={() => setSelectedRestaurant(p)}
                      className="bg-rose-50 text-rose-500 px-4 py-1.5 rounded-lg font-bold hover:bg-rose-500 hover:text-white transition-all"
                    >
                      {activeTab === "Pending Approval" ? "Review" : "View"}
                    </button>
                  </td>
                </tr>
              ))}

              {activeTab === "Pending Approval" && pendingData.map((p, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                  <td className="px-6 py-5 font-bold text-rose-400">{p.id}</td>
                  <td className="px-4 py-5 font-medium text-gray-700">{p.name}</td>
                  <td className="px-4 py-5 text-gray-600">{p.phone}</td>
                  <td className="px-4 py-5 text-gray-600">{p.vehicle}</td>
                  <td className="px-4 py-5 text-gray-600">{p.kyc}</td>
                  <td className="px-4 py-5 text-gray-600">{p.applied}</td>
                  <td className="px-4 py-5 text-right pr-10">
                    <button
                      onClick={() => setSelectedRestaurant(p)}
                      className="bg-rose-50 text-rose-500 px-4 py-1.5 rounded-lg font-bold hover:bg-rose-500 hover:text-white transition-all"
                    >
                      {activeTab === "Pending Approval" ? "Review" : "View"}
                    </button>
                  </td>
                </tr>
              ))}

              {activeTab === "Suspended" && suspendedData.map((p, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors text-[12px]">
                  <td className="px-6 py-5 font-bold text-rose-400">{p.id}</td>
                  <td className="px-4 py-5 font-medium text-gray-700">{p.name}</td>
                  <td className="px-4 py-5 text-gray-600">{p.area}</td>
                  <td className="px-4 py-5 text-rose-500 font-medium italic">
                    <div className="flex items-center gap-1">
                      <AlertTriangle size={12} /> {p.reason}
                    </div>
                  </td>
                  <td className="px-4 py-5 text-gray-600">{p.suspendedOn}</td>
                  <td className="px-4 py-5 text-right pr-10">
                    <button
                      onClick={() => setSelectedRestaurant(p)}
                      className="bg-rose-50 text-rose-500 px-4 py-1.5 rounded-lg font-bold hover:bg-rose-500 hover:text-white transition-all"
                    >
                      {activeTab === "Pending Approval" ? "Review" : "View"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Restaurants;