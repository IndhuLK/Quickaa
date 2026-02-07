import React, { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DateSelector from "./DateSelector";
import Modal from "../../components/Modal.jsx";
import BannerDetailsForm from "./BannerDetailsForm.jsx";
import CampaignDetailsForm from "./CampaignDetailsForm.jsx";

const OffersAndBanners = () => {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null);
  const [cards, setCards] = useState([]);

  /* =========================
     ADD BANNER CARD
     ========================= */
  const handleAddBanner = (formData) => {
    const imageFile = formData.bannerFile; // ✅ correct source

    const newBanner = {
      id: `BN-${Date.now()}`,
      type: "banner",
      created: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Live",
      section: formData.app,
      category: "-",
      duration: `Start: ${formData.startDate} – End: ${formData.endDate}`,
      image: imageFile ? URL.createObjectURL(imageFile) : null,
    };

    setCards((prev) => [...prev, newBanner]);
    setModalType(null);
  };

  /* =========================
     ADD CAMPAIGN CARD
     ========================= */
const handleAddCampaign = (campaignData) => {
  const firstBanner = campaignData.banners?.[0];

  const newCampaign = {
    id: `CP-${Date.now()}`,
    type: "campaign",
    created: new Date().toLocaleDateString("en-GB"),
    status: "Live",

    title: campaignData.title,
    description: campaignData.description,
    startDate: campaignData.startDate,
    endDate: campaignData.endDate,
    autoExpire: campaignData.autoExpire,

    duration: `Start: ${campaignData.startDate} – End: ${campaignData.endDate}`, // ✅ FIX

    banners: campaignData.banners || [],
    coupons: campaignData.coupons || [],
    offers: campaignData.offers || [],

    image: firstBanner ? URL.createObjectURL(firstBanner) : null,
  };

  setCards((prev) => [...prev, newCampaign]);
  setModalType(null);
};




  const bannerCards = cards.filter((c) => c.type === "banner");
  const campaignCards = cards.filter((c) => c.type === "campaign");

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div className="flex flex-wrap gap-2 items-center">
          <DateSelector />
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-xs border border-rose-100">
            <Filter size={14} /> Filter
          </button>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => setModalType("banner")}
            className="flex-1 md:flex-none bg-red-500 text-white text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1"
          >
            <Plus size={14} /> Add Banner
          </button>

          <button
            onClick={() => setModalType("campaign")}
            className="flex-1 md:flex-none bg-red-500 text-white text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1"
          >
            <Plus size={14} /> Add Campaign
          </button>
        </div>
      </div>

      {/* BANNER SECTION */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Banner Details
      </h3>

      <div className="flex gap-4 md:gap-6 mb-8 flex-wrap min-h-[180px]">
        {bannerCards.length === 0 && (
          <div className="text-xs text-gray-400 italic">
            No banners added yet
          </div>
        )}

        {bannerCards.map((item) => (
          <Card
            key={item.id}
            item={item}
            onView={() =>
              navigate(`/admin/banners/${item.id}`, {
                state: { banner: item },
              })
            }
          />

        ))}
      </div>

      {/* CAMPAIGN SECTION */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Campaign Details
      </h3>

      <div className="flex gap-4 md:gap-6 flex-wrap min-h-[180px]">
        {campaignCards.length === 0 && (
          <div className="text-xs text-gray-400 italic">
            No campaigns added yet
          </div>
        )}

        {campaignCards.map((item) => (
          <Card
            key={item.id}
            item={item}
            onView={() => navigate(`/admin/campaigns/${item.id}`,{
              state: { campaign: item },
            })}
          />
        ))}
      </div>

      {/* MODAL */}
      <Modal
        open={!!modalType}
        onClose={() => setModalType(null)}
        title={
          modalType === "banner"
            ? "Banner Detail Form"
            : "Campaign Detail Form"
        }
      >
        {modalType === "banner" && (
          <BannerDetailsForm onSubmit={handleAddBanner} />
        )}

        {modalType === "campaign" && (
          <CampaignDetailsForm onSubmit={handleAddCampaign} />
        )}
      </Modal>
    </div>
  );
};

/* ================= CARD ================= */
const Card = ({ item, onView }) => (
  <div className="w-full sm:w-[280px] md:w-[300px] bg-white border border-red-200 rounded-xl shadow-sm overflow-hidden">
    <div className="p-3 text-[11px] text-gray-600 flex justify-between">
      <span>
        Created: <span className="text-red-500">{item.created}</span>
      </span>
      <span className="flex items-center gap-1 text-green-600 text-[10px]">
        <span className="w-2 h-2 bg-green-500 rounded-full" />
        {item.status}
      </span>
    </div>

    {/* IMAGE PREVIEW */}
    <div className="w-full h-[120px] bg-gray-100 flex items-center justify-center overflow-hidden">
      {item.image ? (
        <img
          src={item.image}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-[11px] text-gray-400">No Preview</span>
      )}
    </div>

    <div className="p-3 text-[11px] text-gray-700">
      <p className="bg-pink-100 px-2 py-1 rounded mb-1">
        <span className="font-medium">Section:</span>{" "}
        <span className="text-red-500">{item.section}</span>
      </p>

      <p>
        <span className="font-medium">Category:</span> {item.category}
      </p>

      <p className="text-[10px] text-gray-400 mt-1">
        ({item.duration})
      </p>
    </div>

    <div className="p-3">
      <button
        onClick={onView}
        className="w-full bg-red-500 text-white text-xs py-2 rounded-md"
      >
        View Detail
      </button>
    </div>
  </div>
);

export default OffersAndBanners;
