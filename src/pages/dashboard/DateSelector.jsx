import { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

const DateSelector = () => {
  // Initial date set to today
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const formatDate = (value) => {
    const d = new Date(value);
    // Returns DD.MM.YYYY format to match your screenshot
    return d.toLocaleDateString("en-GB").replaceAll("/", ".");
  };

  // Logic to determine if selected date is today
  const isToday = date === new Date().toISOString().split("T")[0];

  return (
    <div className="relative inline-block">
      {/* Label acts as a wrapper for the hidden input */}
      <label className="cursor-pointer group">
        <div className="bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100 flex items-center gap-2 transition-all hover:bg-rose-100">
          <Calendar size={14} className="text-rose-400" />
          
          <span className="text-rose-400 text-[13px] font-bold uppercase tracking-tight">
            {isToday ? "Today" : "Selected"} ( {formatDate(date)} )
          </span>

          <ChevronDown size={12} className="text-gray-400 group-hover:text-rose-400" />
        </div>

        {/* Native Date Input: 
            The 'showPicker()' method is useful, but simple 'absolute inset-0' 
            usually works best across all browsers to trigger the calendar.
        */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          style={{ colorScheme: 'light' }} // Ensures the picker looks clean
        />
      </label>
    </div>
  );
};

export default DateSelector;