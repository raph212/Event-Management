import { FiBell, FiBookOpen, FiDollarSign, FiGrid, FiImage, FiLogOut, FiSettings, FiShield, FiUsers } from "react-icons/fi";
import { HiOutlineChartBar, HiOutlineClipboardDocumentList, HiOutlineRectangleGroup, HiOutlineUserGroup, HiOutlineCalendarDays } from "react-icons/hi2";

export const adminNavigation = [
  { label: "Dashboard", path: "/admin", icon: FiGrid, end: true },
  { label: "Bookings", path: "/admin/bookings", icon: HiOutlineClipboardDocumentList },
  { label: "Services", path: "/admin/services", icon: HiOutlineRectangleGroup },
  { label: "Gallery", path: "/admin/gallery", icon: FiImage },
  { label: "Customers", path: "/admin/customers", icon: HiOutlineUserGroup },
  { label: "Inquiries", path: "/admin/inquiries", icon: FiBell },
  { label: "Testimonials", path: "/admin/testimonials", icon: FiUsers },
  { label: "Staff", path: "/admin/staff", icon: FiShield },
  { label: "Events", path: "/admin/events", icon: HiOutlineCalendarDays },
  { label: "Payments", path: "/admin/payments", icon: FiDollarSign },
  { label: "Reports", path: "/admin/reports", icon: HiOutlineChartBar },
  { label: "Settings", path: "/admin/settings", icon: FiSettings },
];

export const adminLogoutItem = {
  label: "Logout",
  icon: FiLogOut,
};