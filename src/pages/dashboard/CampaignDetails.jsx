import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Image as ImageIcon, Ticket, Flame, BarChart3, Info } from "lucide-react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../../config/firebase";

import Modal from "../../components/Modal.jsx";
import CampaignDetailsForm from "./CampaignDetailsForm.jsx";

const CampaignDetails = () => {
  const { campaignId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Real data from navigation state
  const realCampaign = location.state?.campaign || null;

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [campaignData, setCampaignData] = useState(realCampaign);
  const [loading, setLoading] = useState(!realCampaign);

  // Fetch from Firestore if not in state
  React.useEffect(() => {
    if (!realCampaign && campaignId) {
      const fetchCampaign = async () => {
        try {
          const docRef = doc(db, "promotions", campaignId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setCampaignData({ id: docSnap.id, ...docSnap.data() });
          } else {
            console.log("No such document!");
          }
        } catch (error) {
          console.error("Error fetching campaign:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchCampaign();
    }
  }, [campaignId, realCampaign]);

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

  const data = {
    ...staticCampaign,
    ...campaignData,
  };

  const handleEditSubmit = async (updatedForm) => {
    try {
      const processFiles = async (items) => {
        if (!items) return [];
        return await Promise.all(items.map(async (item) => {
          if (typeof item === 'string') return item; // Already a URL
          if (item instanceof File) {
            const storageRef = ref(storage, `promotions/${Date.now()}_${item.name}`);
            const snapshot = await uploadBytes(storageRef, item);
            return await getDownloadURL(snapshot.ref);
          }
          return null;
        }));
      };

      const bannerUrls = await processFiles(updatedForm.banners);
      const couponUrls = await processFiles(updatedForm.coupons);
      const offerUrls = await processFiles(updatedForm.offers);

      const updatedData = {
        title: updatedForm.title,
        description: updatedForm.description,
        startDate: updatedForm.startDate,
        endDate: updatedForm.endDate,
        autoExpire: updatedForm.autoExpire,
        banners: bannerUrls.filter(Boolean),
        coupons: couponUrls.filter(Boolean),
        offers: offerUrls.filter(Boolean),
        updatedAt: new Date().toISOString() // or serverTimestamp() if we import it
      };

      // Update Firestore
      if (data.id) {
        await updateDoc(doc(db, "promotions", data.id), updatedData);
      }

      setCampaignData((prev) => ({
        ...prev,
        ...updatedData,
        status: "Active",
      }));
      setIsEditOpen(false);
    } catch (error) {
      console.error("Error updating campaign:", error);
      alert("Failed to update campaign");
    }
  };

  /* ================= IMAGE HELPER ================= */
  const renderImage = (file) => {
    if (!file) return "https://via.placeholder.com/400x200?text=No+Image";
    return file instanceof File ? URL.createObjectURL(file) : file;
  };

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm p-4 md:p-6">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            >
              <ArrowLeft size={20} className="text-gray-600 group-hover:text-red-500" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Campaign Details</h1>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none bg-red-500 text-white text-xs px-5 py-2.5 rounded-lg font-medium hover:bg-red-600 shadow-sm transition-all">
              Pause Campaign
            </button>
            <button
              onClick={() => setIsEditOpen(true)}
              className="flex-1 md:flex-none bg-white border border-red-500 text-red-500 text-xs px-5 py-2.5 rounded-lg font-medium hover:bg-red-50 shadow-sm transition-all"
            >
              Edit Campaign
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ================= LEFT CONTENT (8 columns) ================= */}
          <div className="lg:col-span-8 space-y-8">

            {/* ===== BANNERS SECTION ===== */}
            <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-green-100 text-green-600 rounded-lg"><ImageIcon size={18} /></div>
                <h3 className="font-bold text-red-500 uppercase tracking-wider text-xs">Banners</h3>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {(data.banners?.length ? data.banners : [null, null]).map((file, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 shadow-sm min-w-[280px] border border-gray-100">
                    <img
                      src={renderImage(file)}
                      alt="Banner"
                      className="w-full h-32 object-cover rounded-lg mb-3 bg-gray-100"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-gray-800">BN-PONGAL-HOME-{i + 1}</p>
                      <ul className="text-[10px] text-gray-500 space-y-0.5">
                        <li>• Customer App → Home Carousel</li>
                        <li>• Active | 12 Jan – 18 Jan</li>
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ===== COUPONS SECTION ===== */}
            <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg"><Ticket size={18} /></div>
                <h3 className="font-bold text-red-500 uppercase tracking-wider text-xs">Coupons</h3>
              </div>

              {(data.coupons?.length ? data.coupons : [null]).map((file, i) => (
                <div key={i} className="bg-white rounded-xl p-3 shadow-sm flex flex-col md:flex-row gap-4 border border-gray-100">
                  <img
                    src={renderImage(file)}
                    alt="Coupon"
                    className="w-full md:w-56 h-28 object-cover rounded-lg bg-gray-100"
                  />
                  <div className="flex-1 space-y-2 py-1">
                    <p className="text-xs font-bold text-gray-800 uppercase tracking-widest">PONGAL100</p>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Flat ₹100 off</li>
                      <li>• Min order ₹499</li>
                      <li>• Valid till 18 Jan</li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* ===== OFFERS SECTION ===== */}
            <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-red-100 text-red-600 rounded-lg"><Flame size={18} /></div>
                <h3 className="font-bold text-red-500 uppercase tracking-wider text-xs">Offers</h3>
              </div>

              {(data.offers?.length ? data.offers : [null]).map((file, i) => (
                <div key={i} className="bg-white rounded-xl p-3 shadow-sm flex flex-col md:flex-row gap-4 border border-gray-100">
                  <img
                    src={renderImage(file)}
                    alt="Offer"
                    className="w-full md:w-56 h-28 object-cover rounded-lg bg-gray-100"
                  />
                  <div className="flex-1 space-y-2 py-1">
                    <p className="text-xs font-bold text-gray-800">Flat 20% on Biriyani</p>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Restaurant: Spice Hub</li>
                      <li>• Valid till 18 Jan</li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT PANEL (4 columns) ================= */}
          <div className="lg:col-span-4 space-y-6">

            {/* CAMPAIGN STATUS CARD */}
            <div className="p-4 bg-white rounded-xl space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 font-medium">Campaign Name:</span>
                <span className="text-red-500 font-bold">{data.title}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 font-medium">Campaign ID:</span>
                <span className="text-gray-800 font-bold">{data.id}</span>
              </div>
              <div className="flex justify-between text-xs items-center">
                <span className="text-gray-500 font-medium">Status:</span>
                <span className="flex items-center gap-1.5 px-2 py-1 bg-green-50 text-green-600 rounded-full font-bold text-[10px]">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Active
                </span>
              </div>
            </div>

            {/* AUDIT INFO CARD */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4 text-pink-500 border-b pb-2">
                <Info size={16} />
                <h4 className="text-xs font-bold uppercase tracking-wide">Audit Information</h4>
              </div>
              <div className="space-y-4 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-gray-400">Created By:</span>
                  <span className="text-gray-800 font-bold text-right">Marketing Admin – Priya</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Created On:</span>
                  <span className="text-gray-800 font-bold">{data.created}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Updated:</span>
                  <span className="text-gray-800 font-bold">{data.updated}</span>
                </div>
                <div className="pt-2 border-t mt-2">
                  <span className="text-gray-400 block mb-1">Internal Note:</span>
                  <p className="text-gray-700 italic leading-relaxed">{data.description}</p>
                </div>
              </div>
            </div>

            {/* PERFORMANCE METRICS CARD */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-red-500 border-b pb-2">
                <BarChart3 size={16} />
                <h4 className="text-xs font-bold uppercase tracking-wide">Performance Metrics</h4>
              </div>
              <div className="space-y-4 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-medium">Impressions:</span>
                  <span className="text-gray-900 font-bold">3,25,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-medium">Clicks:</span>
                  <span className="text-gray-900 font-bold">42,800</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-medium">Orders:</span>
                  <span className="text-gray-900 font-bold">9,340</span>
                </div>
                <div className="flex justify-between pt-2 border-t font-bold text-xs">
                  <span className="text-gray-500 font-medium">Revenue:</span>
                  <span className="text-gray-900">₹18.4L</span>
                </div>
              </div>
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