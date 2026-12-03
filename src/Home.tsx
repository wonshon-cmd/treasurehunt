import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { store } from './shared/store';

/** Front door: two brands, two audiences. */
export function Home() {
  useEffect(() => {
    document.body.className = 'theme-home';
  }, []);
  return (
    <div className="home">
      <Link to="/shop" className="home__half home__shop">
        <span className="home__wm">TREASURE</span>
        <span className="home__hunt">
          <i />
          HUNT
          <i />
        </span>
        <strong className="home__line home__line--serif">Find the good stuff.</strong>
        <span className="home__go home__go--pill">Shop closets</span>
      </Link>
      <Link to="/sell" className="home__half home__sell">
        <span className="home__sellmark">
          <b>TREASURE</b> <em>SELL</em>
        </span>
        <strong className="home__line home__line--cond">
          Grandma's style.
          <br />
          Your cash.
        </strong>
        <span className="home__go home__go--tape">Just take pictures →</span>
      </Link>
      <button className="home__reset" onClick={() => store.resetDemo()}>
        reset demo data
      </button>
    </div>
  );
}
