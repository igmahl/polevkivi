import { HashRouter, Routes, Route, Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import MenuOverlay from "./components/MenuOverlay";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import OilPage from "./pages/OilPage";
import AshPage from "./pages/AshPage";
import SemiCokePage from "./pages/SemiCokePage";
import GasPage from "./pages/GasPage";
import PhenolPage from "./pages/PhenolPage";

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-body text-body">
      <Header onMenuOpen={() => setMenuOpen(true)} />
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <ScrollToTop />
      <Outlet />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-lg font-semibold text-heading">Põlevkivi</span>
          <span className="text-sm text-muted">Praktilise töö teooria · 2026</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="oil" element={<OilPage />} />
          <Route path="ash" element={<AshPage />} />
          <Route path="semi-coke" element={<SemiCokePage />} />
          <Route path="gas" element={<GasPage />} />
          <Route path="phenol" element={<PhenolPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
