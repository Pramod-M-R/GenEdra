import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import GameGenerator from "./pages/GameGenerator";
import GameLibrary from "./pages/GameLibrary";
import GamePage from "./pages/GamePage";
import PDFConverter from "./pages/PDFConverter";
import UserProfile from "./pages/UserProfile";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 lg:p-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/game-generator" element={<GameGenerator />} />
            <Route path="/game-library" element={<GameLibrary />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="/pdf-converter" element={<PDFConverter />} />
            <Route path="/user-profile" element={<UserProfile />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}