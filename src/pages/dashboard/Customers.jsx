import React, { useState } from "react";
import DateSelector from "./DateSelector";
import CustomerGrowthTrend from "./CustomerGrowthTrend";
import { useNavigate } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";
import {
  Filter,
  Download,
  Dot,
  TriangleAlert,
  X,
  Repeat,
} from "lucide-react";

/* =========================
   STATUS CONFIG
   ========================= */
const STATUS_CONFIG = {
  Active: {
    label: "Active",
    icon: <Dot color="#00fa5c" size={14} />,
    className: "bg-green-50 text-green-600",
  },
  Inactive: {
    label: "Inactive",
    icon: <Dot color="#eff0f0" size={14} />,
    className: "bg-gray-100 text-gray-500",
  },
  Flagged: {
    label: "Flagged",
    icon: <TriangleAlert color="#ffd22e" size={14} />,
    className: "bg-yellow-50 text-yellow-600",
  },
  Blocked: {
    label: "Blocked",
    icon: <X color="#e30d0d" size={14} />,
    className: "bg-red-50 text-red-600",
  },
  New: {
    label: "New",
    icon: <Dot color="#00fa5c" size={14} />,
    className: "bg-blue-50 text-blue-600",
  },
  Returning: {
    label: "Returning",
    icon: <Repeat color="#ebebeb" size={14} />,
    className: "bg-gray-100 text-gray-600",
  },
};

/* =========================
   CARD VIEW ON/OFF TOGGLE
   ========================= */
const CardViewToggle = ({ enabled, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-[10px] font-medium ${enabled ? "text-red-500" : "text-gray-400"
          }`}
      >
        Card View
      </span>

      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />

        {/* Track */}
        <div
          className={`w-9 h-5 rounded-full transition-colors duration-200
            ${enabled ? "bg-red-500" : "bg-gray-300"}`}
        />

        {/* Thumb */}
        <div
          className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow
            transition-transform duration-200
            ${enabled ? "translate-x-4" : ""}`}
        />
      </label>
    </div>
  );
};

const Customers = () => {
  const navigate = useNavigate();
  const [isCardView, setIsCardView] = useState(true);

  // Fetch from 'users' collection
  const { documents: users } = useCollection('users');

  // Map and Filter (assuming we want only customers, but for now showing all users or filtered by role if field exists)
  const customers = users ? users.map(u => ({
    id: u.id.substring(0, 8).toUpperCase(),
    // DB fields fallback
    name: u.displayName || u.name || "Unknown User",
    status: u.status || "Active",
    phone: u.phoneNumber || "N/A",
    email: u.email || "N/A",
    orders: u.ordersCount || 0,
    spent: `₹${u.totalSpent || 0}`,
    // Simple date logic for lastOrder
    lastOrder: u.lastOrderDate ? new Date(u.lastOrderDate.toDate()).toLocaleDateString() : "Never",
    // Pass full object for details
    raw: u
  })) : [];

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">
      {/* ===== HEADER (TITLE + TOGGLE) ===== */}
      <div className="flex justify-between items-center mb-2 px-1">
        <h3 className="text-xl font-bold text-blue-700">
          Customer growth trend
        </h3>

        <button> <CardViewToggle
          enabled={isCardView}
          onChange={setIsCardView}
        /></button>
      </div>

      {/* ===== GROWTH TREND ===== */}
      <CustomerGrowthTrend users={users || []} />

      {/* ===== ACTION BAR ===== */}
      <div className="flex justify-end items-center gap-2 md:gap-3 mb-4 flex-wrap">
        <DateSelector />

        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 hover:bg-rose-100">
          <Filter size={14} />
          <span className="hidden sm:inline">Filter</span>
        </button>

        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 hover:bg-rose-100">
          <Download size={14} />
          <span className="hidden sm:inline">Download</span>
        </button>
      </div>

      {/* ===== CUSTOMERS GRID (CARD VIEW) ===== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {customers.map((c, i) => {
          const statusMeta =
            STATUS_CONFIG[c.status] || STATUS_CONFIG.Inactive;

          return (
            <div
              key={i}
              className="bg-[#FFF9E9] border border-yellow-100 rounded-xl p-3"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-1">
                <span className="text-[11px] text-gray-500">{c.id}</span>

                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 ${statusMeta.className}`}
                >
                  {statusMeta.icon}
                  {statusMeta.label}
                </span>
              </div>

              {/* Name */}
              <p className="text-sm font-medium text-blue-600 mb-2 truncate">
                {c.name}
              </p>

              {/* Info */}
              <div className="text-[11px] text-gray-600 space-y-1">
                <p>
                  Orders <span className="float-right">{c.orders}</span>
                </p>
                <p>
                  Spend <span className="float-right">{c.spent}</span>
                </p>
                <p>
                  Last Order{" "}
                  <span className="float-right">{c.lastOrder}</span>
                </p>
              </div>

              {/* Action */}
              <button
                onClick={() =>
                  navigate(`/admin/customers/${c.raw.id}`, {
                    state: c, // Pass transformed data + raw
                  })
                }
                className="mt-3 w-full bg-rose-500 text-white text-xs py-1.5 rounded-full hover:bg-rose-600"
              >
                View Profile
              </button>
            </div>
          );
        })}
        {customers.length === 0 && <p className="text-gray-400 text-sm col-span-full text-center py-10">No customers found</p>}
      </div>

    </div>
  );
};

export default Customers;
