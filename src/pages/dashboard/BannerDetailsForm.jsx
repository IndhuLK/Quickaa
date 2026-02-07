import React, { useState,useEffect } from "react";
import { Upload, Calendar } from "lucide-react";

const BannerDetailsForm = ({onSubmit,initialData}) => {
  const [form, setForm] = useState({
    title: "",
    notes: "",
    app: "",
    placement: [],
    clickAction: "",
    startDate: "",
    endDate: "",
    autoExpire: true,
    bannerFile: null,
  });
  useEffect(() => {
  if (!initialData) return;

  setForm({
    title: initialData.title || "",
    notes: initialData.notes || "",
    app: initialData.app || "",
    placement: initialData.placement || [],
    clickAction: initialData.clickAction || "",
    startDate: initialData.startDate || "",
    endDate: initialData.endDate || "",
    autoExpire:
      initialData.autoExpire !== undefined
        ? initialData.autoExpire
        : true,
    bannerFile: null, // file cannot be prefilled
  });
}, [initialData]);



  const handleCheckbox = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };
  const handleSubmit = () => {
    onSubmit(form);
  };

  return (
    <div className="max-w-md bg-white rounded-xl shadow-lg p-6 relative">
      {/* ===== BANNER TITLE ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Banner Title *
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          className="w-full mt-1 border  border-gray-400 rounded-md px-3 py-2 text-xs"
         
        />
      </div>

      {/* ===== INTERNAL NOTES ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Internal Notes
        </label>
        <input
          type="text"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
          className="w-full mt-1 border  border-gray-400 rounded-md px-3 py-2 text-xs"
          
        />
      </div>

      {/* ===== UPLOAD BANNER ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Upload Banner Image *
        </label>

        <p className="text-[10px] text-gray-400 mb-2">
          Recommended size: 1080 × 400 px | JPG, PNG | Max size: 2 MB
        </p>

        {/* LABEL triggers file input */}
        <label className="w-full bg-red-500 text-white text-xs py-2 rounded-md flex items-center justify-center gap-2 cursor-pointer hover:bg-red-600">
          <Upload size={14} />
          {form.bannerFile ? form.bannerFile.name : "Upload Banner"}

          <input
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={(e) =>
              setForm({
                ...form,
                bannerFile: e.target.files[0],
              })
            }
          />
        </label>
      </div>

     
      {/* ===== APP SELECTION ===== */}
<div className="mb-6">
  

  <div className="relative">
    <select
      value={form.app}
      onChange={(e) => setForm({ ...form, app: e.target.value })}
      className={`w-full h-[48px] border  border-gray-400 rounded-md px-4 pr-10 text-sm
        appearance-none bg-white
        ${form.app === "" ? "text-gray-400" : "text-gray-800"}
        `}
    >
      {/* Placeholder */}
      <option value="" className="text-red-500" disabled>
        App Selection *
      </option>

      <option value="Customer app">Customer app</option>
      <option value="Restaurant app">Restaurant app</option>
      <option value="Delivery Partner app">Delivery Partner app</option>
    </select>

    {/* Dropdown Arrow */}
    <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
      ▼
    </span>
  </div>
</div>



      {/* ===== PLACEMENT SECTION ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Placement Section
        </label>

        <div className="mt-2 space-y-2 text-xs text-gray-700">
          {[
            "Home – Top Carousel",
            "Restaurant Listing",
            "Cart Screen",
            "Order Confirmation",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-red-500"
                checked={form.placement.includes(item)}
                onChange={() => handleCheckbox("placement", item)}
              />

              {item}
            </label>
          ))}
        </div>
      </div>

      {/* ===== CLICK ACTION ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Click Action (On Tap Action *)
        </label>

        <div className="mt-2 space-y-2 text-xs text-gray-700">
          {[
            "Open Offer",
            "Open Coupon",
            "Open Restaurant",
            "Open Category",
            "Open External Link",
            "No Action",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="radio"
                name="action"
                className="accent-red-500"
                checked={form.clickAction === item}
                onChange={() =>
                  setForm({ ...form, clickAction: item })
                }
/>

              {item}
            </label>
          ))}
        </div>
      </div>

     
<div className="mb-4">
  <label className="text-xs text-red-500 font-medium">
    Schedule
  </label>

 <div className="flex flex-col gap-2 mt-2">
  {/* ===== Start Date & Time ===== */}
  <div>
   

    <div className="relative mt-1">
      <input
        type="datetime-local"
        value={form.startDate}
        onChange={(e) =>
          setForm({ ...form, startDate: e.target.value })
        }
        className={`w-full border border-gray-400 rounded-md px-3 py-2 text-xs
          
          ${form.startDate ? "text-gray-800" : "text-transparent"}`}
      />

      {!form.startDate && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
          Start Date & Time *
        </span>
      )}
    </div>
  </div>

  {/* ===== End Date & Time ===== */}
  <div>
   

    <div className="relative mt-1">
      <input
        type="datetime-local"
        value={form.endDate}
        onChange={(e) =>
          setForm({ ...form, endDate: e.target.value })
        }
        disabled={!form.autoExpire}
        className={`w-full border border-gray-400 rounded-md px-3 py-2 text-xs
          
          ${form.endDate ? "text-gray-800" : "text-transparent"}`}
      />

      {!form.endDate && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
          End Date & Time *
        </span>
      )}
    </div>
  </div>
</div>


  {/* ===== AUTO-EXPIRE TOGGLE ===== */}
  <div className="flex items-center justify-between mt-3">
    <span className="text-xs text-gray-700">
      Auto-expire after end date
    </span>

    <label className="relative inline-flex items-center cursor-pointer">
      {/* Logic */}
      <input
        type="checkbox"
        checked={form.autoExpire}
        onChange={(e) =>
          setForm({ ...form, autoExpire: e.target.checked })
        }
        className="sr-only"
      />

      {/* Track */}
      <div
        className={`w-9 h-5 rounded-full transition-colors duration-200
          ${form.autoExpire ? "bg-red-500" : "bg-gray-300"}`}
      />

      {/* Thumb */}
      <div
        className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow
          transition-transform duration-200
          ${form.autoExpire ? "translate-x-4" : ""}`}
      />
    </label>
  </div>
</div>


      {/* ===== SUBMIT ===== */}
      <button 
      className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600"
      onClick={handleSubmit}
      >
        Publish Now
      </button>
    </div>
  );
};

export default BannerDetailsForm;