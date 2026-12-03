import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { store, useStore } from '../shared/store';
import { bundleRate, money, PILE_SECONDS, SWIPE_DISCOUNT } from '../shared/logic';
import { SwipeCard, type Dir, type SwipeHandle } from '../shared/SwipeCard';
import type { Item, Order } from '../shared/types';
import { TopBar } from './BuyerApp';

type Decision = 'keep' | 'drop';

/**
 * The pile: everything you swiped right on, priced as a bundle.
 * You have 60 seconds. Go through the pile once more: right keeps a piece,
 * left drops it. Every swipe cuts the price, but there's no undo, and when
 * the clock runs out the price and the pile are gone.
 */
export function Pile() {
  const { id } = useParams();
  const closet = useStore((s) => s.closets.find((c) => c.id === id));
  const items = (useLocation().state as { items?: Item[] } | null)?.items;
  const nav = useNavigate();
  const card = useRef<SwipeHandle>(null);

  const deadline = useRef(Date.now() + PILE_SECONDS * 1000);
  const [left, setLeft] = useState(PILE_SECONDS);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [phase, setPhase] = useState<'deciding' | 'expired' | 'bought'>('deciding');
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (phase !== 'deciding') return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) setPhase('expired');
    }, 200);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') card.current?.swipe('left');
      if (e.key === 'ArrowRight') card.current?.swipe('right');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!closet || !items?.length) return <Navigate to="/shop" replace />;

  // Everything not dropped is still in the pile (undecided pieces included).
  const inPile = items.filter((_, i) => decisions[i] !== 'drop');
  const listTotal = inPile.reduce((s, i) => s + i.price, 0);
  const swipes = decisions.length;
  const total = Math.round(listTotal * bundleRate(inPile.length) * Math.pow(1 - SWIPE_DISCOUNT, swipes));
  const original = items.reduce((s, i) => s + i.price, 0);
  const current = items[swipes];

  const decide = (dir: Dir) => setDecisions((d) => [...d, dir === 'right' ? 'keep' : 'drop']);

  const buy = () => {
    if (!inPile.length) return;
    setOrder(store.buy(closet, inPile, total));
    setPhase('bought');
  };

  if (phase === 'bought' && order) {
    return (
      <div className="b-screen">
        <TopBar />
        <div className="b-empty">
          <span className="b-tag">Order {order.id.toUpperCase()}</span>
          <h1 className="b-display">It's yours.</h1>
          <p className="b-muted">
            {order.items.length} {order.items.length === 1 ? 'piece' : 'pieces'} from {order.closetName} for{' '}
            <b>{money(order.total)}</b>. You saved {money(original - order.total)}.
          </p>
          <div className="b-thumbs">
            {order.items.map((i) => (
              <img key={i.id} src={i.image} alt={i.title} />
            ))}
          </div>
          <button className="b-btn b-btn--solid b-btn--wide" onClick={() => nav('/shop')}>
            Keep hunting
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'expired') {
    return (
      <div className="b-screen">
        <TopBar />
        <div className="b-empty">
          <span className="b-timer b-timer--dead">00:00</span>
          <h1 className="b-display">Price expired.</h1>
          <p className="b-muted">The pile went back into {closet.name}. Next time, decide faster.</p>
          <button className="b-btn b-btn--solid b-btn--wide" onClick={() => nav('/shop')}>
            Back to closets
          </button>
        </div>
      </div>
    );
  }

  const urgent = left <= 10;
  return (
    <div className="b-screen">
      <TopBar right={<Link to="/shop" className="b-link b-link--small">Leave</Link>} />
      <div className="b-subhead b-subhead--center">
        <h1>My Pile</h1>
      </div>

      <div className="b-pile-grid">
        {items.map((it, i) => (
          <div key={it.id} className={`b-pile-tile ${decisions[i] ?? (i === swipes ? 'is-current' : '')}`}>
            <img src={it.image} alt={it.title} />
            <span>{money(it.price)}</span>
          </div>
        ))}
      </div>

      <div className="b-total">
        <span className="b-label">Pile total</span>
        <strong key={total} className="b-total__price">
          {money(total)}
        </strong>
        {total < original && <s className="b-muted">{money(original)}</s>}
        <span className={`b-timer ${urgent ? 'b-timer--urgent' : ''}`}>{`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`}</span>
        <span className="b-muted">Price expires in</span>
      </div>

      {current ? (
        <div className="b-pile-deck">
          <SwipeCard key={current.id} ref={card} onSwipe={decide} leftLabel="DROP" rightLabel="KEEP">
            <div className="b-mini">
              <img src={current.image} alt={current.title} draggable={false} />
              <div>
                <b>{current.title}</b>
                <span>{money(current.price)} · swipe to cut {Math.round(SWIPE_DISCOUNT * 100)}%</span>
              </div>
            </div>
          </SwipeCard>
          <p className="b-rule">Every swipe drops the price. No going back.</p>
        </div>
      ) : (
        <p className="b-rule">You've gone through the whole pile. Final price.</p>
      )}

      <div className="b-actions b-actions--stack">
        {current && (
          <div className="b-actions">
            <button className="b-btn" onClick={() => card.current?.swipe('left')}>
              Drop
            </button>
            <button className="b-btn" onClick={() => card.current?.swipe('right')}>
              Keep
            </button>
          </div>
        )}
        <button className="b-btn b-btn--solid b-btn--wide" disabled={!inPile.length} onClick={buy}>
          {inPile.length ? `Buy pile · ${money(total)}` : 'Pile is empty'}
        </button>
      </div>
    </div>
  );
}
