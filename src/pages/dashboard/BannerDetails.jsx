import React from "react";
import { useParams } from "react-router-dom";

const BannerDetails = () => {
  const { bannerId } = useParams();

  return (
    <div className="p-6 bg-slate-50 w-full min-h-screen">
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-6xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Banner Details{" "}
              <span className="text-blue-600 text-sm">
                ({bannerId || "BN-2045"})
              </span>
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Status:{" "}
              <span className="text-green-600 font-medium">● Active</span>
            </p>
          </div>

          <button className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600">
            Edit Banner
          </button>
        </div>

        {/* ================= BANNER IMAGE ================= */}
        <div className="w-full overflow-hidden rounded-lg border border-gray-400  mb-6">
          <img
            src="https://images.unsplash.com/photo-1601924582975-7aa0c33b0f1f"
            alt="Banner"
            className="w-full h-[280px] object-cover"
          />
        </div>

        {/* ================= INFO GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ===== AUDIT INFORMATION ===== */}
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📝 Audit Information
            </h4>

            <div className="bg-rose-50  rounded-lg p-4 text-xs min-h-[150px] space-y-4">
              <p >
                <span className="font-medium">Created By:</span>{" "}
                Marketing Admin – Priya
              </p>
              <p >
                <span className="font-medium">Created On:</span> 08 Jan 2026
              </p>
              <p >
                <span className="font-medium">Last Updated:</span> 10 Jan 2026
              </p>
              <p>
                <span className="font-medium">Internal Note:</span>{" "}
                Pongal seasonal push banner
              </p>
            </div>
          </div>

          {/* ===== SCHEDULE & VALIDITY ===== */}
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              ⏰ Schedule & Validity
            </h4>

            <div className="bg-rose-50 rounded-lg p-4 text-xs relative min-h-[150px] space-y-4">
              <p >
                <span className="font-medium">Start Date:</span>{" "}
                12 Jan 2026, 12:00 AM
              </p>
              <p >
                <span className="font-medium">End Date:</span>{" "}
                20 Jan 2026, 11:59 PM
              </p>
              <p>
                <span className="font-medium">Timezone:</span> IST
              </p>

              <button className="absolute bottom-4 right-4 bg-red-500 text-white text-xs px-3 py-1.5 rounded-md hover:bg-red-600">
                Disable Banner
              </button>
            </div>
          </div>
        </div>

        {/* ================= LOWER GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* ===== PERFORMANCE METRICS ===== */}
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📊 Performance Metrics (Last 30 Days)
            </h4>

            <div className="border border-gray-400  rounded-lg p-4 text-xs min-h-[140px]">
              <p className="mb-2">
                <span className="font-medium">Impressions:</span> 1,25,000
              </p>
              <p className="mb-2">
                <span className="font-medium">Clicks:</span> 18,450
              </p>
              <p>
                <span className="font-medium">CTR:</span> 14.7%
              </p>
            </div>
          </div>

          {/* ===== AUDIENCE & FILTERS ===== */}
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              🎯 Audience & Filters
            </h4>

            <div className="border border-gray-400  rounded-lg p-4 text-xs min-h-[140px]">
              <p className="mb-2">
                <span className="font-medium">Target Users:</span> All Users
              </p>
              <p className="mb-2">
                <span className="font-medium">City:</span> Chennai
              </p>
              <p className="mb-2">
                <span className="font-medium">User Type:</span> New & Returning
              </p>
              <p>
                <span className="font-medium">Device:</span> Android & iOS
              </p>
            </div>
          </div>

          {/* ===== PLACEMENT & TARGETING ===== */}
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📍 Placement & Targeting
            </h4>

            <div className="border border-gray-400 rounded-lg p-4 text-xs min-h-[140px]">
              <p className="mb-2">
                <span className="font-medium">App Target:</span> Customer App
              </p>
              <p className="mb-2">
                <span className="font-medium">Section Placement:</span>{" "}
                Home → Top Carousel
              </p>
              <p>
                <span className="font-medium">Position Order:</span> 1
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerDetails;
