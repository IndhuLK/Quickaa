import React, { useState, useEffect } from "react";
import { Plus, Filter, Upload, Edit2, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Modal from "../../components/Modal.jsx";
import DateSelector from "./DateSelector.jsx";

/* =============================================================
   1. MAIN DASHBOARD COMPONENT
   ============================================================= */
const OffersAndBanners = () => {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null); // 'banner' or 'campaign'
  const [editingItem, setEditingItem] = useState(null); // Edit panna pora data
  
  // Initial Data
  const [cards, setCards] = useState([
    { id: "BN-2045", type: "banner", title: "Pongal Special", created: "Jan 08, 2026", status: "Live", section: "Home – Top Carousel", category: "Festival", duration: "Jan 13 – Jan 16", image: null },
    { id: "CP-1023", type: "campaign", title: "Winter Sale", created: "Jan 08, 2026", status: "Live", section: "Restaurant Listing", category: "Seasonal", duration: "Jan 13 – Jan 16", image: null },
  ]);

  // --- DELETE LOGIC ---
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      setCards(cards.filter(card => card.id !== id));
    }
  };

  // --- EDIT LOGIC (Open Modal with Data) ---
  const handleEdit = (item) => {
    setEditingItem(item);
    setModalType(item.type);
  };

  // --- SAVE/UPDATE LOGIC ---
  const handleSave = (formData) => {
    if (editingItem) {
      // Update existing card
      setCards(cards.map(c => c.id === editingItem.id ? { ...c, ...formData } : c));
    } else {
      // Add new card
      const newId = formData.type === "banner" ? `BN-${Math.floor(1000 + Math.random() * 9000)}` : `CP-${Math.floor(1000 + Math.random() * 9000)}`;
      const newCard = {
        ...formData,
        id: newId,
        created: new Date().toLocaleDateString('en-US', { month: 'short', day: '02', year: 'numeric' }),
        status: "Live",
      };
      setCards([newCard, ...cards]);
    }
    setModalType(null);
    setEditingItem(null);
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="flex gap-2 items-center">
          <DateSelector />
          <button className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-md text-rose-500 text-xs border border-rose-100 hover:bg-rose-100 transition-all">
            <Filter size={14} /> Filter
          </button>
        </div>

        <div className="flex gap-2">
          <button onClick={() => { setEditingItem(null); setModalType("banner"); }} className="flex items-center gap-1 bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600 shadow-sm transition-all">
            <Plus size={14} /> Add Banner
          </button>
          <button onClick={() => { setEditingItem(null); setModalType("campaign"); }} className="flex items-center gap-1 bg-red-500 text-white text-xs px-4 py-2 rounded-md hover:bg-red-600 shadow-sm transition-all">
            <Plus size={14} /> Add Campaign
          </button>
        </div>
      </div>

      {/* RENDER SECTIONS */}
      {["banner", "campaign"].map((sectionType) => (
        <section key={sectionType} className="mb-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 px-1 capitalize">{sectionType} Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cards.filter(c => c.type === sectionType).map(item => (
              <Card 
                key={item.id} 
                item={item} 
                onEdit={() => handleEdit(item)} 
                onDelete={() => handleDelete(item.id)}
                navigate={navigate} 
              />
            ))}
          </div>
        </section>
      ))}

      {/* MODAL */}
      <Modal
        open={!!modalType}
        onClose={() => { setModalType(null); setEditingItem(null); }}
        title={editingItem ? `Edit ${modalType}` : `Create New ${modalType}`}
      >
        <div className="py-2">
          {modalType === "banner" && (
            <BannerDetailsForm 
              initialData={editingItem} 
              onSave={handleSave} 
              onCancel={() => setModalType(null)} 
            />
          )}
          {modalType === "campaign" && (
            <CampaignDetailsForm 
              initialData={editingItem} 
              onSave={handleSave} 
              onCancel={() => setModalType(null)} 
            />
          )}
        </div>
      </Modal>
    </div>
  );
};

/* =============================================================
   2. CARD COMPONENT (With Edit & Delete)
   ============================================================= */
