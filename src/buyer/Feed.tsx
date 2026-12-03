import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { store, useStore } from '../shared/store';
import { matchScore, rankClosets } from '../shared/logic';
import { SwipeCard, type Dir, type SwipeHandle } from '../shared/SwipeCard';
import { TopBar } from './BuyerApp';

/** Swipe on whole closets. Right = open it, left = pass. */
export function Feed() {
  const closets = useStore((s) => s.closets);
  const seen = useStore((s) => s.seen);
  const profile = useStore((s) => s.profile)!;
  const nav = useNavigate();
  const card = useRef<SwipeHandle>(null);
  const [slide, setSlide] = useState(0);

  const queue = useMemo(
    () => rankClosets(closets, profile).filter((c) => !seen.includes(c.id)),
    [closets, profile, seen],
  );
  const closet = queue[0];

  useEffect(() => setSlide(0), [closet?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') card.current?.swipe('left');
      if (e.key === 'ArrowRight') card.current?.swipe('right');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!closet) {
    return (
      <div className="b-screen">
        <TopBar back="/" />
        <div className="b-empty">
          <h1 className="b-display">That's every closet.</h1>
          <p className="b-muted">New closets go up every day. Come back soon, or look through them again.</p>
          <button className="b-btn b-btn--solid" onClick={() => store.resetSeen()}>
            Look again
          </button>
          <Link className="b-link" to="/shop/taste">
            Change section, size &amp; taste
          </Link>
        </div>
      </div>
    );
  }

  const photos = [closet.cover, ...closet.items.slice(0, 2).map((i) => i.image)];
  const score = matchScore(closet, profile);

  const decide = (dir: Dir) => {
    store.markSeen(closet.id);
    if (dir === 'right') nav(`/shop/closet/${closet.id}`);
  };

  return (
    <div className="b-screen">
      <TopBar back="/" />
      <div className="b-stage">
        {queue[1] && (
          <div className="b-card b-card--under">
            <img src={queue[1].cover} alt="" draggable={false} />
          </div>
        )}
        <SwipeCard key={closet.id} ref={card} onSwipe={decide} leftLabel="PASS" rightLabel="OPEN">
          <div className="b-card">
            <img src={photos[slide]} alt={closet.name} draggable={false} />
            <div className="b-card__meta">
              <span className="b-tag">{score}% your match</span>
              <h2>{closet.name}</h2>
              <p>
                Size {closet.size} · {closet.items.length} pieces · {closet.city}
              </p>
              <p className="b-card__vibes">{closet.vibes.join(' · ')}</p>
            </div>
          </div>
        </SwipeCard>
      </div>
      <div className="b-dots">
        {photos.map((_, i) => (
          <button key={i} aria-label={`Photo ${i + 1}`} className={i === slide ? 'is-on' : ''} onClick={() => setSlide(i)} />
        ))}
      </div>
      <div className="b-actions">
        <button className="b-btn" onClick={() => card.current?.swipe('left')}>
          Pass
        </button>
        <button className="b-btn b-btn--solid" onClick={() => card.current?.swipe('right')}>
          Open closet
        </button>
      </div>
    </div>
  );
}
