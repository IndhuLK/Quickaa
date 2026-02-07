import React from 'react';
import { Filter, Eye, Clock, MapPin, Star } from 'lucide-react';
import DateSelector from './DateSelector';

import { useCollection } from '../../hooks/useCollection';

const LiveOrders = () => {
  const { documents: orders } = useCollection('orders');

  // Filter for live orders
  const validStatuses = ['Placed', 'Confirmed', 'Preparing', 'Ready for Delivery', 'Out for Delivery', 'Delayed'];

  const liveOrdersData = orders
    ? orders.filter(o => validStatuses.includes(o.status))
    : [];

  // Summary Counts
  const counts = {
    new: liveOrdersData.filter(o => ['Placed', 'Confirmed'].includes(o.status)).length,
    preparing: liveOrdersData.filter(o => o.status === 'Preparing').length,
    out: liveOrdersData.filter(o => ['Out for Delivery', 'Ready for Delivery'].includes(o.status)).length,
    delayed: liveOrdersData.filter(o => o.status === 'Delayed').length
  };

  // Map to View Model
  const liveOrders = liveOrdersData.map(order => {
    let type = order.status;
    let color = "bg-gray-500";
    let border = "border-gray-500";
    let actions = [];

    // Simple logic for UI properties based on status
    if (['Placed', 'Confirmed'].includes(order.status)) {
      type = "New"; color = "bg-orange-600"; border = "border-orange-600";
      actions = ["Assign Partner", "View Details"];
    } else if (order.status === 'Preparing') {
      type = "Preparing"; color = "bg-amber-500"; border = "border-amber-500";
      actions = ["Track Progress", "Notify Partner"];
    } else if (['Out for Delivery', 'Ready for Delivery'].includes(order.status)) {
      type = "Out for Delivery"; color = "bg-sky-500"; border = "border-sky-500";
      actions = ["Track Partner", "Contact Customer"];
    } else if (order.status === 'Delayed') {
      type = "Delayed"; color = "bg-rose-500"; border = "border-rose-500";
      actions = ["Escalate", "Reassign"];
    }

    return {
      id: order.id.substring(0, 8).toUpperCase(),
      type: type,
      color: color,
      border: border,
      status: order.status,
      restaurant: order.restaurantName || "Unknown Restaurant",
      customer: order.customerName || "Unknown Customer",
      partner: order.deliveryPartnerName,
      rating: order.rating || 0,
      time: order.createdAt ? new Date(order.createdAt.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now',
      location: order.deliveryAddress || "Unknown Location",
      payment: order.paymentMethod || "COD",
      amount: `₹${order.totalAmount || 0}`,
      note: order.note,
      delayReason: order.delayReason,
      actions: actions // Dynamic actions
    };
  });


  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans">
      {/* Header with Date Selector and Filter */}
      <div className="flex justify-between items-center mb-6">
        <DateSelector />
        <div className="flex items-center gap-4">
          <div className="w-12 h-6 bg-rose-500 rounded-full relative cursor-pointer">
            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
          </div>
          <button className="flex items-center gap-2 bg-rose-50 px-4 py-2 rounded-lg text-rose-500 font-bold border border-rose-100">
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>

      {/* Status Summary Bar */}
      <div className="grid grid-cols-4 gap-4 mb-8 border border-emerald-100 bg-white p-4 rounded-xl shadow-sm">
        <StatusSummary dot="bg-orange-500" label="New Orders" count={counts.new} />
        <StatusSummary dot="bg-amber-400" label="Preparing" count={counts.preparing} />
        <StatusSummary dot="bg-blue-500" label="Out for Delivery" count={counts.out} />
        <StatusSummary dot="bg-rose-500" label="Delayed" count={counts.delayed} />
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {liveOrders.map((order, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            {/* Tag Badge */}
            <div className={`w-fit px-3 py-0.5 rounded text-[10px] font-bold text-white flex 
              items-center gap-1 ${order.color}`}>
              <div className="w-2 h-2 rounded-full bg-white/40"></div> {order.status}
            </div>

            {/* Order Card */}
            <div
              className={`bg-white rounded-2xl overflow-hidden border shadow-sm
   ${order.border} h-full flex flex-col`}>

              {/* Card Header */}
              <div className={`p-3 text-white flex justify-between items-center ${order.color}`}>
                <h4 className="font-bold text-sm">Order {order.id}</h4>
                <button className="text-[10px] flex items-center gap-1 opacity-90">View Details</button>
              </div>

              {/* Card Content */}
              <div className="p-4 space-y-3 flex flex-col flex-1">
                <div>
                  <p className="text-[11px] text-gray-500">Restaurant: <span className="text-gray-900 font-bold">{order.restaurant}</span></p>
                  <p className="text-[11px] text-gray-500">Customer: <span className="text-gray-900 font-bold">{order.customer}</span></p>
                  {order.partner && (
                    <div className="flex items-center gap-1 mt-1">
                      <p className="text-[11px] text-gray-500">Partner: <span className="text-gray-900 font-bold">{order.partner}</span></p>
                      <div className="flex text-rose-400 text-[10px]">
                        {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < order.rating ? "currentColor" : "none"} />)}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 py-2 border-y border-gray-50">
                  <div className="flex items-center gap-1 text-[10px] text-gray-500">
                    <Clock size={12} className="text-rose-400" /> {order.time}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-500">
                    <MapPin size={12} className="text-rose-400" /> Delivery: {order.location}
                    {order.distance && <span className="block text-[8px] opacity-70">Distance: {order.distance}</span>}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-gray-400">{order.payment}</span>
                  <span className="text-sm font-bold text-gray-800">{order.amount}</span>
                </div>

                {order.note && (
                  <p className="text-[9px] text-amber-600 bg-amber-50 p-1 rounded italic font-medium">⚠️ {order.note}</p>
                )}
                {order.delayReason && (
                  <div className="bg-gray-50 p-2 rounded border border-dashed border-gray-200">
                    <p className="text-[9px] text-gray-500">Reason: {order.delayReason}</p>
                  </div>
                )}

                {/* Card Actions */}
                <div className="flex gap-2 pt-2 mt-auto">
                  {order.actions.map((action, i) => (
                    <button key={i} className={`flex-1 py-2 rounded-lg text-[10px] font-bold ${i === 0 ? 'bg-rose-400 text-white' : 'bg-rose-50 text-rose-500 border border-rose-100'}`}>
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatusSummary = ({ dot, label, count }) => (
  <div className="flex items-center justify-between px-4 py-2 border-r last:border-0 border-gray-100">
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${dot}`}></div>
      <span className="text-sm font-bold text-gray-700">{label}</span>
    </div>
    <span className="text-2xl font-bold text-rose-400">{count}</span>
  </div>
);

export default LiveOrders;