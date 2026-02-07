import React, { useState, useMemo } from "react";
import { Download, Filter, Calendar, Info, Search } from "lucide-react";

import { useCollection } from "../../hooks/useCollection";

const Finance = () => {
  const [activeTab, setActiveTab] = useState("Restaurant Settlements");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { documents: orders } = useCollection('orders');
  const { documents: restaurants } = useCollection('restaurants');
  const { documents: partners } = useCollection('delivery_partners');
  const { documents: transactions } = useCollection('transactions');

  // Derive Data
  const settlementData = restaurants ? restaurants.map(r => ({
    id: r.id.substring(0, 8).toUpperCase(),
    name: r.restaurantName || r.name,
    orders: r.totalOrders || 0,
    col1: `₹${r.totalRevenue || 0}`, // Gross
    col2: `₹${r.totalCommission || 0}`, // Commission
    net: `₹${r.netPayable || 0}`,
    status: r.settlementStatus || "Pending",
    date: r.lastSettlementDate ? new Date(r.lastSettlementDate.toDate()).toISOString().split('T')[0] : selectedDate // fallback date for filter
  })) : [];

  const payoutData = partners ? partners.map(p => ({
    id: p.id.substring(0, 8).toUpperCase(),
    name: p.name,
    orders: p.totalOrders || 0,
    col1: `₹${p.codCollected || 0}`,
    col2: `₹${p.incentives || 0}`,
    net: `₹${p.netPayable || 0}`,
    status: p.payoutStatus || "Pending",
    date: p.lastPayoutDate ? new Date(p.lastPayoutDate.toDate()).toISOString().split('T')[0] : selectedDate
  })) : [];

  const refundData = orders ? orders.filter(o => o.status === 'Cancelled' || o.status === 'Refunded').map(o => ({
    id: o.id.substring(0, 8).toUpperCase(),
    orderId: o.id.substring(0, 8).toUpperCase(),
    customer: o.customerName || "Unknown",
    amount: `₹${o.totalAmount || 0}`,
    mode: o.paymentMethod || "UPI",
    reason: o.cancellationReason || "Order Cancelled",
    status: o.refundStatus || (o.status === 'Refunded' ? "Completed" : "Pending"),
    date: o.createdAt ? new Date(o.createdAt.toDate()).toISOString().split('T')[0] : selectedDate
  })) : [];

  const commissionData = orders ? orders.map(o => ({
    source: "Order Commission",
    entity: o.restaurantName || "Restaurant",
    refId: o.id.substring(0, 8).toUpperCase(),
    gross: `₹${o.totalAmount || 0}`,
    perc: "18%", // Hardcoded assumption
    amount: `₹${((o.totalAmount || 0) * 0.18).toFixed(2)}`,
    date: o.createdAt ? new Date(o.createdAt.toDate()).toISOString().split('T')[0] : selectedDate
  })) : [];

  const taxData = orders ? orders.map(o => ({
    type: "Order GST",
    entity: o.restaurantName || "Restaurant",
    refId: o.id.substring(0, 8).toUpperCase(),
    base: `₹${o.totalAmount || 0}`,
    perc: "5%",
    amount: `₹${((o.totalAmount || 0) * 0.05).toFixed(2)}`,
    date: o.createdAt ? new Date(o.createdAt.toDate()).toISOString().split('T')[0] : selectedDate
  })) : [];

  const transactionData = transactions ? transactions.map(t => ({
    id: t.id.substring(0, 8).toUpperCase(),
    type: t.type || "Transaction",
    date: t.date ? new Date(t.date.toDate()).toISOString().split('T')[0] : selectedDate,
    entityType: t.entityType || "User",
    entityName: t.entityName || "Unknown",
    amount: `₹${t.amount || 0}`,
    mode: t.mode || "Online",
    status: t.status || "Success"
  })) : [];


  const tabs = [
    "Restaurant Settlements", "Delivery Partner Payouts", "Refunds",
    "Commission Earnings", "Taxes / TDS", "Transactions (Ledger)",
  ];

  const tabConfigs = {
    "Restaurant Settlements": {
      title: "Total Net Payable",
      amount: `₹${settlementData.reduce((acc, curr) => acc + parseFloat(curr.net.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Restaurant ID", "Name", "Orders", "Gross Amount", "Commission", "Net Payable", "Status", "Admin Actions"],
      keys: ["id", "name", "orders", "col1", "col2", "net", "status"],
      data: settlementData
    },
    "Delivery Partner Payouts": {
      title: "Total Pending Partner Payouts",
      amount: `₹${payoutData.reduce((acc, curr) => acc + parseFloat(curr.net.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Partner ID", "Partner Name", "Orders", "COD Collected", "Incentives", "Net Payable", "Status", "Admin Actions"],
      keys: ["id", "name", "orders", "col1", "col2", "net", "status"],
      data: payoutData
    },
    "Refunds": {
      title: "Total Refunds Issued",
      amount: `₹${refundData.reduce((acc, curr) => acc + parseFloat(curr.amount.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Refund ID", "Order ID", "Customer", "Amount", "Refund Mode", "Reason", "Status", "Admin Actions"],
      keys: ["id", "orderId", "customer", "amount", "mode", "reason", "status"],
      data: refundData
    },
    "Commission Earnings": {
      title: "Total Commission Earned",
      amount: `₹${commissionData.reduce((acc, curr) => acc + parseFloat(curr.amount.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Source Type", "Entity", "Order / Ref ID", "Gross Order Value", "Commission %", "Commission Amount", "Commission Date", "Admin Actions"],
      keys: ["source", "entity", "refId", "gross", "perc", "amount", "date"],
      data: commissionData
    },
    "Taxes / TDS": {
      title: "Total Tax Deducted",
      amount: `₹${taxData.reduce((acc, curr) => acc + parseFloat(curr.amount.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Tax Type", "Entity", "Ref ID", "Base Amount", "Tax %", "Tax Amount", "Deduction Date", "Admin Actions"],
      keys: ["type", "entity", "refId", "base", "perc", "amount", "date"],
      data: taxData
    },
    "Transactions (Ledger)": {
      title: "Total Value Moved",
      amount: `₹${transactionData.reduce((acc, curr) => acc + parseFloat(curr.amount.replace('₹', '').replace(/,/g, '') || 0), 0).toLocaleString()}`,
      headers: ["Txn ID", "Transaction Type", "Transaction Date", "Entity Type", "Entity Name / Id", "Amount", "Mode", "Status", "Admin Actions"],
      keys: ["id", "type", "date", "entityType", "entityName", "amount", "mode", "status"],
      data: transactionData
    }
  };


  const currentConfig = tabConfigs[activeTab] || tabConfigs["Restaurant Settlements"];

  const filteredData = useMemo(() => {
    return currentConfig.data.filter(item => {
      // Searches across all string values in the row to prevent "undefined" crashes
      const searchableString = Object.values(item).join(" ").toLowerCase();
      const matchesSearch = searchableString.includes(searchQuery.toLowerCase());
      const matchesDate = item.date === selectedDate;
      return matchesSearch && matchesDate;
    });
  }, [activeTab, searchQuery, selectedDate]);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Paid":
      case "Success":
      case "Completed":
      case "Settled": return { dot: "bg-emerald-500", text: "text-emerald-600" };
      case "Pending": return { dot: "bg-orange-400", text: "text-orange-500" };
      case "Onhold":
      case "Failed": return { dot: "bg-red-600", text: "text-red-600" };
      default: return { dot: "bg-gray-400", text: "text-gray-400" };
    }
  };

  return (
    <div className="p-4 md:p-8 bg-white min-h-screen pt-28">
      {/* Action Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
        <div className="border-2 border-emerald-400 rounded-xl p-4 bg-white min-w-full md:min-w-[300px] shadow-sm relative">
          <p className="text-sm font-bold text-gray-700 mb-1">{currentConfig.title}</p>
          <p className="text-2xl font-black text-[#e22e32]">{currentConfig.amount}</p>
          <Info size={14} className="absolute top-3 right-3 text-gray-400" />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 md:flex-none">
            <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-[#fac9c9]/30 text-[#e22e32] px-4 py-2 rounded-lg font-bold text-sm outline-none border border-transparent focus:border-[#e22e32] cursor-pointer appearance-none" />
            <Calendar size={16} className="absolute right-3 top-2.5 text-[#e22e32] pointer-events-none" />
          </div>

          <div className="relative flex-1 md:flex-none">
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="w-full flex items-center justify-center gap-2 bg-[#fac9c9]/30 text-[#e22e32] px-4 py-2 rounded-lg font-bold text-sm">
              <Filter size={18} /> Filter
            </button>
            {isFilterOpen && (
              <div className="absolute top-12 right-0 z-50 bg-white border border-gray-200 shadow-xl rounded-xl p-4 w-64">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                  <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm border focus:border-[#e22e32] outline-none text-black"
                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
              </div>
            )}
          </div>

          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#e22e32] text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-black transition-all">
            <Download size={18} /> Download
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 mb-8 border-b border-gray-100 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => { setActiveTab(tab); setSearchQuery(""); }}
            className={`text-sm font-bold pb-3 px-1 border-b-2 transition-all whitespace-nowrap ${activeTab === tab ? "border-[#e22e32] text-[#e22e32]" : "border-transparent text-gray-400 hover:text-black"
              }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
        <table className="w-full text-left border-collapse ">
          <thead className="bg-gray-50/50 text-black font-bold text-sm">
            <tr>
              {currentConfig.headers.map((header, idx) => (
                <th key={idx} className="px-6 py-5 border-b border-gray-200">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => {
                const styles = getStatusStyles(item.status);
                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50/80 transition-colors">
                    {currentConfig.keys.map((key, kIdx) => (
                      <td key={kIdx} className="px-6 py-5">
                        {key === "id" || key === "source" || key === "type" ? (
                          <span className="text-[#e22e32] font-semibold">{item[key]}</span>
                        ) : key === "status" ? (
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-700">{item[key]}</span>
                            <span className={`w-3 h-3 rounded-full ${styles.dot}`}></span>
                          </div>
                        ) : (
                          <span className={key === "net" || key === "amount" ? "font-black text-black" : "text-gray-700 font-medium"}>
                            {item[key]}
                          </span>
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-5">
                      <button className="text-gray-700 hover:text-[#e22e32] hover:underline font-bold">view</button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={10} className="px-6 py-20 text-center text-gray-400 font-medium">No records found for this date.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;