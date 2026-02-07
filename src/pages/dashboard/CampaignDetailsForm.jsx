import React, { useState, useEffect } from "react";

const CampaignDetailsForm = ({ onSubmit, initialData }) => {
  /* =========================
     STATE
     ========================= */
  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    autoExpire: true,
  });

  const [banners, setBanners] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [offers, setOffers] = useState([]);

  /* =========================
     PREFILL WHEN EDITING
     ========================= */
  useEffect(() => {
    if (initialData) {
      setCampaign({
        title: initialData.title || "",
        description: initialData.description || "",
        startDate: initialData.startDate || "",
        endDate: initialData.endDate || "",
        autoExpire:
          initialData.autoExpire !== undefined
            ? initialData.autoExpire
            : true,
      });

     setBanners((prev) =>
  initialData.banners?.length ? initialData.banners : prev
);
setCoupons((prev) =>
  initialData.coupons?.length ? initialData.coupons : prev
);
setOffers((prev) =>
  initialData.offers?.length ? initialData.offers : prev
);

    }
  }, [initialData]);

  /* =========================
     FILE UPLOAD HANDLER
     ========================= */
  const handleUpload = (e, type) => {
    const files = Array.from(e.target.files);

    if (type === "banner") setBanners((prev) => [...prev, ...files]);
    if (type === "coupon") setCoupons((prev) => [...prev, ...files]);
    if (type === "offer") setOffers((prev) => [...prev, ...files]);
  };

  /* =========================
     SUBMIT
     ========================= */
  const handleSubmit = () => {
    onSubmit?.({
      ...campaign,
      banners,
      coupons,
      offers,
    });
  };

  return (
    <div className="space-y-4">
      {/* ===== CAMPAIGN TITLE ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">
          Campaign Title *
        </label>
        <input
          type="text"
          value={campaign.title}
          onChange={(e) =>
            setCampaign({ ...campaign, title: e.target.value })
          }
          className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-xs"
        />
      </div>

      {/* ===== DESCRIPTION ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">
          Description
        </label>
        <input
          type="text"
          value={campaign.description}
          onChange={(e) =>
            setCampaign({
              ...campaign,
              description: e.target.value,
            })
          }
          className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-xs"
        />
      </div>

      {/* ===== CAMPAIGN DURATION ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">
          Campaign Duration
        </label>

        <div className="space-y-3 mt-2">
          {/* Start Date */}
          <div className="relative">
            <input
              type="datetime-local"
              value={campaign.startDate}
              onChange={(e) =>
                setCampaign({
                  ...campaign,
                  startDate: e.target.value,
                })
              }
              className={`w-full h-[42px] border border-gray-400 rounded-md px-3 text-xs
                ${
                  campaign.startDate
                    ? "text-gray-800"
                    : "text-transparent"
                }`}
            />

            {!campaign.startDate && (
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
                Start Date & Time *
              </span>
            )}
          </div>

          {/* End Date */}
          <div className="relative">
            <input
              type="datetime-local"
              value={campaign.endDate}
              onChange={(e) =>
                setCampaign({
                  ...campaign,
                  endDate: e.target.value,
                })
              }
              disabled={!campaign.autoExpire}
              className={`w-full h-[42px] border border-gray-400 rounded-md px-3 text-xs
                ${
                  campaign.endDate
                    ? "text-gray-800"
                    : "text-transparent"
                }`}
            />

            {!campaign.endDate && (
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
                End Date & Time *
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ===== AUTO EXPIRE ===== */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-700">
          Auto-expire after end date
        </span>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={campaign.autoExpire}
            onChange={(e) =>
              setCampaign({
                ...campaign,
                autoExpire: e.target.checked,
              })
            }
            className="sr-only"
          />

          <div
            className={`w-9 h-5 rounded-full transition-colors
              ${
                campaign.autoExpire
                  ? "bg-red-500"
                  : "bg-gray-300"
              }`}
          />
          <div
            className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow
              transition-transform
              ${
                campaign.autoExpire ? "translate-x-4" : ""
              }`}
          />
        </label>
      </div>

      {/* ===== ADD CAMPAIGN ASSETS ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">
          Add Campaign Assets
        </label>

        <p className="text-[10px] text-gray-400 mb-2">
          Recommended size: 1080 × 400 px | JPG, PNG | Max size:
          2 MB
        </p>

        {/* Add Banner */}
        <label className="block">
          <input
            type="file"
            multiple
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={(e) => handleUpload(e, "banner")}
          />
          <div className="w-full bg-red-300 hover:bg-red-500 hover:text-white text-xs py-2 rounded-md mb-2 text-center cursor-pointer">
            + Add Banner
          </div>
        </label>

        {/* Add Coupon */}
        <label className="block">
          <input
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleUpload(e, "coupon")}
          />
          <div className="w-full bg-red-300 hover:bg-red-500 hover:text-white text-xs py-2 rounded-md mb-2 text-center cursor-pointer">
            + Add Coupon
          </div>
        </label>

        {/* Add Offer */}
        <label className="block">
          <input
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleUpload(e, "offer")}
          />
          <div className="w-full bg-red-300 hover:bg-red-500 hover:text-white text-xs py-2 rounded-md text-center cursor-pointer">
            + Add Offer
          </div>
        </label>
      </div>

      {/* ===== LINKED ITEMS PREVIEW ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium block mb-2">
          Linked Items Preview
        </label>

        <div className="flex gap-2 text-[10px] flex-wrap">
          <span className="px-2 py-1 bg-gray-100 rounded">
            🖼 {banners.length} Banner
          </span>
          <span className="px-2 py-1 bg-gray-100 rounded">
            🎟 {coupons.length} Coupon
          </span>
          <span className="px-2 py-1 bg-gray-100 rounded">
            🔥 {offers.length} Offer
          </span>
        </div>
      </div>

      {/* ===== SUBMIT ===== */}
      <button
        onClick={handleSubmit}
        className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600"
      >
        Publish Now
      </button>
    </div>
  );
};

export default CampaignDetailsForm;
