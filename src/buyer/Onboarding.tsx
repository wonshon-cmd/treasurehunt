import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { store, useStore } from '../shared/store';
import { SIZES, VIBES, type ShopFor, type Size, type Vibe } from '../shared/types';
import { TopBar } from './BuyerApp';

/** Size + taste. This is what decides which closets come first in the feed. */
export function Onboarding() {
  const existing = useStore((s) => s.profile);
  const [shopFor, setShopFor] = useState<ShopFor | null>(existing?.shopFor ?? null);
  const [step, setStep] = useState<'gender' | 'fit'>(existing?.shopFor ? 'fit' : 'gender');
  const [size, setSize] = useState<Size | null>(existing?.size ?? null);
  const [vibes, setVibes] = useState<Vibe[]>(existing?.vibes ?? []);
  const nav = useNavigate();

  const toggle = (v: Vibe) => setVibes((vs) => (vs.includes(v) ? vs.filter((x) => x !== v) : [...vs, v]));

  if (step === 'gender') {
    const options: { value: ShopFor; label: string }[] = [
      { value: 'Women', label: 'Women' },
      { value: 'Men', label: 'Men' },
      { value: 'All', label: 'Everyone' },
    ];
    return (
      <div className="b-screen">
        <TopBar back={existing ? '/shop' : '/'} right={<span className="b-icon" />} />
        <div className="b-onboard">
          <h1 className="b-display">
            Who are you
            <br />
            shopping for?
          </h1>
          <p className="b-muted">We only show closets from this section. You can change it any time.</p>
          <div className="b-gender">
            {options.map((o) => (
              <button
                key={o.value}
                className={`b-gender__opt ${shopFor === o.value ? 'is-on' : ''}`}
                onClick={() => {
                  setShopFor(o.value);
                  setStep('fit');
                }}
              >
                {o.label}
                <span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="b-screen">
      <TopBar back={() => setStep('gender')} right={<span className="b-icon" />} />
      <div className="b-onboard">
        <span className="b-tag">{shopFor === 'All' ? 'Everyone' : shopFor}</span>
        <h1 className="b-display">
          Your size.
          <br />
          Your taste.
        </h1>
        <p className="b-muted">We show you whole closets that fit you, best match first.</p>

        <h3 className="b-label">Size</h3>
        <div className="b-chips">
          {SIZES.map((s) => (
            <button key={s} className={`b-chip ${size === s ? 'is-on' : ''}`} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>

        <h3 className="b-label">Taste <span className="b-muted">· pick a few</span></h3>
        <div className="b-chips">
          {VIBES.map((v) => (
            <button key={v} className={`b-chip ${vibes.includes(v) ? 'is-on' : ''}`} onClick={() => toggle(v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="b-actions">
        <button
          className="b-btn b-btn--solid b-btn--wide"
          disabled={!size}
          onClick={() => {
            store.setProfile({ shopFor: shopFor ?? 'All', size: size!, vibes });
            nav('/shop');
          }}
        >
          Start the hunt
        </button>
      </div>
    </div>
  );
}
