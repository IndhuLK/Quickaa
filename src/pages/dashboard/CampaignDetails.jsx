import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import Modal from "../../components/Modal.jsx";
import CampaignDetailsForm from "./CampaignDetailsForm.jsx";

const CampaignDetails = () => {
  const { campaignId } = useParams();
  const location = useLocation();

  // real data if navigated from card
  const realCampaign = location.state?.campaign || null;

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [campaignData, setCampaignData] = useState(realCampaign);

  /* ================= STATIC FALLBACK ================= */
  const staticCampaign = {
    id: campaignId || "CMP-2026-014",
    title: "Pongal 2026 Festival Sale",
    status: "Active",
    description: "Pongal seasonal push banner",
    banners: [],
    coupons: [],
    offers: [],
    created: "08 Jan 2026",
    updated: "10 Jan 2026",
  };

  /* ================= SAFE MERGE ================= */
  const data = {
    ...staticCampaign,
    ...campaignData,
    banners: campaignData?.banners || [],
    coupons: campaignData?.coupons || [],
    offers: campaignData?.offers || [],
  };

  /* ================= EDIT SUBMIT ================= */
  const handleEditSubmit = (updatedForm) => {
    setCampaignData((prev) => ({
      ...prev,
      ...updatedForm,
      status: "Active",
    }));
    setIsEditOpen(false);
  };

  /* ================= IMAGE HELPER ================= */
const renderImage = (file) =>
  file instanceof File ? URL.createObjectURL(file) : "";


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
            <button
              onClick={() => setIsEditOpen(true)}
              className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600"
            >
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
                {(data.banners.length ? data.banners : [null, null]).map(
                  (file, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-lg p-2 w-[220px]"
                    >
                      <img
                        src={renderImage(file)}
                        alt="Banner"
                        className="w-full h-[100px] object-cover rounded-md mb-2 bg-gray-200"
                      />

                      <p className="text-xs font-medium text-gray-700">
                        {data.title}
                      </p>
                      
                    </div>
                  )
                )}
              </div>
            </div>

            {/* ===== COUPONS ===== */}
            <div className="bg-rose-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-orange-600 mb-3 flex items-center gap-2">
                🎟 Coupons
              </h4>

              {(data.coupons.length ? data.coupons : [null]).map(
                (file, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg p-3 flex gap-4 items-center"
                  >
                    <img
                      src={renderImage(file)}
                      alt="Coupon"
                      className="w-[160px] h-[90px] object-cover rounded-md bg-gray-200"
                    />

                    <div className="text-xs text-gray-700">
                      <p className="font-medium">Coupon {i + 1}</p>
                      <p className="text-gray-500">Valid till: {data.endDate}</p>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ===== OFFERS ===== */}
            <div className="bg-rose-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-red-600 mb-3 flex items-center gap-2">
                🔥 Offers
              </h4>

              {(data.offers.length ? data.offers : [null]).map(
                (file, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg p-3 flex gap-4 items-center"
                  >
                    <img
                      src={renderImage(file)}
                      alt="Offer"
                      className="w-[160px] h-[90px] object-cover rounded-md bg-gray-200"
                    />

                    <div className="text-xs text-gray-700">
                      <p className="font-medium">Offer {i + 1}</p>
                      <p className="text-gray-500">Valid till:{data.endDate}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="space-y-6">
            {/* ===== CAMPAIGN INFO ===== */}
            <div className="text-xs text-gray-700">
              <p className="mb-2">
                <span className="font-medium">Campaign Name:</span>{" "}
                <span className="text-red-500">{data.title}</span>
              </p>

              <p className="mb-2">
                <span className="font-medium">Campaign ID:</span>{" "}
                {data.id}
              </p>

              <p>
                <span className="font-medium">Status:</span>{" "}
                <span className="text-green-600 font-medium">
                  ● {data.status}
                </span>
              </p>
            </div>

            {/* ===== AUDIT INFORMATION ===== */}
            <div className="border border-gray-400 p-4 text-xs space-y-4">
              <h4 className="text-sm font-semibold text-rose-600 mb-3">
                📝 Audit Information
              </h4>

              <p>
                <span className="font-medium">Created By:</span>{" "}
                Marketing Admin – Priya
              </p>
              <p>
                <span className="font-medium">Created On:</span>{" "}
                {data.created}
              </p>
              <p>
                <span className="font-medium">Last Updated:</span>{" "}
                {data.updated}
              </p>
              <p>
                <span className="font-medium">Internal Note:</span>{" "}
                {data.description}
              </p>
            </div>

            {/* ===== PERFORMANCE METRICS ===== */}
            <div className="border border-gray-400 rounded-lg p-4 text-xs space-y-4">
              <h4 className="text-sm font-semibold text-rose-600 mb-3">
                📊 Performance Metrics
              </h4>

              <p>
                <span className="font-medium">Impressions:</span>{" "}
                3,25,000
              </p>
              <p>
                <span className="font-medium">Clicks:</span>{" "}
                42,800
              </p>
              <p>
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

      {/* ================= EDIT MODAL ================= */}
      <Modal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Campaign"
      >
        <CampaignDetailsForm
          onSubmit={handleEditSubmit}
          initialData={data}
        />
      </Modal>
    </div>
  );
};

export default CampaignDetails;
