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
  Settings,
} from "lucide-react";

export const dashboardRoutes = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, color: "#3946f3" },
  { label: "Live Orders", path: "/dashboard/live-orders", icon: Activity, color: "#db7500" },
  { label: "Orders", path: "/dashboard/orders", icon: NotepadText, color: "#881205" },
  { label: "Delivery Partners", path: "/dashboard/delivery-partners", icon: Motorbike, color: "#f00a0a" },
  { label: "Restaurant Management", path: "/dashboard/restaurants", icon: Store, color: "#fdb435" },
  { label: "Customers", path: "/dashboard/customers", icon: UsersRound, color: "#7e33f0" },
  { label: "Finance", path: "/dashboard/finance", icon: Wallet, color: "#3bf76a" },
  { label: "Offers & Banners", path: "/dashboard/offers", icon: Tag, color: "#de1b39" },
  { label: "Admin Management", path: "/dashboard/admin-management", icon: UserStar, color: "#e60063" },
  { label: "Settings", path: "/dashboard/settings", icon: Settings, color: "#969696" },
];
