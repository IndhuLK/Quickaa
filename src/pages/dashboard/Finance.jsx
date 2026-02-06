import React, { useState, useMemo } from "react";
import { Download, Filter, Calendar, Info, Search } from "lucide-react";

const Finance = () => {
  const [activeTab, setActiveTab] = useState("Restaurant Settlements");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const tabs = [
    "Restaurant Settlements", "Delivery Partner Payouts", "Refunds",
    "Commission Earnings", "Taxes / TDS", "Transactions (Ledger)",
  ];

  const tabConfigs = {
    "Restaurant Settlements": {
      title: "Total Net Payable",
      amount: "₹12,45,320",
      headers: ["Restaurant ID", "Name", "order", "Gross Amount", "Commision", "Net Payable", "Status", "Admin Actions"],
      keys: ["id", "name", "orders", "col1", "col2", "net", "status"],
      data: [
        { id: "R-1023", name: "Spice Villa", orders: 112, col1: "₹1,20,000", col2: "₹21,600", net: "₹98,400", status: "Pending", date: "2026-02-05" },
        { id: "R-1023", name: "Spice Villa", orders: 45, col1: "₹92,000", col2: "₹18,400", net: "₹73,600", status: "Paid", date: "2026-02-05" },
      ]
    },
    "Delivery Partner Payouts": {
      title: "Total Pending Partner Payouts",
      amount: "₹3,12,320",
      headers: ["Partner ID", "Partner Name", "orders", "COD Collected", "Incentives", "Net Payable", "Status", "Admin Actions"],
      keys: ["id", "name", "orders", "col1", "col2", "net", "status"],
      data: [
        { id: "DP-2045", name: "Shakthi", orders: 112, col1: "₹24,500", col2: "₹2,100", net: "₹98,400", status: "Pending", date: "2026-02-05" },
        { id: "DP-1987", name: "Jai", orders: 45, col1: "₹13,200", col2: "₹1,450", net: "₹73,600", status: "Paid", date: "2026-02-05" },
      ]
    },
    "Refunds": {
      title: "Total Refunds Issued",
      amount: "₹1,23,920",
      headers: ["Refund ID", "Order ID", "Customer", "Amount", "Refund Mode", "Reason", "Status", "Admin Actions"],
      keys: ["id", "orderId", "customer", "amount", "mode", "reason", "status"],
      data: [
        { id: "RF-54821", orderId: "ORD-88921", customer: "Rahul S", amount: "₹500", mode: "UPI", reason: "Order Cancelled", status: "Pending", date: "2026-02-05" },
        { id: "RF-54836", orderId: "ORD-88921", customer: "Suresh H", amount: "₹740", mode: "Wallet", reason: "Item Missing", status: "Completed", date: "2026-02-05" },
      ]
    },
    "Commission Earnings": {
      title: "Total Commission Earned",
      amount: "₹4,85,720",
      headers: ["Source Type", "Entity", "Order / Ref ID", "Gross Order Value", "Commission %", "Commission Amount", "Commission Date", "Admin Actions"],
      keys: ["source", "entity", "refId", "gross", "perc", "amount", "date"],
      data: [
        { source: "Order Commission", entity: "Pizza Hut", refId: "ORD-88921", gross: "₹2,540", perc: "18%", amount: "₹457", date: "2026-02-05" },
        { source: "Promotion Fee", entity: "Burger King", refId: "PROM-1023", gross: "—", perc: "Fixed", amount: "₹2,500", date: "2026-02-05" },
      ]
    },
    "Taxes / TDS": {
      title: "Total Tax Deducted",
      amount: "₹1,08,450",
      headers: ["Tax Type", "Entity", "Ref ID", "Base Amount", "Tax %", "Tax Amount", "Deduction Date", "Admin Actions"],
      keys: ["type", "entity", "refId", "base", "perc", "amount", "date"],
      data: [
        { type: "Order Commission", entity: "Pizza Hut", refId: "ORD-88921", base: "₹2,540", perc: "18%", amount: "₹457", date: "2026-02-05" },
        { type: "Promotion Fee", entity: "Burger King", refId: "PROM-1023", base: "—", perc: "Fixed", amount: "₹2,500", date: "2026-02-05" },
      ]
    },
    "Transactions (Ledger)": {
      title: "Total Value Moved",
      amount: "₹18,45,92,300",
      headers: ["Txn ID", "Transaction Type", "Transaction Date", "Entity Type", "Entity Name / Id", "Amount", "Mode", "Status", "Admin Actions"],
      keys: ["id", "type", "date", "entityType", "entityName", "amount", "mode", "status"],
      data: [
        { id: "TXN-88921", type: "Order Payment", date: "2026-02-05", entityType: "Customer", entityName: "Rahul S (C-20314)", amount: "₹540", mode: "UPI", status: "Success" },
        { id: "TXN-88921", type: "Payout", date: "2026-02-05", entityType: "Restaurant", entityName: "Pizza Hub", amount: "₹98,400", mode: "Wallet", status: "Pending" },
      ]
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
            className={`text-sm font-bold pb-3 px-1 border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab ? "border-[#e22e32] text-[#e22e32]" : "border-transparent text-gray-400 hover:text-black"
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