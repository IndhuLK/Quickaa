import React from "react";
import { ExternalLink, Trash2, MoreVertical, Package, AlertTriangle } from "lucide-react";

import { useCollection } from "../../hooks/useCollection";
import { db } from "../../config/firebase";
import { doc, deleteDoc } from "firebase/firestore";

const Notifications = () => {
  const { documents: notifications } = useCollection('notifications'); // Assuming 'notifications' collection

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'notifications', id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Notifications</h2>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-gray-200 px-6 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all shadow-sm">
            Clear All
          </button>
          <div className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center cursor-pointer shadow-sm">
            <MoreVertical size={18} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4 max-w-6xl">
        {notifications && notifications.length > 0 ? notifications.map((item) => (
          <div
            key={item.id}
            className="bg-rose-50/50 border border-rose-100/50 p-6 rounded-[2rem] flex justify-between items-center hover:bg-rose-50 transition-all group"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                {item.type === 'issue' ? <AlertTriangle className="text-amber-500" /> : <Package className="text-orange-700" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-500 font-medium">{item.message || item.desc}</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-4">
              <div className="flex gap-2">
                <button className="p-2 bg-white rounded-xl border border-rose-100 text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                  <ExternalLink size={16} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-white rounded-xl border border-rose-100 text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                {item.createdAt ? new Date(item.createdAt.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
              </span>
            </div>
          </div>
        )) : (
          <div className="text-center text-gray-400 py-10">No new notifications</div>
        )}
      </div>
    </div>
  );
};

export default Notifications;