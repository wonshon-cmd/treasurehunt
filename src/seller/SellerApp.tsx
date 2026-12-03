import { useEffect } from 'react';
import { img } from '../shared/asset';
import { Link, Route, Routes } from 'react-router-dom';
import { useStore } from '../shared/store';
import { money, SELLER_CUT } from '../shared/logic';
import { NewCloset } from './NewCloset';
import './seller.css';

export function SellerApp() {
  useEffect(() => {
    document.body.className = 'theme-seller';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#c4161c');
  }, []);
  return (
    <div className="s-app">
      <Routes>
        <Route index element={<SellerHome />} />
        <Route path="new" element={<NewCloset />} />
      </Routes>
    </div>
  );
}

export function SellLogo() {
  return (
    <Link to="/sell" className="s-logo">
      <span className="s-logo__main">TREASURE</span>
      <span className="s-logo__tag">SELL</span>
    </Link>
  );
}

function SellerHome() {
  const closets = useStore((s) => s.closets);
  const mine = closets.filter((c) => c.mine);
  const earned = mine.reduce((s, c) => s + (c.sold ?? 0) * SELLER_CUT, 0);

  return (
    <div className="s-screen">
      <header className="s-top">
        <Link to="/" className="s-back" aria-label="Home">
          ←
        </Link>
        <SellLogo />
        <span />
      </header>

      <section className="s-poster">
        <h1 className="s-paper s-paper--a s-headline">
          Grandma's
          <br />
          style.
          <br />
          Your
          <br />
          cash.
        </h1>
        <img className="s-poster__img" src={img('closet-rail.jpg')} alt="Vintage suede jacket hanging in a closet" />
        <p className="s-paper s-paper--b s-strap">Just take pictures.</p>
      </section>

      <ol className="s-steps">
        <li>
          <b>1</b> Raid the closet. Grandma, mom, aunt (ask first!)
        </li>
        <li>
          <b>2</b> Snap each piece. We fix the light and set the price.
        </li>
        <li>
          <b>3</b> Publish. Buyers in that size see it first. You keep {Math.round(SELLER_CUT * 100)}%.
        </li>
      </ol>

      <Link to="/sell/new" className="s-cta">
        Start a closet →
      </Link>

      {mine.length > 0 && (
        <section className="s-mine">
          <h2 className="s-tape">Your closets</h2>
          <p className="s-earned">
            Earned <b>{money(earned)}</b>
          </p>
          {mine.map((c) => (
            <div className="s-mine__row" key={c.id}>
              <img src={c.cover} alt="" />
              <div>
                <b>{c.name}</b>
                <span>
                  {c.items.length} left · size {c.size}
                  {c.sold ? ` · sold ${money(c.sold)}` : ''}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}
      <p className="s-fine">First 50 sellers pay no fees.</p>
    </div>
  );
}
