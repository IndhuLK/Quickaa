import React, { useState } from "react";
import { Plus, Calendar, Filter, Mail, Phone, Search, X, Upload, ChevronDown } from "lucide-react";

import { useCollection } from "../../hooks/useCollection";
import { db, storage } from "../../config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const AdminManagement = () => {
  // --- Modal & Filter States ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedAdminForView, setSelectedAdminForView] = useState(null);

  const handleViewProfile = (admin) => {
    setSelectedAdminForView(admin);
  };

  // --- Form States ---
  const [selectedRole, setSelectedRole] = useState("Operations Admin");
  const [customPermissions, setCustomPermissions] = useState([
    { id: 1, label: "Customer Profiles ( Read )", enabled: true },
    { id: 2, label: "Order History ( Read )", enabled: true },
    { id: 3, label: "Issue Tickets", enabled: true },
    { id: 4, label: "Restaurant Settings", enabled: false },
  ]);

  const { documents: fetchedAdmins } = useCollection('admins');

  // Map fetched data
  const admins = fetchedAdmins ? fetchedAdmins.map(a => ({
    ...a,
    id: a.id,
    name: a.name || "Unknown",
    role: a.role || "Admin",
    email: a.email || "N/A",
    phone: a.phone || "N/A",
    joined: a.joinedAt ? `Joined ${new Date(a.joinedAt.toDate()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}` : "Joined Recent",
    image: a.image || "https://randomuser.me/api/portraits/lego/1.jpg",
    access: a.access || [],
    color: a.color || "bg-blue-600"
  })) : [];

  const roles = ["Operations Admin", "Finance Admin", "Support Admin", "Marketing Admin", "Custom Role"];

  const togglePermission = (id) => {
    setCustomPermissions(prev =>
      prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p)
    );
  };

  const handleApplyFilter = () => {
    setIsFilterOpen(false);
    setIsDateOpen(false);
  };

  // --- Handle Create Admin ---
  const handleCreateAdmin = async (e) => {
    e.preventDefault();

    // Extract values from the form
    const formData = new FormData(e.target);
    const imageFile = formData.get("image");

    let imageUrl = "https://randomuser.me/api/portraits/lego/1.jpg"; // Default

    try {
      if (imageFile && imageFile.name) {
        const storageRef = ref(storage, `admins/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const newAdmin = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        role: selectedRole,
        createdAt: serverTimestamp(),
        joinedAt: serverTimestamp(),
        image: imageUrl,
        access: customPermissions.filter(p => p.enabled).map(p => p.label),
        color: "bg-purple-600"
      };

      await addDoc(collection(db, 'admins'), newAdmin);
    } catch (e) {
      console.error("Error creating admin:", e);
      alert("Failed to create admin");
    }

    // Reset and Close
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 md:p-8 bg-white min-h-screen pt-28">
      {/* Top Actions Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="flex items-center gap-4 relative">
          <div className="relative">
            <button
              onClick={() => { setIsDateOpen(!isDateOpen); setIsFilterOpen(false); }}
              className="flex items-center gap-2 bg-[#fac9c9]/30 text-[#e22e32] px-4 py-2 rounded-lg font-bold text-sm"
            >
              <Calendar size={16} /> {fromDate && toDate ? `${fromDate} - ${toDate}` : "Select Date"} <span className="text-xs">▼</span>
            </button>
            {isDateOpen && (
              <div className="absolute top-12 left-0 z-50 bg-white border border-gray-200 shadow-xl rounded-xl p-4 w-72">
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase">From Date</label>
                    <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="w-full bg-gray-50 p-2 rounded border text-sm outline-none focus:border-[#e22e32]" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase">To Date</label>
                    <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-full bg-gray-50 p-2 rounded border text-sm outline-none focus:border-[#e22e32]" />
                  </div>
                  <button onClick={handleApplyFilter} className="w-full bg-[#e22e32] text-white py-2 rounded-lg font-bold text-xs">Apply Range</button>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => { setIsFilterOpen(!isFilterOpen); setIsDateOpen(false); }}
              className="flex items-center gap-2 bg-[#fac9c9]/30 text-[#e22e32] px-4 py-2 rounded-lg font-bold text-sm"
            >
              <Filter size={16} /> Filter
            </button>
            {isFilterOpen && (
              <div className="absolute top-12 left-0 z-50 bg-white border border-gray-200 shadow-xl rounded-xl p-4 w-64">
                <div className="relative mb-3 text-black">
                  <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search Admin Name..."
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 rounded-lg text-sm border outline-none focus:border-[#e22e32]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button onClick={handleApplyFilter} className="w-full bg-[#e22e32] text-white py-2 
                rounded-lg font-bold text-xs">Search Now</button>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#e22e32] text-white px-6 py-2.5 rounded-xl font-bold text-lg shadow-md hover:bg-black transition-all"
        >
          <Plus size={20} className="border-2 border-white rounded-md" /> Add Admin
        </button>
      </div>

      {/* Admin Grid - Rendering from State 'admins' */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {admins.map((admin, index) => (
          <div key={index} className="border border-pink-200 rounded-[2rem] p-6 bg-white shadow-sm">
            <div className="flex flex-col sm:flex-row gap-6 text-black">
              <div className="flex flex-col items-center min-w-[140px]">
                <h3 className="text-xl font-black mb-4">{admin.name}</h3>
                <img src={admin.image} alt="" className="w-24 h-24 rounded-full border-4 border-gray-100 shadow-md mb-4" />
                <div className={`${admin.color} text-white text-xs font-bold px-4 py-2 rounded-md w-full text-center mb-2`}>{admin.role}</div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-pink-600">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span> {admin.joined}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-end mb-4">
                  <button
                    onClick={() => handleViewProfile(admin)} // Intha line add pannunga
                    className="bg-[#e22e32] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg"
                  >
                    View Profile
                  </button>
                </div>
                <div className="space-y-1 mb-4">
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-semibold"><Mail size={14} className="text-[#e22e32]" /> {admin.email}</div>
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-semibold"><Phone size={14} className="text-[#e22e32]" /> {admin.phone}</div>
                </div>
                <div>
                  <h4 className="text-xs font-black mb-2 uppercase">Access</h4>
                  <div className="space-y-1.5">
                    {admin.access.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="mt-0.5 border border-green-500 rounded-sm p-0.5">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="text-[11px] font-bold text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- ADD ADMIN MODAL FORM --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-200">

            <div className="flex justify-between items-center px-8 py-6 border-b border-gray-100">
              <h2 className="text-xl font-black text-gray-800 w-full text-center">Admin Detail Form</h2>
              <button onClick={() => setIsModalOpen(false)} className="absolute right-6 top-6 text-gray-400 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 max-h-[80vh] overflow-y-auto no-scrollbar text-black">
              <form className="space-y-5" onSubmit={handleCreateAdmin}>

                {[{ label: "Full Name", placeholder: "Enter full name", name: "name" },
                { label: "Email Address", placeholder: "Enter email", type: "email", name: "email" },
                { label: "Mobile Number", placeholder: "Enter mobile number", type: "tel", name: "phone" }
                ].map((field, idx) => (
                  <div key={idx}>
                    <label className="block text-[13px] font-bold text-[#e22e32] mb-1.5">{field.label} *</label>
                    <input required name={field.name} type={field.type || "text"} className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#e22e32] transition-colors" placeholder={field.placeholder} />
                  </div>
                ))}

                <div className="relative py-2">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-[13px] font-bold text-[#e22e32]">Permissions * <span className="text-gray-400 font-medium text-[10px] lowercase">(Auto Updated)</span></label>
                    <span className="bg-[#fac9c9] text-[#e22e32] text-[10px] font-bold px-3 py-1 rounded-md">Custom</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 pl-1">
                    {customPermissions.map((perm) => (
                      <div
                        key={perm.id}
                        onClick={() => togglePermission(perm.id)}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <div className={`border ${perm.enabled ? 'border-green-500 bg-green-50' : 'border-gray-300'} rounded-sm p-0.5 transition-all`}>
                          <svg className={`${perm.enabled ? 'opacity-100' : 'opacity-0'}`} width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="4">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className={`text-[11px] font-bold transition-colors ${perm.enabled ? 'text-gray-600' : 'text-gray-300 group-hover:text-gray-400'}`}>
                          {perm.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#e22e32] mb-1.5">Profile Photo *</label>
                  <label className="w-full bg-[#e22e32] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-100 cursor-pointer hover:bg-black transition-all">
                    <Upload size={18} /> Upload Photo
                    <input type="file" name="image" className="hidden" accept="image/*" />
                  </label>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#e22e32] mb-1.5">Role Selection *</label>
                  <div className="relative">
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#e22e32] bg-white font-semibold text-gray-700"
                    >
                      {roles.map(role => <option key={role} value={role}>{role}</option>)}
                    </select>
                    <ChevronDown size={18} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  {[{ id: "invite", label: "Send Login Invite Email" },
                  { id: "activate", label: "Activate Account Immediately" }
                  ].map(toggle => (
                    <div key={toggle.id} className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-700">{toggle.label}</span>
                      <input type="checkbox" className="sr-only peer" id={toggle.id} defaultChecked />
                      <label htmlFor={toggle.id} className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e22e32] cursor-pointer"></label>
                    </div>
                  ))}
                </div>

                <button type="submit" className="w-full bg-[#e22e32] text-white py-4 rounded-xl font-black text-lg mt-4 shadow-xl shadow-red-100 active:scale-95 transition-transform">
                  Create Admin
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* --- ADMIN DETAILS VIEW PANEL --- */}
      {selectedAdminForView && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden relative animate-in slide-in-from-bottom-5 duration-300">

            {/* Header */}
            <div className="p-8 pb-4 flex justify-between items-start">
              <h2 className="text-2xl font-black text-gray-800">Admin Details</h2>
              <button onClick={() => setSelectedAdminForView(null)} className="text-gray-400 hover:text-black p-2 bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 pt-0 space-y-8 overflow-y-auto max-h-[85vh] no-scrollbar">

              {/* Profile Card Section */}
              <div className="bg-[#fff1f1] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                <div className="relative">
                  <img src={selectedAdminForView.image} alt="" className="w-32 h-32 rounded-full border-4 border-white shadow-xl" />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-[#fff1f1]"></div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-[#e22e32] text-xl font-black mb-1">
                    {selectedAdminForView.role} <span className="text-blue-600 font-bold ml-2">(C-1231)</span>
                  </h3>
                  <p className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-gray-600">
                    Status: <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span> Active</span>
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 text-sm text-black">
                  <p className="font-bold">Admin Name: <span className="text-[#e22e32] font-black">{selectedAdminForView.name}</span></p>
                  <p className="font-bold">Contact Number: <span className="text-gray-600">+{selectedAdminForView.phone}</span></p>
                  <p className="font-bold">Email: <span className="text-gray-600">{selectedAdminForView.email}</span></p>
                  <p className="font-bold">Joined On: <span className="text-gray-600">{selectedAdminForView.joined.replace('Joined ', '')}</span></p>
                  <p className="font-bold">Last Login: <span className="text-gray-600">Today, 3:42 PM</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Admin Access Box */}
                <div className="border border-gray-200 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-blue-600 p-1 rounded-md text-white"><Plus size={14} className="rotate-45" /></div>
                    <h4 className="font-black text-gray-800">Admin Access</h4>
                  </div>
                  <div className="space-y-3">
                    {selectedAdminForView.access.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="border border-green-500 rounded-sm p-0.5">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="text-sm font-bold text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activity Log Box */}
                <div className="border border-gray-200 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 p-1 rounded-full text-white"><Plus size={14} /></div>
                      <h4 className="font-black text-gray-800">Activity Log</h4>
                    </div>
                    <button className="text-[#e22e32] bg-[#fac9c9]/30 text-[10px] font-black px-4 py-2 rounded-lg">View Admin History</button>
                  </div>

                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="text-gray-400 border-b border-gray-100">
                        <th className="text-left pb-2 font-bold uppercase">Action</th>
                        <th className="text-left pb-2 font-bold uppercase">Module</th>
                        <th className="text-left pb-2 font-bold uppercase">Date & Time</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      {[
                        { a: "Approved Refund", m: "Finance", d: "Jan 19 4:22" },
                        { a: "Created Banner", m: "Marketing", d: "Jan 19 4:22" },
                        { a: "Updated Restaurant", m: "Finance", d: "Jan 19 4:22" },
                        { a: "Updated Restaurant", m: "Operation", d: "Jan 19 4:22" }
                      ].map((log, i) => (
                        <tr key={i} className="border-b border-gray-50 last:border-0">
                          <td className="py-3 font-bold">{log.a}</td>
                          <td className="py-3 font-semibold text-gray-500">{log.m}</td>
                          <td className="py-3 font-semibold text-gray-500">{log.d}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-100">
                <div className="text-[10px] text-gray-400 font-bold space-y-0.5">
                  <p>Last Login Device: Chrome - Windows</p>
                  <p>Last IP: 192.168.1.24</p>
                  <p>Two-Factor Auth: Enabled</p>
                </div>
                <div className="flex gap-4">
                  <button className="bg-red-500 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-red-600 transition-colors">Deactivate</button>
                  <button className="bg-[#e22e32] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-black transition-colors">Edit Admin</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;