import React, { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Modal from "../../components/Modal.jsx";
import BannerDetailsForm from "./BannerDetailsForm"; 
import CampaignDetailForm from "./CampaignDetailForm";
import DateSelector from "./DateSelector.jsx";

const OffersAndBanners = () => {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null);

  const [cards, setCards] = useState([
    {
      id: "BN-2045",
      type: "banner",
      created: "Jan 08, 2026",
      status: "Live",
      section: "Customer App + Home",
      category: "Festival",
      duration: "Start: Jan 13 – End: Jan 16",
    },
    {
      id: "CP-1023",
      type: "campaign",
      created: "Jan 08, 2026",
      status: "Live",
      section: "Customer App + Home",
      category: "Festival",
      duration: "Start: Jan 13 – End: Jan 16",
    },
    {
      id: "CP-1049",
      type: "campaign",
      created: "Jan 08, 2026",
      status: "Live",
      section: "Delivery Partner App + Home",
      category: "Festival",
      duration: "Start: Jan 13 – End: Jan 16",
    },
  ]);

  const bannerCard = cards.filter((c) => c.type === "banner");
  const campaignCards = cards.filter((c) => c.type === "campaign");

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2 items-center">
          <DateSelector />
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-xs border border-rose-100 hover:bg-rose-100">
            <Filter size={14} /> Filter
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setModalType("banner")}
            className="flex items-center gap-1 bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600"
          >
            <Plus size={14} /> Add Banner
          </button>

          <button
            onClick={() => setModalType("campaign")}
            className="flex items-center gap-1 bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600"
          >
            <Plus size={14} /> Add Campaign
          </button>
        </div>
      </div>

      {/* ================= BANNER SECTION ================= */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Banner Details
      </h3>

      <div className="flex gap-6 mb-8">
        {bannerCard.map((item) => (
          <Card
            key={item.id}
            item={item}
            navigate={navigate}
            type="banner"
          />
        ))}
      </div>

      {/* ================= CAMPAIGN SECTION ================= */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Campaign Details
      </h3>

      <div className="flex gap-6 flex-wrap">
        {campaignCards.map((item) => (
          <Card
            key={item.id}
            item={item}
            navigate={navigate}
            type="campaign"
          />
        ))}
      </div>

      {/* ================= MODAL ================= */}
      <Modal
        open={!!modalType}
        onClose={() => setModalType(null)}
        title={
          modalType === "banner"
            ? "Banner Detail Form"
            : "Campaign Detail Form"
        }
      >
        {modalType === "banner" && <BannerDetailsForm />}
        {modalType === "campaign" && <CampaignDetailForm />}
      </Modal>
    </div>
  );
};

/* ================= CARD COMPONENT ================= */
const Card = ({ item, navigate, type }) => {
  return (
    <div className="w-[300px] bg-white border border-red-200 rounded-xl shadow-sm overflow-hidden">
      <div className="p-3 text-[11px] text-gray-600 flex justify-between">
        <span>
          Created: <span className="text-red-500">{item.created}</span>
        </span>

        <span className="flex items-center gap-1 text-green-600 text-[10px]">
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          {item.status}
        </span>
      </div>

      <div className="w-full h-[120px] bg-gray-100 flex items-center justify-center text-[11px] text-gray-400">
        Preview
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
          onClick={() =>
            navigate(
              type === "banner"
                ? `/dashboard/banners/${item.id}`
                : `/dashboard/campaigns/${item.id}`
            )
          }
          className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600"
        >
          View Detail
        </button>
      </div>
    </div>
  );
};

export default OffersAndBanners;
