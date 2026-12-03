import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../shared/store';
import { money } from '../shared/logic';
import { SwipeCard, type Dir, type SwipeHandle } from '../shared/SwipeCard';
import type { Item } from '../shared/types';
import { TopBar } from './BuyerApp';

/** Go through every piece in one closet. Right = add to pile, left = pass. */
export function ClosetSwipe() {
  const { id } = useParams();
  const closet = useStore((s) => s.closets.find((c) => c.id === id));
  const nav = useNavigate();
  const card = useRef<SwipeHandle>(null);
  const [index, setIndex] = useState(0);
  const [pile, setPile] = useState<Item[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') card.current?.swipe('left');
      if (e.key === 'ArrowRight') card.current?.swipe('right');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!closet) return <Navigate to="/shop" replace />;
  const items = closet.items;
  const item = items[index];

  const decide = (dir: Dir) => {
    const next = dir === 'right' ? [...pile, item] : pile;
    setPile(next);
    if (index + 1 >= items.length) {
      // Whole closet seen. Go to the 60-second pile, or back to the feed if nothing was picked.
      if (next.length) nav(`/shop/pile/${closet.id}`, { state: { items: next }, replace: true });
      else nav('/shop', { replace: true });
    } else setIndex(index + 1);
  };

  return (
    <div className="b-screen">
      <TopBar
        back="/shop"
        right={
          <span className="b-pilecount" aria-label={`${pile.length} in pile`}>
            {pile.length}
          </span>
        }
      />
      <div className="b-subhead">
        <h1>{closet.name}</h1>
        <span>
          {index + 1} / {items.length}
        </span>
      </div>
      <div className="b-progress">
        <i style={{ width: `${(index / items.length) * 100}%` }} />
      </div>
      <div className="b-stage">
        {items[index + 1] && (
          <div className="b-card b-card--under b-card--product">
            <img src={items[index + 1].image} alt="" draggable={false} />
          </div>
        )}
        {item && (
          <SwipeCard key={item.id} ref={card} onSwipe={decide} leftLabel="PASS" rightLabel="PILE">
            <div className="b-card b-card--product">
              <img src={item.image} alt={item.title} draggable={false} />
              <div className="b-card__meta b-card__meta--light">
                <h2>{item.title}</h2>
                <p>
                  {item.category} · Size {item.size}
                </p>
              </div>
              <span className="b-price">{money(item.price)}</span>
            </div>
          </SwipeCard>
        )}
      </div>
      <div className="b-actions">
        <button className="b-btn" onClick={() => card.current?.swipe('left')}>
          Pass
        </button>
        <button className="b-btn b-btn--solid" onClick={() => card.current?.swipe('right')}>
          Add to pile
        </button>
      </div>
    </div>
  );
}
