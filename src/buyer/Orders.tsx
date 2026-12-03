import { Link } from 'react-router-dom';
import { useStore } from '../shared/store';
import { money } from '../shared/logic';
import { TopBar } from './BuyerApp';

export function Orders() {
  const orders = useStore((s) => s.orders);
  const profile = useStore((s) => s.profile);
  return (
    <div className="b-screen">
      <TopBar back="/shop" right={<span className="b-icon" />} />
      <div className="b-subhead">
        <h1>Your hauls</h1>
        {profile && (
          <Link className="b-link b-link--small" to="/shop/taste">
            {profile.shopFor === 'All' ? 'Everyone' : profile.shopFor ?? 'Everyone'} · Size {profile.size} · edit
          </Link>
        )}
      </div>
      {orders.length === 0 ? (
        <div className="b-empty">
          <p className="b-muted">Nothing yet. Swipe right on a closet to start a pile.</p>
        </div>
      ) : (
        <ul className="b-orders">
          {orders.map((o) => (
            <li key={o.id}>
              <div className="b-thumbs b-thumbs--small">
                {o.items.map((i) => (
                  <img key={i.id} src={i.image} alt={i.title} />
                ))}
              </div>
              <div className="b-orders__row">
                <span>{o.closetName}</span>
                <b>{money(o.total)}</b>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
