import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from './Home';
import { BuyerApp } from './buyer/BuyerApp';
import { SellerApp } from './seller/SellerApp';
import './base.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/*" element={<BuyerApp />} />
        <Route path="/sell/*" element={<SellerApp />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
