import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  Gamepad2, 
  FileImage, 
  Library, 
  Trophy, 
  Sparkles,
  User,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Game Generator",
    url: createPageUrl("GameGenerator"),
    icon: Sparkles,
  },
  {
    title: "PDF Converter",
    url: createPageUrl("PDFConverter"),
    icon: FileImage,
  },
  {
    title: "Game Library",
    url: createPageUrl("GameLibrary"),
    icon: Library,
  },
  {
    title: "User Profile",
    url: createPageUrl("UserProfile"),
    icon: User,
  },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="p-4 border-r border-gray-200 lg:w-64 lg:p-6 sticky top-0 h-screen flex flex-col justify-between">
      <div className="space-y-6">
        <div className="hidden lg:flex items-center gap-2 mb-8">
          <Gamepad2 className="w-8 h-8 text-purple-600" />
          <h1 className="text-2xl font-bold">GenEdra</h1>
        </div>

        <div className="lg:hidden flex justify-between items-center mb-4">
          <Gamepad2 className="w-8 h-8 text-purple-600" />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-4">
              <MobileNavItems location={location} />
            </SheetContent>
          </Sheet>
        </div>

        <ul className="space-y-2 hidden lg:block">
          {navigationItems.map((item, index) => (
            <li key={index}>
              <NavLink item={item} location={location} />
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden lg:block">
        <p className="text-sm text-gray-500 text-center">
          © 2024 GenEdra. All rights reserved.
        </p>
      </div>
    </nav>
  );
}

const NavLink = ({ item, location }) => (
  <Link
    to={item.url}
    className={`flex items-center gap-3 p-3 rounded-lg transition-colors duration-200 
      ${location.pathname === item.url 
        ? "bg-purple-100 text-purple-700 font-medium" 
        : "text-gray-600 hover:bg-gray-100"}`}
  >
    <item.icon className="w-5 h-5" />
    <span className="text-sm">{item.title}</span>
  </Link>
);

const MobileNavItems = ({ location }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 mb-8">
      <Gamepad2 className="w-8 h-8 text-purple-600" />
      <h1 className="text-2xl font-bold">GenEdra</h1>
    </div>
    <ul className="space-y-2">
      {navigationItems.map((item, index) => (
        <li key={index}>
          <NavLink item={item} location={location} />
        </li>
      ))}
    </ul>
  </div>
);