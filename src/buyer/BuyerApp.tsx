import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { useEffect, type ReactNode } from 'react';
import { useStore } from '../shared/store';
import { Onboarding } from './Onboarding';
import { Feed } from './Feed';
import { ClosetSwipe } from './ClosetSwipe';
import { Pile } from './Pile';
import { Orders } from './Orders';
import './buyer.css';

export function BuyerApp() {
  useEffect(() => {
    document.body.className = 'theme-buyer';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#ffffff');
  }, []);
  const profile = useStore((s) => s.profile);

  return (
    <div className="b-shell">
      <aside className="b-hero" aria-hidden="true">
        <Wordmark large />
        <h2 className="b-hero__line">
          Find the
          <br />
          good
          <br />
          stuff.
        </h2>
        <p className="b-hero__sub">Whole closets from real grandmas, moms and aunts. Sorted to your size and taste.</p>
      </aside>
      <main className="b-app">
        <Routes>
          <Route index element={profile ? <Feed /> : <Onboarding />} />
          <Route path="taste" element={<Onboarding />} />
          <Route path="closet/:id" element={<ClosetSwipe />} />
          <Route path="pile/:id" element={<Pile />} />
          <Route path="bag" element={<Orders />} />
        </Routes>
      </main>
    </div>
  );
}

export function Wordmark({ large = false }: { large?: boolean }) {
  return (
    <div className={`b-wordmark ${large ? 'b-wordmark--large' : ''}`}>
      <span className="b-wordmark__main">TREASURE</span>
      {large && (
        <span className="b-wordmark__sub">
          <i />
          HUNT
          <i />
        </span>
      )}
    </div>
  );
}

/** Top bar: back arrow · wordmark · right slot (heart / counter). */
export function TopBar({ back, right }: { back?: string | (() => void); right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <header className="b-top">
      {back ? (
        <button
          className="b-icon"
          aria-label="Back"
          onClick={() => (typeof back === 'string' ? nav(back) : back())}
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <span className="b-icon" />
      )}
      <Wordmark />
      {right ?? (
        <Link to="/shop/bag" className="b-icon" aria-label="Your bag">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path
              d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      )}
    </header>
  );
}
