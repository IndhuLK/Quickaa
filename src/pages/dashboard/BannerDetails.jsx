import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react"; // Back icon kaaga

const BannerDetails = () => {
  const { bannerId } = useParams();
  const navigate = useNavigate(); // Navigation kaaga

  return (
    <div className="p-6 bg-slate-50 w-full min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* ================= BACK BUTTON ================= */}
        <button 
          onClick={() => navigate(-1)} // Or use navigate("/admin/offers-and-banners")
          className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors mb-4 font-medium text-sm"
        >
          <ArrowLeft size={18} />
          Back to Offers & Banners
        </button>

        <div className="bg-white rounded-xl shadow-sm p-6">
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

            <button className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600 shadow-sm transition-all">
              Edit Banner
            </button>
          </div>

          {/* ================= BANNER IMAGE ================= */}
          <div className="w-full overflow-hidden rounded-lg border border-gray-300 mb-6">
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
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">
                📝 Audit Information
              </h4>

              <div className="bg-rose-50 rounded-lg p-4 text-xs min-h-[150px] space-y-4">
                <p><span className="font-medium text-gray-700">Created By:</span> Marketing Admin – Priya</p>
                <p><span className="font-medium text-gray-700">Created On:</span> 08 Jan 2026</p>
                <p><span className="font-medium text-gray-700">Last Updated:</span> 10 Jan 2026</p>
                <p><span className="font-medium text-gray-700">Internal Note:</span> Pongal seasonal push banner</p>
              </div>
            </div>

            {/* ===== SCHEDULE & VALIDITY ===== */}
            <div>
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">
                ⏰ Schedule & Validity
              </h4>

              <div className="bg-rose-50 rounded-lg p-4 text-xs relative min-h-[150px] space-y-4">
                <p><span className="font-medium text-gray-700">Start Date:</span> 12 Jan 2026, 12:00 AM</p>
                <p><span className="font-medium text-gray-700">End Date:</span> 20 Jan 2026, 11:59 PM</p>
                <p><span className="font-medium text-gray-700">Timezone:</span> IST</p>

                <button className="absolute bottom-4 right-4 bg-red-500 text-white text-xs px-3 py-1.5 rounded-md hover:bg-red-600 shadow-sm">
                  Disable Banner
                </button>
              </div>
            </div>
          </div>

          {/* ================= LOWER GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* PERFORMANCE */}
            <div>
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">📊 Metrics</h4>
              <div className="border border-gray-300 rounded-lg p-4 text-xs min-h-[140px] space-y-3">
                <p><span className="font-medium text-gray-700">Impressions:</span> 1,25,000</p>
                <p><span className="font-medium text-gray-700">Clicks:</span> 18,450</p>
                <p><span className="font-medium text-gray-700 font-bold">CTR:</span> 14.7%</p>
              </div>
            </div>

            {/* AUDIENCE */}
            <div>
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">🎯 Audience</h4>
              <div className="border border-gray-300 rounded-lg p-4 text-xs min-h-[140px] space-y-3">
                <p><span className="font-medium text-gray-700">Target Users:</span> All Users</p>
                <p><span className="font-medium text-gray-700">City:</span> Chennai</p>
                <p><span className="font-medium text-gray-700">User Type:</span> New & Returning</p>
                <p><span className="font-medium text-gray-700">Device:</span> Android & iOS</p>
              </div>
            </div>

            {/* PLACEMENT */}
            <div>
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">📍 Placement</h4>
              <div className="border border-gray-300 rounded-lg p-4 text-xs min-h-[140px] space-y-3">
                <p><span className="font-medium text-gray-700">App Target:</span> Customer App</p>
                <p><span className="font-medium text-gray-700 text-red-500">Placement:</span> Home → Top Carousel</p>
                <p><span className="font-medium text-gray-700">Position Order:</span> 1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerDetails;