import React, { useState } from "react";
import { Plus, Filter, Edit2, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DateSelector from "./DateSelector";
import Modal from "../../components/Modal.jsx";
import BannerDetailsForm from "./BannerDetailsForm.jsx";
import CampaignDetailsForm from "./CampaignDetailsForm.jsx";

import { useCollection } from "../../hooks/useCollection";
import { db, storage } from "../../config/firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const OffersAndBanners = () => {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  const { documents: cards } = useCollection('promotions');

  const handleSave = async (formData, type) => {
    try {
      let imageUrl = editingItem?.image || null;

      // Image Upload Logic
      const file = type === "banner" ? formData.bannerFile : formData.banners?.[0];
      if (file && typeof file !== 'string') { // Check if it's a new file
        const storageRef = ref(storage, `promotions/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const payload = {
        ...formData,
        type,
        image: imageUrl,
        updatedAt: serverTimestamp(),
        // Ensure derived fields are saved or calculated on client
        status: "Live", // Default or form data
        section: type === "banner" ? formData.app : "Campaign Bundle",
        category: type === "banner" ? "-" : "Offer",
        startDate: formData.startDate,
        endDate: formData.endDate
      };

      // Remove File objects from payload to avoid serialization errors
      delete payload.bannerFile;
      delete payload.banners;

      if (editingItem) {
        await updateDoc(doc(db, 'promotions', editingItem.id), payload);
      } else {
        await addDoc(collection(db, 'promotions'), {
          ...payload,
          createdAt: serverTimestamp(),
          created: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        });
      }
    } catch (error) {
      console.error("Error saving promotion:", error);
      alert("Failed to save. Check console for details.");
    }

    setModalType(null);
    setEditingItem(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      try {
        await deleteDoc(doc(db, 'promotions', id));
      } catch (e) {
        console.error("Error deleting:", e);
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setModalType(item.type);
  };

  const bannerCards = cards ? cards.filter((c) => c.type === "banner") : [];
  const campaignCards = cards ? cards.filter((c) => c.type === "campaign") : [];

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">
      {/* HEADER - RESPONSIVE */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
          <div className="flex-1 md:flex-none">
            <DateSelector />
          </div>
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-xs border border-rose-100 hover:bg-rose-100 transition-colors">
            <Filter size={14} /> Filter
          </button>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => { setEditingItem(null); setModalType("banner"); }}
            className="flex-1 md:flex-none bg-red-500 text-white text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1 hover:bg-red-600 transition-all active:scale-95"
          >
            <Plus size={14} /> Add Banner
          </button>

          <button
            onClick={() => { setEditingItem(null); setModalType("campaign"); }}
            className="flex-1 md:flex-none bg-red-500 text-white text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1 hover:bg-red-600 transition-all active:scale-95"
          >
            <Plus size={14} /> Add Campaign
          </button>
        </div>
      </div>

      {/* BANNER SECTION */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Banner Details</h3>
      <div className="flex gap-4 md:gap-6 mb-8 flex-wrap min-h-[180px]">
        {bannerCards.length === 0 && <div className="text-xs text-gray-400 italic">No banners added yet</div>}
        {bannerCards.map((item) => (
          <Card
            key={item.id}
            item={item}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}
            onView={() => navigate(`/admin/banners/${item.id}`, { state: { banner: item } })}
          />
        ))}
      </div>

      {/* CAMPAIGN SECTION */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Campaign Details</h3>
      <div className="flex gap-4 md:gap-6 flex-wrap min-h-[180px]">
        {campaignCards.length === 0 && <div className="text-xs text-gray-400 italic">No campaigns added yet</div>}
        {campaignCards.map((item) => (
          <Card
            key={item.id}
            item={item}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}
            onView={() => navigate(`/admin/campaigns/${item.id}`, { state: { campaign: item } })}
          />
        ))}
      </div>

      {/* MODAL */}
      <Modal
        open={!!modalType}
        onClose={() => { setModalType(null); setEditingItem(null); }}
        title={editingItem ? `Edit ${modalType === "banner" ? "Banner" : "Campaign"}` : (modalType === "banner" ? "Banner Detail Form" : "Campaign Detail Form")}
      >
        {modalType === "banner" && (
          <BannerDetailsForm
            initialData={editingItem}
            onSubmit={(data) => handleSave(data, "banner")}
          />
        )}

        {modalType === "campaign" && (
          <CampaignDetailsForm
            initialData={editingItem}
            onSubmit={(data) => handleSave(data, "campaign")}
          />
        )}
      </Modal>
    </div>
  );
};

/* ================= CARD ================= */
const Card = ({ item, onView, onEdit, onDelete }) => (
  <div className="w-full sm:w-[280px] md:w-[300px] bg-white border border-red-200 rounded-xl shadow-sm overflow-hidden relative group">
    {/* Edit/Delete Buttons - Visible on Hover */}
    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-1 rounded-md">
      <button onClick={onEdit} className="p-1 text-blue-500 hover:bg-blue-50 rounded"><Edit2 size={14} /></button>
      <button onClick={onDelete} className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
    </div>

    <div className="p-3 text-[11px] text-gray-600 flex justify-between">
      <span>Created: <span className="text-red-500">{item.created}</span></span>
      <span className="flex items-center gap-1 text-green-600 text-[10px]">
        <span className="w-2 h-2 bg-green-500 rounded-full" />
        {item.status}
      </span>
    </div>

    {/* IMAGE PREVIEW */}
    <div className="w-full h-[120px] bg-gray-100 flex items-center justify-center overflow-hidden">
      {item.image ? (
        <img src={item.image} alt="Preview" className="w-full h-full object-cover" />
      ) : (
        <span className="text-[11px] text-gray-400">No Preview</span>
      )}
    </div>

    <div className="p-3 text-[11px] text-gray-700">
      <p className="bg-pink-100 px-2 py-1 rounded mb-1 flex justify-between">
        <span><span className="font-medium">Section:</span> <span className="text-red-500">{item.section}</span></span>
      </p>
      <p><span className="font-medium">Category:</span> {item.category}</p>
      <p className="text-[10px] text-gray-400 mt-1">({item.duration})</p>
    </div>

    <div className="p-3">
      <button onClick={onView} className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600 transition-colors">
        View Detail
      </button>
    </div>
  </div>
);

export default OffersAndBanners;