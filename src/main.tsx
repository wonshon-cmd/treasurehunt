import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import { Home } from './Home';
import { BuyerApp } from './buyer/BuyerApp';
import { SellerApp } from './seller/SellerApp';
import './base.css';

// The hosted single-page build keeps navigation in memory (no server routes to fall back on).
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/*" element={<BuyerApp />} />
        <Route path="/sell/*" element={<SellerApp />} />
      </Routes>
    </Router>
  </StrictMode>,
);
