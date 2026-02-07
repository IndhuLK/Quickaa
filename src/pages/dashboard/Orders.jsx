import React, { useState } from "react";
import {
  Filter,
  Download,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  User,
  Navigation,
} from "lucide-react";
import DateSelector from "./DateSelector";

import { useCollection } from "../../hooks/useCollection";

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isItemsOpen, setIsItemsOpen] = useState(false);

  const { documents: orders } = useCollection("orders");

  const TimelineItem = ({ label, time, status }) => {
    const isCompleted = status === "completed";
    const isActive = status === "active";
    // Simple logic for visual timeline based on status
    return (
      <div className="flex gap-3 relative">
        <div className="flex flex-col items-center">
          <div
            className={`w-3 h-3 rounded-full z-10 border-2 ${isCompleted ? "bg-emerald-500 border-emerald-200" : isActive ? "bg-amber-500 border-amber-200" : "bg-gray-200 border-gray-100"}`}
          />
          <div className="w-[1.5px] h-full bg-gray-100 absolute top-3" />
        </div>
        <div className="pb-4">
          <p
            className={`text-[11px] font-semibold ${isActive || isCompleted ? "text-gray-800" : "text-gray-400"}`}
          >
            {label}{" "}
            {time && (
              <span className="font-normal text-gray-500">— {time}</span>
            )}
          </p>
        </div>
      </div>
    );
  };

  if (selectedOrder) {
    // derived data from selectedOrder
    const items = selectedOrder.items || [];
    const timeline = selectedOrder.timeline || []; // Assuming timeline array in doc

    return (
      <div className="p-4 md:p-8 bg-slate-50 min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <button
              onClick={() => setSelectedOrder(null)}
              className="flex items-center gap-1 text-gray-500 hover:text-rose-500 mb-2 text-sm font-medium"
            >
              <ArrowLeft size={16} /> Back to Orders
            </button>
            <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
            <p className="text-indigo-500 font-bold text-sm">
              Order ID: <span className="uppercase">{selectedOrder.id}</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 mb-2 font-medium">
              Placed On:{" "}
              {selectedOrder.createdAt
                ? new Date(selectedOrder.createdAt.toDate()).toLocaleString()
                : "N/A"}
            </p>
            <button className="bg-rose-500 text-white px-5 py-2 rounded-lg text-xs font-bold hover:bg-rose-600 shadow-sm">
              Cancel Order
            </button>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-[11px]">
          <div className="flex flex-col">
            <span className="text-gray-400 font-bold uppercase">
              Order Type
            </span>
            <span className="font-bold text-gray-800">
              {selectedOrder.orderType || "Delivery"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-400 font-bold uppercase">SLA Time</span>
            <span className="font-bold text-gray-800">
              {selectedOrder.sla || "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-400 font-bold uppercase">Payment</span>
            <span className="font-bold text-gray-800">
              {selectedOrder.paymentMethod} —{" "}
              {selectedOrder.paymentStatus || "Pending"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-400 font-bold uppercase">Distance</span>
            <span className="font-bold text-gray-800">
              {selectedOrder.distance || "N/A"}
            </span>
          </div>
        </div>

        {/* TOP SECTION: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-blue-600 font-bold text-xs mb-4">
              Order Timeline
            </h3>
            {/* Fallback timeline if not in DB */}
            <TimelineItem
              label="Order Placed"
              time={
                selectedOrder.createdAt
                  ? new Date(
                      selectedOrder.createdAt.toDate(),
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""
              }
              status="completed"
            />
            <TimelineItem
              label="Current Status"
              time={selectedOrder.status}
              status="active"
            />
          </div>

          <div className="bg-rose-50/40 p-5 rounded-2xl border border-rose-100 flex flex-col justify-between">
            <div>
              <h3 className="text-rose-500 font-bold text-xs mb-3">
                Restaurant Details
              </h3>
              <div className="space-y-1 text-[11px] text-gray-600">
                <p>
                  Restaurant Name:{" "}
                  <span className="font-bold text-gray-800">
                    {selectedOrder.restaurantName || "Unknown"}
                  </span>
                </p>
                <p>Outlet ID: {selectedOrder.restaurantId || "N/A"}</p>
                <p>Contact: {selectedOrder.restaurantPhone || "N/A"}</p>
                <p className="mt-2 leading-relaxed">
                  Address: {selectedOrder.restaurantAddress || "N/A"}
                </p>
              </div>
            </div>
            <button className="mt-4 bg-rose-500 text-white text-[9px] px-3 py-1.5 rounded font-bold uppercase self-end">
              View Profile
            </button>
          </div>

          <div className="bg-rose-50/40 p-5 rounded-2xl border border-rose-100 flex flex-col justify-between">
            <div>
              <h3 className="text-rose-500 font-bold text-xs mb-3">
                Customer Details
              </h3>
              <div className="space-y-1 text-[11px] text-gray-600">
                <p>
                  Name:{" "}
                  <span className="font-bold text-gray-800">
                    {selectedOrder.customerName || "Guest"}
                  </span>
                </p>
                <p>Phone: {selectedOrder.customerPhone || "N/A"}</p>
                <p className="mt-2 leading-relaxed">
                  Delivery Address: {selectedOrder.deliveryAddress || "N/A"}
                </p>
              </div>
            </div>
            <button className="mt-4 bg-rose-500 text-white text-[9px] px-3 py-1.5 rounded font-bold uppercase self-end">
              View Profile
            </button>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            {/* Order Items Summary with Toggle */}
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
              <div
                onClick={() => setIsItemsOpen(!isItemsOpen)}
                className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <span className="text-blue-600 font-bold text-sm">
                  Order Items Summary
                </span>
                {isItemsOpen ? (
                  <ChevronUp className="text-gray-400" size={18} />
                ) : (
                  <ChevronDown className="text-gray-400" size={18} />
                )}
              </div>

              {isItemsOpen && (
                <div className="border-t border-gray-50">
                  <div className="grid grid-cols-3 bg-rose-500 text-white text-[11px] font-bold p-3">
                    <span>Item</span>
                    <span className="text-center">Qty</span>
                    <span className="text-right flex justify-end items-center gap-1">
                      Price
                    </span>
                  </div>
                  <div className="bg-rose-50/30">
                    {items.map((item, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-3 p-3 text-[11px] border-b border-rose-50 font-bold text-gray-700"
                      >
                        <span>{item.name || "Unknown Item"}</span>
                        <span className="text-center">{item.qty || 1}</span>
                        <span className="text-right">₹{item.price || 0}</span>
                      </div>
                    ))}
                    {items.length === 0 && (
                      <div className="p-3 text-xs text-gray-500">
                        No items listed
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Payment & Charges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-2">
              <div>
                <h3 className="text-rose-500 font-bold text-xs mb-4 flex items-center gap-1">
                  💰 Payment & Charges Breakdown
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Item Total</span>
                    <span className="font-bold text-gray-800">
                      ₹{selectedOrder.subTotal || 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-gray-800">
                      ₹{selectedOrder.deliveryFee || 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Packaging Charge</span>
                    <span className="font-bold text-gray-800">
                      ₹{selectedOrder.packingFee || 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (GST)</span>
                    <span className="font-bold text-gray-800">
                      ₹{selectedOrder.tax || 0}
                    </span>
                  </div>
                  <div className="border-t border-gray-900 mt-4 pt-3 flex justify-between">
                    <span className="text-sm font-bold text-gray-900">
                      Grand Total
                    </span>
                    <span className="text-rose-500 text-base font-extrabold">
                      ₹{selectedOrder.totalAmount}
                    </span>
                  </div>
                </div>
              </div>
              <div className="md:border-l border-gray-100 md:pl-8">
                <h3 className="text-rose-500 font-bold text-xs mb-4">
                  Commission
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Platform Commission (18%)</span>
                    <span className="font-bold text-gray-800">
                      ₹{(selectedOrder.totalAmount * 0.18).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Restaurant Payout</span>
                    <span className="font-bold text-gray-800">
                      ₹{(selectedOrder.totalAmount * 0.82).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Details Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-rose-50/40 p-5 rounded-2xl border border-rose-100">
              <h3 className="text-rose-500 font-bold text-xs mb-4">
                Delivery Details
              </h3>
              <div className="space-y-3 text-[11px] text-gray-600">
                <p>
                  Partner Name:{" "}
                  <span className="text-gray-800 font-bold">
                    {selectedOrder.deliveryPartnerName || "Not Assigned"}
                  </span>
                </p>
                <p>Partner ID: {selectedOrder.deliveryPartnerId || "-"}</p>
                <div className="space-y-2 mt-4">
                  <button className="w-full bg-rose-500 text-white py-2 rounded-lg font-bold text-[10px] hover:bg-rose-600">
                    View Detail
                  </button>
                  <button className="w-full bg-rose-500 text-white py-2 rounded-lg font-bold text-[10px] hover:bg-rose-600">
                    Reassign Partner
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="p-2 bg-gray-50 text-center font-bold text-[10px] border-b">
                Order Tracking
              </div>
              <div className="h-40 bg-slate-100 flex items-center justify-center relative">
                <Navigation className="text-rose-500 animate-pulse" size={24} />
                <div className="absolute bottom-2 right-2 bg-rose-500 text-white px-2 py-0.5 rounded text-[8px] font-bold">
                  LIVE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TABLE VIEW mapping
  const orderData = orders
    ? orders.map((o) => ({
        ...o,
        id: o.id.substring(0, 8).toUpperCase(),
        date: o.createdAt
          ? new Date(o.createdAt.toDate()).toLocaleString()
          : "N/A",
        slot: o.timeSlot || "Immediately",
        restaurant: o.restaurantName || "Unknown",
        partner: o.deliveryPartnerName || "-",
        customer: o.customerName || "Unknown",
        amount: `₹${o.totalAmount || 0}`,
        statusColor:
          o.status === "Delivered"
            ? "text-emerald-500"
            : o.status === "Cancelled"
              ? "text-rose-500"
              : "text-blue-500",
        actions: ["View", "Track"],
      }))
    : [];

  // Sort desc
  orderData.sort(
    (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0),
  );

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">
      <div className="flex justify-end items-center gap-2 md:gap-3 mb-4 flex-wrap">
        <DateSelector />
        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 transition-colors hover:bg-rose-100">
          <Filter size={14} /> <span className="hidden sm:inline">Filter</span>
        </button>
        <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-[10px] md:text-xs font-semibold border border-rose-100 transition-colors hover:bg-rose-100">
          <Download size={14} />{" "}
          <span className="hidden sm:inline">Download</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-amber-200/60 shadow-sm overflow-hidden">
        <table className="w-full border-collapse text-left table-auto">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500">
              <th className="px-3 md:px-6 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Order ID
              </th>
              <th className="hidden lg:table-cell px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Date & Time
              </th>
              <th className="hidden xl:table-cell px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Time Slot
              </th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Restaurant
              </th>
              <th className="hidden md:table-cell px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Partner
              </th>
              <th className="hidden sm:table-cell px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Customer
              </th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Amount
              </th>
              <th className="px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Status
              </th>
              <th className="px-3 md:px-4 py-4 text-[10px] md:text-xs font-bold text-right uppercase tracking-widest">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orderData.map((order, idx) => (
              <tr
                key={idx}
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="px-3 md:px-6 py-4 text-[10px] md:text-xs font-bold text-indigo-400 group-hover:text-rose-500 uppercase">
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
                <td
                  className={`px-2 md:px-4 py-4 text-[10px] md:text-xs font-bold ${order.statusColor}`}
                >
                  {order.status}
                </td>
                <td className="px-3 md:px-4 py-4 text-[10px] font-bold text-gray-400 text-right whitespace-nowrap">
                  <span
                    className="cursor-pointer hover:text-rose-500 transition-colors"
                    onClick={() => setSelectedOrder(order)}
                  >
                    View
                  </span>
                  <span className="hidden md:inline">
                    {order.actions.slice(1).map((action, i) => (
                      <span key={i}>
                        <span className="mx-1 text-gray-200">|</span>
                        <span className="cursor-pointer hover:text-rose-500 transition-colors">
                          {action}
                        </span>
                      </span>
                    ))}
                  </span>
                </td>
              </tr>
            ))}
            {orderData.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center py-4 text-gray-400">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
