import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import Modal from "../../components/Modal.jsx";
import BannerDetailsForm from "./BannerDetailsForm.jsx";

/* ================= DATE FORMATTER ================= */
const formatDateTime = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const BannerDetails = () => {
  const { bannerId } = useParams();
  const location = useLocation();

  /* ================= REAL DATA FROM CARD ================= */
  const realBanner = location.state?.banner || null;

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [bannerData, setBannerData] = useState(realBanner);

  /* ================= STATIC FALLBACK ================= */
  const staticBanner = {
    id: bannerId || "BN-2045",
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1601924582975-7aa0c33b0f1f",
    created: formatDateTime("2026-01-08T10:00:00"),
    notes: "Pongal seasonal push banner",
    startDate: formatDateTime("2026-01-12T00:00:00"),
    endDate: formatDateTime("2026-01-20T23:59:00"),
    app: "Customer App",
    placement: ["Home → Top Carousel"],
  };

  const data = bannerData || staticBanner;

  /* ================= EDIT SUBMIT ================= */
  const handleEditSubmit = (updatedForm) => {
    const now = formatDateTime(new Date());

    setBannerData((prev) => ({
      ...prev,

      // dates from form
      startDate: formatDateTime(updatedForm.startDate),
      endDate: formatDateTime(updatedForm.endDate),

      // audit fields
      notes: updatedForm.notes,
      app: updatedForm.app,
      placement: updatedForm.placement,

      // last updated
      created: now,

      // image update
      image: updatedForm.bannerFile
        ? URL.createObjectURL(updatedForm.bannerFile)
        : prev.image,
    }));

    setIsEditOpen(false);
  };

  return (
    <div className="p-6 bg-slate-50 w-full min-h-screen">
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-6xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Banner Details{" "}
              <span className="text-blue-600 text-sm">
                ({data.id})
              </span>
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Status:{" "}
              <span className="text-green-600 font-medium">
                ● {data.status}
              </span>
            </p>
          </div>

          <button
            onClick={() => setIsEditOpen(true)}
            className="bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600"
          >
            Edit Banner
          </button>
        </div>

        {/* ================= BANNER IMAGE ================= */}
        <div className="w-full overflow-hidden rounded-lg border border-gray-400 mb-6">
          <img
            src={data.image}
            alt="Banner"
            className="w-full h-[280px] object-cover"
          />
        </div>

        {/* ================= INFO GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📝 Audit Information
            </h4>

            <div className="bg-rose-50 rounded-lg p-4 text-xs min-h-[150px] space-y-4">
              <p>
                <span className="font-medium">Created By:</span>{" "}
                Marketing Admin – Priya
              </p>
              <p>
                <span className="font-medium">Created On:</span>{" "}
                {data.startDate}
              </p>
              <p>
                <span className="font-medium">Last Updated:</span>{" "}
                {data.created}
              </p>
              <p>
                <span className="font-medium">Internal Note:</span>{" "}
                {data.notes}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              ⏰ Schedule & Validity
            </h4>

            <div className="bg-rose-50 rounded-lg p-4 text-xs relative min-h-[150px] space-y-4">
              <p>
                <span className="font-medium">Start Date:</span>{" "}
                {data.startDate}
              </p>
              <p>
                <span className="font-medium">End Date:</span>{" "}
                {data.endDate}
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
          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📊 Performance Metrics (Last 30 Days)
            </h4>

            <div className="border border-gray-400 rounded-lg p-4 text-xs min-h-[140px]">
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

          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              🎯 Audience & Filters
            </h4>

            <div className="border border-gray-400 rounded-lg p-4 text-xs min-h-[140px]">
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

          <div>
            <h4 className="text-sm font-semibold text-rose-600 mb-3">
              📍 Placement & Targeting
            </h4>

            <div className="border border-gray-400 rounded-lg p-4 text-xs min-h-[140px]">
              <p className="mb-2">
                <span className="font-medium">App Target:</span>{" "}
                {data.app}
              </p>
              <p className="mb-2">
                <span className="font-medium">Section Placement:</span>{" "}
                {Array.isArray(data.placement)
                  ? data.placement.join(", ")
                  : data.placement}
              </p>
              <p>
                <span className="font-medium">Position Order:</span> 1
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      <Modal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Banner"
      >
        <BannerDetailsForm
          onSubmit={handleEditSubmit}
          initialData={data}
        />
      </Modal>
    </div>
  );
};

export default BannerDetails;
