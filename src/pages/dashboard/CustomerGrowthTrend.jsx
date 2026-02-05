import { Users, UserPlus, AlertTriangle, Ban,History  } from "lucide-react";

const chartData = [
  { day: "Mon", value: 808 },
  { day: "Tue", value: 1130 },
  { day: "Wed", value: 130 },
  { day: "Thu", value: 813 },
  { day: "Fri", value: 1130 },
  { day: "Sat", value: 813 },
  { day: "Sun", value: 1130 },
];

const stats = [
  { label: "Active Customers", value: 450, icon: Users, color: "text-green-600" },
  { label: "New Customers", value: 125, icon: UserPlus, color: "text-purple-600" },
  { label: "Flagged", value: 17, icon: AlertTriangle, color: "text-yellow-600" },
  { label: "Blocked", value: 3, icon: Ban, color: "text-red-600" },
];

export default function CustomerGrowthTrend() {
  const maxValue = Math.max(...chartData.map((d) => d.value));
  const chartHeight = 140;

  return (
    <div className="bg-white rounded-2xl border border-blue-100 p-4 mb-6">
      {/* Header */}
    <div className="mb-4 flex items-center gap-1">
  <History color="#2f56ee" size={14} />
  <p className="text-[10px] text-gray-400">
    Updated based on selected date range.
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
                  style={{ height: `${barHeight}px` }}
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
