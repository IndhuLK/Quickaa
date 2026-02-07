import { Users, UserPlus, AlertTriangle, Ban, History } from "lucide-react";

export default function CustomerGrowthTrend({ users = [] }) {
  // 1. Calculate Stats
  const activeCount = users.filter(u => u.status === 'Active').length;
  // New customers (e.g., joined in last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const newCount = users.filter(u => {
    const joined = u.createdAt?.toDate ? u.createdAt.toDate() : new Date(u.joinedAt || 0);
    return joined > thirtyDaysAgo;
  }).length;

  const flaggedCount = users.filter(u => u.status === 'Flagged').length;
  const blockedCount = users.filter(u => u.status === 'Blocked').length;

  const stats = [
    { label: "Active Customers", value: activeCount, icon: Users, color: "text-green-600" },
    { label: "New Customers", value: newCount, icon: UserPlus, color: "text-purple-600" },
    { label: "Flagged", value: flaggedCount, icon: AlertTriangle, color: "text-yellow-600" },
    { label: "Blocked", value: blockedCount, icon: Ban, color: "text-red-600" },
  ];

  // 2. Calculate Chart Data (Last 7 Days)
  const chartData = [];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayName = days[d.getDay()];
    // Count users joined on this day
    const count = users.filter(u => {
      const joined = u.createdAt?.toDate ? u.createdAt.toDate() : new Date(u.joinedAt || 0);
      return joined.toDateString() === d.toDateString();
    }).length;

    chartData.push({ day: dayName, value: count });
  }

  const maxValue = Math.max(...chartData.map((d) => d.value), 10); // Min max 10 for visuals
  const chartHeight = 140;

  return (
    <div className="bg-white rounded-2xl border border-blue-100 p-4 mb-6">
      {/* Header */}
      <div className="mb-4 flex items-center gap-1">
        <History color="#2f56ee" size={14} />
        <p className="text-[10px] text-gray-400">
          Updated based on live data.
        </p>
      </div>


      {/* ===== GRID LAYOUT (FIX) ===== */}
      <div
        className="grid gap-6 items-start"
        style={{
          gridTemplateColumns: "1fr 1px 1.2fr",
        }}
      >
        {/* ===== Chart ===== */}
        <div className="flex items-end justify-between h-[160px] border-b border-gray-100 px-2 mt-15">
          {chartData.map((item, i) => {
            const barHeight = (item.value / maxValue) * chartHeight;

            return (
              <div
                key={i}
                className="flex flex-col items-center justify-end h-full"
              >
                {/* Value */}
                <span className="mb-1 text-[10px] bg-pink-100 text-rose-600 px-2 py-0.5 rounded-full">
                  {item.value}
                </span>

                {/* Bar */}
                <div
                  className="w-6 bg-blue-200 rounded-t-md transition-all duration-500"
                  style={{ height: `${Math.max(barHeight, 4)}px` }}
                />

                {/* Day */}
                <span className="mt-1 text-[10px] font-bold text-gray-700">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>

        {/* ===== Divider ===== */}
        <div className="h-[200px] border-l border-dashed border-blue-200" />

        {/* ===== Stats ===== */}
        <div className="grid grid-cols-2 gap-4 p-2 h-full w-150 ml-7">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="bg-blue-200 rounded-lg p-4 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 text-l font-bold text-gray-700 h-10">
                  <Icon size={16} className={s.color} />
                  {s.label}
                </div>

                <span className={`text-xl font-semibold ${s.color} text-right`}>
                  {s.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