const Card = ({ item, onEdit, onDelete, navigate }) => (
  <div className="bg-white border border-red-100 rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden relative group">
    {/* Action Overlay */}
    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
      <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="p-1.5 bg-white/90 rounded-full text-blue-600 shadow-sm hover:bg-blue-50">
        <Edit2 size={14} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 bg-white/90 rounded-full text-red-600 shadow-sm hover:bg-red-50">
        <Trash2 size={14} />
      </button>
    </div>

    <div className="p-3 text-[11px] text-gray-600 flex justify-between">
      <span>Created: <span className="text-red-500 font-medium">{item.created}</span></span>
      <span className="flex items-center gap-1 text-green-600 font-bold">
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> {item.status}
      </span>
    </div>

    {/* IMAGE PREVIEW */}
    <div className="w-full h-[140px] bg-slate-100 flex items-center justify-center overflow-hidden">
      {item.image ? (
        <img src={item.image} alt="Preview" className="w-full h-full object-cover" />
      ) : (
        <span className="text-[11px] text-gray-400 italic">No Image Uploaded</span>
      )}
    </div>

    <div className="p-4 space-y-2">
      <h4 className="font-bold text-gray-800 text-sm truncate">{item.title || "Untitled"}</h4>
      <div className="bg-rose-50 px-2 py-1.5 rounded text-[11px]">
        <span className="text-gray-500">Section:</span> <span className="text-red-600 font-semibold">{item.section}</span>
      </div>
      <p className="text-[11px] text-gray-700 italic">Category: {item.category || "General"}</p>
      <p className="text-[10px] text-gray-400 font-medium">{item.duration}</p>
      
      <button
        onClick={() => navigate(item.type === "banner" ? `/admin/banners/${item.id}` : `/admin/campaigns/${item.id}`)}
        className="w-full bg-red-500 text-white text-xs py-2 rounded-md mt-2 hover:bg-red-600 transition-colors"
      >
        View Detail
      </button>
    </div>
  </div>
);

/* =============================================================
   3. BANNER FORM (With Edit Refill Logic)
   ============================================================= */
const BannerDetailsForm = ({ initialData, onSave, onCancel }) => {
 const [form, setForm] = useState({
    title: "",
    notes: "",
    app: "",
    placement: [],
    clickAction: "",
    startDate: "",
    endDate: "",
    autoExpire: true,
    bannerFile: null,
  });

  const handleCheckbox = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  return (
   <div className="max-w-md bg-white rounded-xl shadow-lg p-6 relative">
      {/* ===== BANNER TITLE ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Banner Title *
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          className="w-full mt-1 border  border-gray-400 rounded-md px-3 py-2 text-xs"
         
        />
      </div>

      {/* ===== INTERNAL NOTES ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Internal Notes
        </label>
        <input
          type="text"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
          className="w-full mt-1 border  border-gray-400 rounded-md px-3 py-2 text-xs"
          
        />
      </div>

      {/* ===== UPLOAD BANNER ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Upload Banner Image *
        </label>

        <p className="text-[10px] text-gray-400 mb-2">
          Recommended size: 1080 × 400 px | JPG, PNG | Max size: 2 MB
        </p>

        {/* LABEL triggers file input */}
        <label className="w-full bg-red-500 text-white text-xs py-2 rounded-md flex items-center justify-center gap-2 cursor-pointer hover:bg-red-600">
          <Upload size={14} />
          {form.bannerFile ? form.bannerFile.name : "Upload Banner"}

          <input
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={(e) =>
              setForm({
                ...form,
                bannerFile: e.target.files[0],
              })
            }
          />
        </label>
      </div>

     
      {/* ===== APP SELECTION ===== */}
<div className="mb-6">
  

  <div className="relative">
    <select
      value={form.app}
      onChange={(e) => setForm({ ...form, app: e.target.value })}
      className={`w-full h-[48px] border  border-gray-400 rounded-md px-4 pr-10 text-sm
        appearance-none bg-white
        ${form.app === "" ? "text-gray-400" : "text-gray-800"}
        `}
    >
      {/* Placeholder */}
      <option value="" className="text-red-500" disabled>
        App Selection *
      </option>

      <option value="Customer app">Customer app</option>
      <option value="Restaurant app">Restaurant app</option>
      <option value="Delivery Partner app">Delivery Partner app</option>
    </select>

    {/* Dropdown Arrow */}
    <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
      ▼
    </span>
  </div>
</div>



      {/* ===== PLACEMENT SECTION ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Placement Section
        </label>

        <div className="mt-2 space-y-2 text-xs text-gray-700">
          {[
            "Home – Top Carousel",
            "Restaurant Listing",
            "Cart Screen",
            "Order Confirmation",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-red-500"
                onChange={() =>
                  handleCheckbox("placement", item)
                }
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {/* ===== CLICK ACTION ===== */}
      <div className="mb-4">
        <label className="text-xs text-red-500 font-medium">
          Click Action (On Tap Action *)
        </label>

        <div className="mt-2 space-y-2 text-xs text-gray-700">
          {[
            "Open Offer",
            "Open Coupon",
            "Open Restaurant",
            "Open Category",
            "Open External Link",
            "No Action",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                name="action"
                className="accent-red-500"
                onChange={() =>
                  setForm({ ...form, clickAction: item })
                }
              />
              {item}
            </label>
          ))}
        </div>
      </div>

     
<div className="mb-4">
  <label className="text-xs text-red-500 font-medium">
    Schedule
  </label>

 <div className="flex flex-col gap-2 mt-2">
  {/* ===== Start Date & Time ===== */}
  <div>
   

    <div className="relative mt-1">
      <input
        type="datetime-local"
        value={form.startDate}
        onChange={(e) =>
          setForm({ ...form, startDate: e.target.value })
        }
        className={`w-full border border-gray-400 rounded-md px-3 py-2 text-xs
          
          ${form.startDate ? "text-gray-800" : "text-transparent"}`}
      />

      {!form.startDate && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
          Start Date & Time *
        </span>
      )}
    </div>
  </div>

  {/* ===== End Date & Time ===== */}
  <div>
   

    <div className="relative mt-1">
      <input
        type="datetime-local"
        value={form.endDate}
        onChange={(e) =>
          setForm({ ...form, endDate: e.target.value })
        }
        disabled={!form.autoExpire}
        className={`w-full border border-gray-400 rounded-md px-3 py-2 text-xs
          
          ${form.endDate ? "text-gray-800" : "text-transparent"}`}
      />

      {!form.endDate && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
          End Date & Time *
        </span>
      )}
    </div>
  </div>
