import React, { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DateSelector from "./DateSelector";
import Modal from "../../components/Modal.jsx";
import BannerDetailsForm from "./BannerDetailsForm";
import CampaignDetailForm from "./CampaignDetailForm";

const OffersAndBanners = () => {
  const navigate = useNavigate();

  /* =========================
     MODAL CONTROL
     ========================= */
  const [modalType, setModalType] = useState(null); // "banner" | "campaign" | null

  /* =========================
     CARDS STATE
     ========================= */
  const [cards, setCards] = useState([
    {
      id: "BN-2045",
      created: "Jan 08, 2026",
      status: "Live",
      section: "Customer App + Home",
      category: "Festival",
      campaign: "Pongal 2026",
      duration: "Start: Jan 13 – End: Jan 16",
    },
  ]);

  /* =========================
     ADD NEW BANNER
     ========================= */
  const handleAddBanner = (formData) => {
    const bannerId = `BN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newCard = {
      id: bannerId,
      created: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Live",
      section: formData.app,
      category: "-",
      campaign: "",
      duration: `Start: ${formData.startDate} – End: ${formData.endDate}`,
    };

    setCards((prev) => [newCard, ...prev]);
    setModalType(null);
  };

  /* =========================
     ADD NEW CAMPAIGN
     ========================= */
  const handleAddCampaign = (campaignData) => {
    const campaignId = `CP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newCampaignCard = {
      id: campaignId,
      created: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Live",
      section: "Campaign",
      category: "-",
      campaign: campaignData.title,
      duration: `Start: ${campaignData.startDate} – End: ${campaignData.endDate}`,
    };

    setCards((prev) => [newCampaignCard, ...prev]);
    setModalType(null);
  };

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

      {/* ================= CARDS ================= */}
      <div className="flex gap-6 flex-wrap">
        {cards.map((item, index) => (
          <div
            key={index}
            className="w-[300px] bg-white border border-red-200 rounded-xl shadow-sm overflow-hidden"
          >
            <div className="p-3 text-[11px] text-gray-600 flex justify-between">
              <span>
                Created:{" "}
                <span className="text-red-500">{item.created}</span>
              </span>

              <span className="flex items-center gap-1 text-green-600 text-[10px]">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                {item.status}
              </span>
            </div>

            <div className="w-full h-[120px] bg-gray-100 flex items-center justify-center text-[11px] text-gray-400">
              Preview
            </div>

            <div className="p-3 space-y-1 text-[11px] text-gray-700">
              <p className="bg-pink-100 px-2 py-1 rounded">
                <span className="font-medium">Section:</span>{" "}
                <span className="text-red-500">{item.section}</span>
              </p>

              <p>
                <span className="font-medium">Category:</span>{" "}
                {item.category}
              </p>

              {item.campaign && (
                <p>
                  <span className="font-medium">Campaign:</span>{" "}
                  <span className="text-red-500">{item.campaign}</span>
                </p>
              )}

              <p className="text-[10px] text-gray-400">
                ({item.duration})
              </p>
            </div>

            <div className="p-3">
              <button
                onClick={() =>
                  navigate(`/dashboard/banners/${item.id}`)
                }
                className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600"
              >
                View Detail
              </button>
            </div>
          </div>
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
        {modalType === "banner" && (
          <BannerDetailsForm onSubmit={handleAddBanner} />
        )}

        {modalType === "campaign" && (
          <CampaignDetailForm onSubmit={handleAddCampaign} />
        )}
      </Modal>
    </div>
  );
};

export default OffersAndBanners;
