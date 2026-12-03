import { useRef, useState } from 'react';
import { img } from '../shared/asset';
import { Link } from 'react-router-dom';
import { enhancePhoto } from '../shared/enhance';
import { autoPrice, closetName, defaultGender, money, SELLER_CUT, uid } from '../shared/logic';
import { store, useStore } from '../shared/store';
import {
  CATEGORIES,
  GENDERS,
  SIZES,
  SOURCES,
  VIBES,
  type Category,
  type Gender,
  type Item,
  type Size,
  type Source,
  type Vibe,
} from '../shared/types';
import { SellLogo } from './SellerApp';

type Step = 'who' | 'shoot' | 'review' | 'live';

const SAMPLES: { url: string; category: Category; title: string }[] = [
  { url: img('jacket.jpg'), category: 'Jacket', title: 'Suede jacket' },
  { url: img('sweater.jpg'), category: 'Sweater', title: 'Cable-knit sweater' },
  { url: img('skirt.jpg'), category: 'Skirt', title: 'Plaid skirt' },
  { url: img('jeans.jpg'), category: 'Pants', title: 'Straight jeans' },
];

/** who → shoot → review → live */
export function NewCloset() {
  const savedName = useStore((s) => s.sellerName);
  const [step, setStep] = useState<Step>('who');
  const [source, setSource] = useState<Source>('Grandma');
  const [gender, setGender] = useState<Gender>('Women');
  const [size, setSize] = useState<Size>('S');
  const [vibes, setVibes] = useState<Vibe[]>(['Vintage']);
  const [name, setName] = useState(savedName);
  const [city, setCity] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const addShot = async (f: File) => {
    setBusy(true);
    try {
      const image = await enhancePhoto(f);
      const category: Category = 'Shirt';
      setItems((xs) => [
        ...xs,
        { id: uid(), image, category, size, title: `${source}'s ${category.toLowerCase()}`, price: autoPrice(category, source) },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const addSamples = () =>
    setItems((xs) => [
      ...xs,
      ...SAMPLES.map((s) => ({ id: uid(), image: s.url, category: s.category, size, title: s.title, price: autoPrice(s.category, source) })),
    ]);

  const update = (id: string, patch: Partial<Item>) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  const publish = () => {
    store.setSellerName(name);
    store.publish({
      id: uid(),
      name: closetName(source),
      source,
      gender,
      sellerName: name || 'Anonymous',
      city: city || 'Nearby',
      size,
      vibes,
      cover: items[0].image,
      items,
      createdAt: Date.now(),
      mine: true,
    });
    setStep('live');
  };

  const last = items[items.length - 1];
  const total = items.reduce((s, i) => s + i.price, 0);

  return (
    <div className="s-screen">
      <header className="s-top">
        <Link to="/sell" className="s-back" aria-label="Back">
          ←
        </Link>
        <SellLogo />
        <span className="s-stepno">{{ who: '1/3', shoot: '2/3', review: '3/3', live: '✓' }[step]}</span>
      </header>

      {step === 'who' && (
        <>
          <h1 className="s-paper s-paper--a s-h1">Whose closet?</h1>
          <div className="s-chips">
            {SOURCES.map((s) => (
              <button
                key={s}
                className={`s-chip ${source === s ? 'is-on' : ''}`}
                onClick={() => {
                  setSource(s);
                  setGender(defaultGender(s));
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <h2 className="s-tape">Women's or men's?</h2>
          <div className="s-chips">
            {GENDERS.map((g) => (
              <button key={g} className={`s-chip ${gender === g ? 'is-on' : ''}`} onClick={() => setGender(g)}>
                {g}
              </button>
            ))}
          </div>
          <h2 className="s-tape">Their size</h2>
          <div className="s-chips">
            {SIZES.map((s) => (
              <button key={s} className={`s-chip ${size === s ? 'is-on' : ''}`} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
          <h2 className="s-tape">The vibe</h2>
          <div className="s-chips">
            {VIBES.map((v) => (
              <button
                key={v}
                className={`s-chip ${vibes.includes(v) ? 'is-on' : ''}`}
                onClick={() => setVibes((vs) => (vs.includes(v) ? vs.filter((x) => x !== v) : [...vs, v]))}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="s-fields">
            <input className="s-input" placeholder="Your first name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="s-input" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <button className="s-cta" onClick={() => setStep('shoot')}>
            Open the closet →
          </button>
        </>
      )}

      {step === 'shoot' && (
        <>
          <div className="s-viewfinder">
            {last ? (
              <img src={last.image} alt="Last photo" />
            ) : (
              <div className="s-viewfinder__empty">
                <span>Hang it up.</span>
                <span>Good light.</span>
                <span>Snap.</span>
              </div>
            )}
            {busy && <div className="s-busy">Enhancing…</div>}
            {last && <span className="s-pricetag">{money(last.price)}</span>}
          </div>
          <p className="s-caption">Photograph each piece</p>

          {last && (
            <div className="s-chips s-chips--small" aria-label="What is it? (optional)">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`s-chip ${last.category === c ? 'is-on' : ''}`}
                  onClick={() => update(last.id, { category: c, title: `${source}'s ${c.toLowerCase()}`, price: autoPrice(c, source) })}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <input
            ref={file}
            type="file"
            accept="image/*"
            capture="environment"
            multiple
            hidden
            onChange={async (e) => {
              for (const f of Array.from(e.target.files ?? [])) await addShot(f);
              e.target.value = '';
            }}
          />
          <div className="s-shutter-row">
            <span className="s-count">{items.length} pcs</span>
            <button className="s-shutter" aria-label="Take photo" onClick={() => file.current?.click()} disabled={busy} />
            <button className="s-done" disabled={!items.length} onClick={() => setStep('review')}>
              Done
            </button>
          </div>
          {!items.length && (
            <button className="s-linkbtn" onClick={addSamples}>
              No closet handy? Use sample photos
            </button>
          )}
        </>
      )}

      {step === 'review' && (
        <>
          <h1 className="s-paper s-paper--a s-h1">{closetName(source)}</h1>
          <div className="s-grid">
            {items.map((it) => (
              <div className="s-grid__item" key={it.id}>
                <img src={it.image} alt={it.title} />
                <label className="s-grid__price">
                  $
                  <input
                    type="number"
                    min={1}
                    value={it.price}
                    onChange={(e) => update(it.id, { price: Math.max(1, Number(e.target.value) || 1) })}
                  />
                </label>
                <button className="s-grid__x" aria-label="Remove" onClick={() => setItems((xs) => xs.filter((x) => x.id !== it.id))}>
                  ×
                </button>
              </div>
            ))}
          </div>
          <p className="s-caption">Photos enhanced · Prices set</p>
          <p className="s-payout">
            If it all sells you get <b>{money(total * SELLER_CUT)}</b>
          </p>
          <button className="s-cta" disabled={!items.length} onClick={publish}>
            Publish closet
          </button>
          <button className="s-linkbtn" onClick={() => setStep('shoot')}>
            ← Add more pieces
          </button>
        </>
      )}

      {step === 'live' && (
        <div className="s-live">
          <h1 className="s-paper s-paper--a s-headline">It's live.</h1>
          <p className="s-paper s-paper--b s-strap">
            {gender === 'Men' ? "Men's" : "Women's"} size {size} buyers who like {vibes.slice(0, 2).join(' + ') || 'vintage'} see it first.
          </p>
          <Link className="s-cta" to="/shop">
            See it in the shop →
          </Link>
          <Link className="s-linkbtn" to="/sell">
            Back to my closets
          </Link>
        </div>
      )}
    </div>
  );
}