</div>


  {/* ===== AUTO-EXPIRE TOGGLE ===== */}
  <div className="flex items-center justify-between mt-3">
    <span className="text-xs text-gray-700">
      Auto-expire after end date
    </span>

    <label className="relative inline-flex items-center cursor-pointer">
      {/* Logic */}
      <input
        type="checkbox"
        checked={form.autoExpire}
        onChange={(e) =>
          setForm({ ...form, autoExpire: e.target.checked })
        }
        className="sr-only"
      />

      {/* Track */}
      <div
        className={`w-9 h-5 rounded-full transition-colors duration-200
          ${form.autoExpire ? "bg-red-500" : "bg-gray-300"}`}
      />

      {/* Thumb */}
      <div
        className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow
          transition-transform duration-200
          ${form.autoExpire ? "translate-x-4" : ""}`}
      />
    </label>
  </div>
</div>


      {/* ===== SUBMIT ===== */}
      <button className="w-full bg-red-500 text-white text-xs py-2 rounded-md hover:bg-red-600">
        Publish Now
      </button>
    </div>
  );
};

// Campaign Form (Similar logic to Banner Form)
const CampaignDetailsForm = ({ initialData, onSave, onCancel }) => {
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

  // Edit panrapo data automatic-ah refill aaga indha useEffect mukkiyam
  useEffect(() => {
    if (initialData) {
      setCampaign({
        title: initialData.title || "",
        description: initialData.description || "",
        startDate: initialData.startDate || "",
        endDate: initialData.endDate || "",
        autoExpire: initialData.autoExpire ?? true,
      });
      setBanners(initialData.banners || []);
      setCoupons(initialData.coupons || []);
      setOffers(initialData.offers || []);
    }
  }, [initialData]);

  const handleUpload = (e, type) => {
    const files = Array.from(e.target.files);
    // Real-time preview-kaaga temporary URL create panrom
    const filePreviews = files.map(file => URL.createObjectURL(file));

    if (type === "banner") setBanners((prev) => [...prev, ...filePreviews]);
    if (type === "coupon") setCoupons((prev) => [...prev, ...filePreviews]);
    if (type === "offer") setOffers((prev) => [...prev, ...filePreviews]);
  };

  const handleSubmit = () => {
    if (!campaign.title) return alert("Campaign Title is required!");

    // Parent component-oda save function-ai koopiduroom
    onSave({
      ...campaign,
      type: "campaign",
      banners,
      coupons,
      offers,
      // Card-la display panna duration string
      duration: campaign.startDate ? `${campaign.startDate.split('T')[0]} - ${campaign.endDate?.split('T')[0] || 'No End'}` : "TBD",
      section: "Campaign Bundle",
      category: "Festival Sale"
    });
  };

  return (
    <div className="space-y-4">
      {/* ===== CAMPAIGN TITLE ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">Campaign Title *</label>
        <input
          type="text"
          value={campaign.title}
          onChange={(e) => setCampaign({ ...campaign, title: e.target.value })}
          className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-red-500"
        />
      </div>

      {/* ===== DESCRIPTION ===== */}
      <div>
        <label className="text-xs text-red-500 font-medium">Description</label>
        <input
          type="text"
          value={campaign.description}
          onChange={(e) => setCampaign({ ...campaign, description: e.target.value })}
          className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-red-500"
        />
      </div>

      {/* ===== CAMPAIGN DURATION ===== */}
      <div className="space-y-3">
        <label className="text-xs text-red-500 font-medium">Campaign Duration</label>
        <div className="relative">
          <input
            type="datetime-local"
            value={campaign.startDate}
            onChange={(e) => setCampaign({ ...campaign, startDate: e.target.value })}
            className={`w-full h-[42px] border border-gray-400 rounded-md px-3 text-xs ${campaign.startDate ? "text-gray-800" : "text-transparent"}`}
          />
          {!campaign.startDate && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">Start Date & Time *</span>}
        </div>

        <div className="relative">
          <input
            type="datetime-local"
            value={campaign.endDate}
            onChange={(e) => setCampaign({ ...campaign, endDate: e.target.value })}
            disabled={!campaign.autoExpire}
            className={`w-full h-[42px] border border-gray-400 rounded-md px-3 text-xs ${campaign.endDate ? "text-gray-800" : "text-transparent"}`}
          />
          {!campaign.endDate && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">End Date & Time *</span>}
        </div>
      </div>

      {/* ===== AUTO EXPIRE ===== */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-700">Auto-expire after end date</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" checked={campaign.autoExpire} onChange={(e) => setCampaign({ ...campaign, autoExpire: e.target.checked })} className="sr-only" />
          <div className={`w-9 h-5 rounded-full transition-colors ${campaign.autoExpire ? "bg-red-500" : "bg-gray-300"}`} />
          <div className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${campaign.autoExpire ? "translate-x-4" : ""}`} />
        </label>
      </div>

      {/* ===== ADD CAMPAIGN ASSETS ===== */}
      <div className="space-y-2">
        <label className="text-xs text-red-500 font-medium">Add Campaign Assets</label>
        <div className="grid grid-cols-1 gap-2">
           <AssetButton label="+ Add Banner" type="banner" onChange={handleUpload} />
           <AssetButton label="+ Add Coupon" type="coupon" onChange={handleUpload} />
           <AssetButton label="+ Add Offer" type="offer" onChange={handleUpload} />
        </div>
      </div>

      {/* ===== LINKED ITEMS PREVIEW ===== */}
      <div className="p-3 bg-gray-50 rounded-md border border-gray-100">
        <label className="text-[10px] text-red-500 font-bold block mb-2 uppercase">Linked Items Preview</label>
        <div className="flex gap-2 text-[10px] flex-wrap">
          <Badge icon="🖼" label="Banner" count={banners.length} />
          <Badge icon="🎟" label="Coupon" count={coupons.length} />
          <Badge icon="🔥" label="Offer" count={offers.length} />
        </div>
      </div>

      {/* ===== SUBMIT ===== */}
      <button onClick={handleSubmit} className="w-full bg-red-500 text-white text-xs py-3 rounded-md hover:bg-red-600 font-bold shadow-lg transition-transform active:scale-95">
        {initialData ? "Update Campaign" : "Publish Now"}
      </button>
    </div>
  );
};

// Internal Helper Components for Clean Design
const AssetButton = ({ label, type, onChange }) => (
  <label className="w-full bg-red-100/50 border border-red-200 text-red-600 text-xs py-2 rounded-md text-center cursor-pointer hover:bg-red-500 hover:text-white transition-all">
    <input type="file" multiple className="hidden" onChange={(e) => onChange(e, type)} />
    {label}
  </label>
);

const Badge = ({ icon, label, count }) => (
  <span className="px-2 py-1 bg-white border border-gray-200 rounded shadow-sm">
    {icon} {count} {label}
  </span>
);

export default OffersAndBanners;