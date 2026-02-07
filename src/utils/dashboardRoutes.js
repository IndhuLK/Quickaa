import {
  LayoutDashboard,
  Activity,
  NotepadText,
  Motorbike,
  Store,
  UsersRound,
  Wallet,
  Tag,
  UserStar,
  Settings, Bell
} from "lucide-react";

export const dashboardRoutes = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, color: "#3946f3" }, // Index path
  { label: "Live Orders", path: "/admin/live-orders", icon: Activity, color: "#db7500" },
  { label: "Orders", path: "/admin/orders", icon: NotepadText, color: "#881205" },
  { label: "Delivery Partners", path: "/admin/delivery-partners", icon: Motorbike, color: "#f00a0a" },
  { label: "Restaurant Management", path: "/admin/restaurants", icon: Store, color: "#fdb435" },
  { label: "Customers", path: "/admin/customers", icon: UsersRound, color: "#7e33f0" },
  { label: "Finance", path: "/admin/finance", icon: Wallet, color: "#3bf76a" },
  { label: "Offers & Banners", path: "/admin/offers", icon: Tag, color: "#de1b39" },
  { label: "Admin Management", path: "/admin/admin-management", icon: UserStar, color: "#e60063" },
  { label: "Settings", path: "/admin/settings", icon: Settings, color: "#969696" },
  { label: "Notifications", path: "/admin/notifications", icon: Bell, color: "#f00a0a", hideInSidebar: true },
  
];
