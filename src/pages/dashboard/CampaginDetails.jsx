import React from "react";

const CampaignDetails = () => {
  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-6xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Campaign Details
          </h2>

          <div className="flex gap-2">
            <button className="bg-red-400 text-white text-xs px-4 py-2 rounded-md hover:bg-red-500">
              Pause Campaign
            </button>
            <button className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600">
              Edit Campaign
            </button>
          </div>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ================= LEFT CONTENT ================= */}
          <div className="lg:col-span-2 space-y-6">
            {/* ===== BANNERS ===== */}
            <div className="bg-rose-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-rose-600 mb-3 flex items-center gap-2">
                🖼 Banners
              </h4>

              <div className="flex gap-4 flex-wrap">
                {[1, 2].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white border rounded-lg p-2 w-[220px]"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1601924582975-7aa0c33b0f1f"
                      alt="Banner"
                      className="w-full h-[100px] object-cover rounded-md mb-2"
                    />

                    <p className="text-xs font-medium text-gray-700">
                      BN-PONGAL-HOME-0{i + 1}
                    </p>
                    <p className="text-[10px] text-gray-500">
                      Customer App → Home Carousel
                    </p>
                    <p className="text-[10px] text-green-600">
                      ● Active | 12 Jan – 18 Jan
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ===== COUPONS ===== */}
            <div className="bg-rose-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-orange-600 mb-3 flex items-center gap-2">
                🎟 Coupons
              </h4>

              <div className="bg-white border rounded-lg p-3 flex gap-4 items-center">
                <img
                  src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
                  alt="Coupon"
                  className="w-[160px] h-[90px] object-cover rounded-md"
                />

                <div className="text-xs text-gray-700">
                  <p className="font-medium">PONGAL100</p>
                  <p>Flat ₹100 off</p>
                  <p>Min order ₹499</p>
                  <p className="text-gray-500">Valid till 18 Jan</p>
                </div>
              </div>
            </div>

            {/* ===== OFFERS ===== */}
            <div className="bg-rose-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-red-600 mb-3 flex items-center gap-2">
                🔥 Offers
              </h4>

              <div className="bg-white border rounded-lg p-3 flex gap-4 items-center">
                <img
                  src="https://images.unsplash.com/photo-1601924582975-7aa0c33b0f1f"
                  alt="Offer"
                  className="w-[160px] h-[90px] object-cover rounded-md"
                />

                <div className="text-xs text-gray-700">
                  <p className="font-medium">
                    Flat 20% on Biryani
                  </p>
                  <p>Restaurant: Spice Hub</p>
                  <p className="text-gray-500">Valid till 18 Jan</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="space-y-6">
            {/* ===== CAMPAIGN INFO ===== */}
            <div className="text-xs text-gray-700">
              <p className="mb-2">
                <span className="font-medium">
                  Campaign Name:
                </span>{" "}
                <span className="text-red-500">
                  Pongal 2026 Festival Sale
                </span>
              </p>

              <p className="mb-2">
                <span className="font-medium">Campaign ID:</span>{" "}
                CMP-2026-014
              </p>

              <p>
                <span className="font-medium">Status:</span>{" "}
                <span className="text-green-600 font-medium">
                  ● Active
                </span>
              </p>
            </div>

            {/* ===== AUDIT INFORMATION ===== */}
            <div className="border rounded-lg p-4 text-xs">
              <h4 className="text-sm font-semibold text-rose-600 mb-3">
                📝 Audit Information
              </h4>

              <p className="mb-2">
                <span className="font-medium">Created By:</span>{" "}
                Marketing Admin – Priya
              </p>
              <p className="mb-2">
                <span className="font-medium">Created On:</span>{" "}
                08 Jan 2026
              </p>
              <p className="mb-2">
                <span className="font-medium">Last Updated:</span>{" "}
                10 Jan 2026
              </p>
              <p>
                <span className="font-medium">Internal Note:</span>{" "}
                Pongal seasonal push banner
              </p>
            </div>

            {/* ===== PERFORMANCE METRICS ===== */}
            <div className="border rounded-lg p-4 text-xs">
              <h4 className="text-sm font-semibold text-rose-600 mb-3">
                📊 Performance Metrics
              </h4>

              <p className="mb-2">
                <span className="font-medium">Impressions:</span>{" "}
                3,25,000
              </p>
              <p className="mb-2">
                <span className="font-medium">Clicks:</span>{" "}
                42,800
              </p>
              <p className="mb-2">
                <span className="font-medium">Orders:</span>{" "}
                9,340
              </p>
              <p>
                <span className="font-medium">Revenue:</span>{" "}
                ₹18.4L
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
