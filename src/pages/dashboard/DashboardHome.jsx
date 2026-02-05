import React from 'react';
import { 
  ShoppingBag, Users, UtensilsCrossed, IndianRupee, 
  ChevronRight, AlertCircle, UserCheck, CreditCard, MessageSquare 
} from 'lucide-react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart,
  PieChart, Pie, Cell 
} from 'recharts';

// Mock Data
const revenueData = [
  { name: 'Mon', value: 22000 }, { name: 'Tue', value: 32000 },
  { name: 'Wed', value: 18000 }, { name: 'Thu', value: 25000 },
  { name: 'Fri', value: 38000 }, { name: 'Sat', value: 32000 },
  { name: 'Sun', value: 48130 },
];

const liveOrderStatus = [
  { name: 'Delivered', value: 62, color: '#10B981' },
  { name: 'Out for Delivery', value: 18, color: '#3B82F6' },
  { name: 'Preparing', value: 12, color: '#FBBF24' },
  { name: 'Cancelled', value: 8, color: '#EF4444' },
];

const DashboardHome = () => {
  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans">
      
      {/* TOP SECTION: Cards (Left) and Donut (Right) */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        
        {/* Left Side: 4 Stat Cards in 2x2 Grid */}
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">
          <StatCard icon={<ShoppingBag className="text-orange-500"/>} label="Today's Orders" value="2,340" trend="12%" trendUp={false} />
          <StatCard icon={<IndianRupee className="text-orange-500"/>} label="Today's Revenue" value="₹4,85,200" trend="18%" trendUp={true} />
          <StatCard icon={<UtensilsCrossed className="text-orange-500"/>} label="Total Restaurants" value="1,245" trend="3.2% this month" trendUp={true} />
          <StatCard icon={<Users className="text-orange-500"/>} label="Active Delivery Partners" value="680" trend="8% this month" trendUp={true} />
        </div>

        {/* Right Side: Live Order Status Donut */}
        <div className="col-span-12 lg:col-span-5 bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-800">Live Order Status</h3>
            <button className="text-[10px] text-gray-400">View All</button>
          </div>
          <div className="flex items-center">
            <div className="w-1/2 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={liveOrderStatus} innerRadius={45} outerRadius={60} paddingAngle={5} dataKey="value">
                    {liveOrderStatus.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-2">
              {liveOrderStatus.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-gray-600">{item.name} – {item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE SECTION: Revenue Chart (Left) and Pending Actions (Right) */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        
        {/* Revenue Growth Trend */}
        <div className="col-span-12 lg:col-span-7 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-gray-800">Revenue Growth trend</h3>
              <p className="text-[10px] text-gray-400 italic">Track how your platform earnings grow over time</p>
            </div>
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg text-[10px]">
              <button className="bg-rose-400 text-white px-3 py-1 rounded-md">Daily</button>
              <button className="px-3 py-1">Weekly</button>
              <button className="px-3 py-1">Monthly</button>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorPurp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fill="url(#colorPurp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Actions */}
        <div className="col-span-12 lg:col-span-5 bg-white p-6 rounded-3xl border border-rose-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Pending Actions</h3>
          <div className="bg-rose-50 text-rose-500 p-3 rounded-xl flex items-center gap-2 mb-4 text-xs font-bold">
            <AlertCircle size={16} /> 21 tasks are not yet completed
          </div>
          <div className="space-y-4">
            <ActionItem icon={<UtensilsCrossed size={14}/>} label="Restaurant Approvals" count="18 Pending" />
            <ActionItem icon={<UserCheck size={14}/>} label="Partner KYC Verification" count="25 Pending" />
            <ActionItem icon={<CreditCard size={14}/>} label="Settlement Requests" count="8 Pending" />
            <ActionItem icon={<MessageSquare size={14}/>} label="Customer Complaints" count="12 Unresolved" />
          </div>
          <p className="text-[9px] text-gray-300 mt-8 text-right italic">Updated 3 minutes ago</p>
        </div>
      </div>

      {/* ================= RECENT ORDERS ================= */}
<div className="bg-white p-6 rounded-2xl border border-amber-200/40 shadow-sm overflow-x-auto">
  
  {/* Header */}
  <div className="flex justify-between items-center mb-5">
    <div className="flex items-center gap-3">
      <h3 className="font-bold text-gray-800 text-sm">Recent Orders</h3>

      {/* Today badge */}
      <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-100">
        <span className="text-[10px] text-rose-400">📅</span>
        <span className="text-[10px] font-semibold text-gray-700">Today</span>
        <span className="text-[9px] text-gray-400">▼</span>
      </div>
    </div>

    <button className="text-[11px] text-gray-400 font-medium">
      View Order
    </button>
  </div>

  {/* Table */}
  <table className="w-full text-left text-xs border-collapse">
    <thead>
      <tr className="border-b border-gray-100 text-gray-500">
        <th className="pb-4 font-semibold">Order ID</th>
        <th className="pb-4 font-semibold">Date & Time</th>
        <th className="pb-4 font-semibold">Time Slot</th>
        <th className="pb-4 font-semibold">Restaurant</th>
        <th className="pb-4 font-semibold">Partner</th>
        <th className="pb-4 font-semibold">Customer</th>
        <th className="pb-4 font-semibold">Amount</th>
        <th className="pb-4 font-semibold">Status</th>
        <th className="pb-4 font-semibold text-right">Admin Actions</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-gray-100">
      <OrderRow
        id="#FD1023"
        time="10 Jan, 1:45 PM"
        slot="Immediately"
        restaurant="Spice Hub"
        partner="Ramesh"
        customer="Rahul"
        amount="₹540"
        status="Delivered"
        statusColor="text-emerald-500"
        actions={[]}
      />

      <OrderRow
        id="#FD1024"
        time="10 Jan, 1:45 PM"
        slot="Immediately"
        restaurant="Burger Town"
        partner="Sakthi"
        customer="Revathi"
        amount="₹320"
        status="Out For Delivery"
        statusColor="text-blue-500"
        actions={["Track Partner", "Cancel"]}
      />

      <OrderRow
        id="#FD1025"
        time="10 Jan, 1:45 PM"
        slot="Immediately"
        restaurant="Food palace"
        partner="-"
        customer="Ramesh"
        amount="₹680"
        status="Preparing"
        statusColor="text-orange-400"
        actions={["Notify Restaurant", "Cancel"]}
      />
    </tbody>
  </table>
</div>

    </div>
  );
};

// Sub-components
const StatCard = ({ icon, label, value, trend, trendUp }) => (
  <div className="bg-white p-4 rounded-3xl border border-rose-50 flex items-center gap-4 relative">
    <div className="bg-rose-100/50 p-3 rounded-2xl">{icon}</div>
    <div>
      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-tight">{label}</p>
      <h2 className="text-xl font-extrabold text-gray-800">{value}</h2>
      <p className={`text-[9px] mt-0.5 font-bold ${trendUp ? 'text-green-400' : 'text-rose-400'}`}>
        {trendUp ? '↑' : '↓'} {trend}
      </p>
    </div>
  </div>
);

const ActionItem = ({ icon, label, count }) => (
  <div className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
    <div className="flex items-center gap-3 text-gray-500 text-[11px] font-medium">
      {icon} <span>{label}</span>
    </div>
    <div className="flex items-center gap-1 text-gray-800 font-bold text-[11px]">
      {count} <ChevronRight size={12} className="text-gray-400" />
    </div>
  </div>
);

const OrderRow = ({
  id,
  time,
  slot,
  restaurant,
  partner,
  customer,
  amount,
  status,
  statusColor,
  actions,
}) => {
  return (
    <tr className="text-gray-700 text-xs">
      {/* Order ID */}
      <td className="py-4 text-rose-400 font-semibold">{id}</td>

      {/* Date & Time */}
      <td className="py-4">{time}</td>

      {/* Time Slot */}
      <td className="py-4">{slot}</td>

      {/* Restaurant */}
      <td className="py-4 font-semibold text-gray-900">
        {restaurant}
      </td>

      {/* Partner */}
      <td className="py-4">{partner}</td>

      {/* Customer ✅ FIXED */}
      <td className="py-4">{customer}</td>

      {/* Amount ✅ FIXED */}
      <td className="py-4 font-semibold text-gray-900">
        {amount}
      </td>

      {/* Status ✅ FIXED */}
      <td className={`py-4 font-semibold ${statusColor}`}>
        {status}
      </td>

      {/* Admin Actions ✅ FIXED */}
      <td className="py-4 text-right whitespace-nowrap text-gray-500">
        <span className="cursor-pointer hover:text-gray-800">
          View
        </span>

        {actions.map((act, i) => (
          <span key={i}>
            <span className="mx-2 text-gray-300">•</span>
            <span className="cursor-pointer hover:text-gray-800">
              {act}
            </span>
          </span>
        ))}
      </td>
    </tr>
  );
};


export default DashboardHome;