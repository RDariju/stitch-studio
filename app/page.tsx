"use client";

import { useEffect, useRef, useState } from "react";
import { products, starterKit, Product } from "./products";

const money = (n: number) => `Rs. ${n.toLocaleString("en-LK")}`;
const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sketchRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [category, search]);

  useEffect(() => {
    const sketch = sketchRef.current;
    if (!sketch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paths = Array.from(sketch.querySelectorAll<SVGPathElement>(".draw-path"));
    sketch.classList.add("draw-ready");

    const updateDrawing = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / 560));
      paths.forEach((path, index) => {
        const pathProgress = Math.min(1, Math.max(0, progress * paths.length - index));
        path.style.strokeDashoffset = String(1 - pathProgress);
      });
    };

    updateDrawing();
    window.addEventListener("scroll", updateDrawing, { passive: true });
    return () => window.removeEventListener("scroll", updateDrawing);
  }, []);

  useEffect(
    () => () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    },
    []
  );

  const change = (id: number, by: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }));

  const all = [...products, starterKit];
  const items = all.filter((p) => cart[p.id] > 0);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const total = items.reduce((s, p) => s + cart[p.id] * p.price, 0);
  const shown = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const add = (p: Product) => {
    change(p.id, 1);
    setNotice(`${p.name} added to your bag`);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2600);
  };

  return (
    <>
      <div className="announcement">
        <span>Made for the next generation of makers</span>
        <span className="announcement-note">Designed for students, right here in Sri Lanka</span>
      </div>
      <header>
        <a href="#" className="logo" aria-label="Stitch Studio home">
          stitch<span>studio</span><i aria-hidden="true">.</i>
        </a>
        <nav aria-label="Main navigation">
          <a href="#shop">Shop supplies</a>
          <a href="#kit">Starter kit</a>
          <button className="cart-button" onClick={() => setOpen(true)}>
            Your bag <span>{count}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Your creative practice starts here</p>
            <h1>Make room<br />for <em>making.</em></h1>
            <p className="hero-description">
              Thoughtful tools for fashion design students — from your first sketch to your final stitch.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="btn primary">Explore the supplies <span aria-hidden="true">↗</span></a>
              <span className="hero-note">A little kit. A lot of possibility.</span>
            </div>
            <div className="hero-proof">
              <span className="proof-star" aria-hidden="true">✳</span>
              <span>Everything you need to bring an idea to life</span>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Illustration of a fashion design work table">
            <div className="art-glow" />
            <div className="art-stamp">MADE TO<br />MAKE</div>
            <div className="art-card art-card-back"><span>✂</span></div>
            <div className="art-card art-card-front">
              <span className="art-ruler">〰</span>
              <span className="art-needle">✳</span>
              <svg ref={sketchRef} className="art-sketch" viewBox="0 0 120 250" aria-hidden="true">
                <path className="draw-path" pathLength="1" d="M60 7c-11 0-17 8-17 19s7 19 17 19 17-8 17-19S71 7 60 7Z" />
                <path className="draw-path" pathLength="1" d="M53 44v9m14-9v9M60 52 37 63l8 13m15-24 23 11-8 13" />
                <path className="draw-path" pathLength="1" d="m45 59 15 7 15-7 12 39-12 8H45l-12-8 12-39Z" />
                <path className="draw-path" pathLength="1" d="M41 88c12 7 26 7 38 0m-34 17 15 5 15-5" />
                <path className="draw-path" pathLength="1" d="m37 64-15 35 8 4 15-27m-23 27-9 10 5 3 12-11" />
                <path className="draw-path" pathLength="1" d="m83 64 15 35-8 4-15-27m23 27 9 10-5 3-12-11" />
                <path className="draw-path" pathLength="1" d="m45 108-10 55 25 6 25-6-10-55m-40 55-4 9 31 4 4-7m24-6 4 9-31 4-4-7" />
                <path className="draw-path" pathLength="1" d="m48 167-8 53-2 17 8 1 11-18 3-52m6 0 8 53 2 17-8 1-11-18-3-52" />
                <path className="draw-path" pathLength="1" d="m39 237-9 5 1 3h17l4-3m26-5 9 5-1 3H69l-4-3" />
              </svg>
              <span className="art-caption">THE MAKER&apos;S TABLE <b>NO. 01</b></span>
            </div>
            <div className="floating-note note-top"><span>01</span> Start with an idea</div>
            <div className="floating-note note-bottom"><span>02</span> Make it yours</div>
            <span className="sparkle sparkle-one" aria-hidden="true">✳</span>
            <span className="sparkle sparkle-two" aria-hidden="true">✳</span>
          </div>
          <a href="#kit" className="scroll-cue"><span /> Scroll to find your tools</a>
        </section>

        <div className="tape" aria-hidden="true">
          <div className="tape-track">
            {Array.from({ length: 2 }, (_, repeat) => (
              <span className="tape-run" key={repeat}>
                {["DREAM", "•", "DESIGN", "•", "MAKE", "•", "REPEAT", "•"].map((word, i) => <b key={`${repeat}-${i}`}>{word}</b>)}
              </span>
            ))}
          </div>
        </div>

        <section id="kit" className="kit reveal">
          <div className="kit-icon" aria-hidden="true">{starterKit.icon}</div>
          <div className="kit-copy">
            <p className="eyebrow">A good place to begin</p>
            <h2>{starterKit.name}</h2>
            <p>Scissors, measuring tape, pins, needles, thread and a sketchbook — your first creative toolkit, all in one.</p>
          </div>
          <div className="buy">
            <strong>{money(starterKit.price)}</strong>
            <button className="btn dark" onClick={() => add(starterKit)}>Add the kit <span aria-hidden="true">↗</span></button>
          </div>
          <span className="kit-mark" aria-hidden="true">01</span>
        </section>

        <section id="shop" className="shop-section">
          <div className="shop-heading reveal">
            <div>
              <p className="eyebrow"><span /> The good stuff</p>
              <h2>Tools for your<br /><em>next big idea.</em></h2>
            </div>
            <p className="shop-intro">The everyday essentials, chosen for the work you can&apos;t wait to make.</p>
          </div>
          <div className="filters reveal">
            <div className="category-list" aria-label="Filter by category">
              {categories.map((c) => (
                <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                type="search" placeholder="Find your tool" aria-label="Search products"
                value={search} onChange={(e) => setSearch(e.target.value)}
              />
            </label>
          </div>
          <div className="grid">
            {shown.map((p, index) => (
              <article className="product-card reveal" key={p.id} style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
                <div className={`photo photo-${(index % 4) + 1}`}>
                  <span className="product-category">{p.category}</span>
                  <span className="product-icon" aria-hidden="true">{p.icon}</span>
                  <span className="photo-index">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{p.name}</h3>
                    <span className="product-price">{money(p.price)}</span>
                  </div>
                  <button className="add-button" onClick={() => add(p)} aria-label={`Add ${p.name} to your bag`}>+</button>
                </div>
              </article>
            ))}
          </div>
          {shown.length === 0 && (
            <div className="empty-results">
              <span aria-hidden="true">⌕</span>
              <p>No tools found just yet.</p>
              <button onClick={() => { setSearch(""); setCategory("All"); }}>Clear your filters</button>
            </div>
          )}
        </section>

        <section className="closing-note reveal">
          <span aria-hidden="true">✳</span>
          <p>Big ideas start with the right little things.</p>
          <a href="#shop">Find your next tool <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">stitch<span>studio</span><i aria-hidden="true">.</i></a>
        <p>Made for the makers of tomorrow. <span>Sri Lanka</span></p>
        <a href="#shop">Back to the tools ↑</a>
      </footer>

      <div className={`toast${notice ? " toast-visible" : ""}`} role="status" aria-live="polite">
        <span aria-hidden="true">✓</span> {notice}
      </div>

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <aside onClick={(e) => e.stopPropagation()} aria-label="Shopping bag" role="dialog" aria-modal="true">
            <div className="cart-heading">
              <div><p className="eyebrow">Your picks</p><h2>Your bag <span>({count})</span></h2></div>
              <button className="close-button" onClick={() => setOpen(false)} aria-label="Close shopping bag">×</button>
            </div>
            {items.length === 0 && (
              <div className="cart-empty">
                <span aria-hidden="true">✳</span>
                <p>Your bag is waiting for a first idea.</p>
                <button className="btn dark" onClick={() => setOpen(false)}>Explore supplies</button>
              </div>
            )}
            {items.map((p) => (
              <div className="row line" key={p.id}>
                <span className="cart-item-icon" aria-hidden="true">{p.icon}</span>
                <span className="cart-item-name">{p.name}<small>{money(p.price)}</small></span>
                <span className="qty">
                  <button aria-label={`Remove one ${p.name}`} onClick={() => change(p.id, -1)}>−</button>
                  {cart[p.id]}
                  <button aria-label={`Add one ${p.name}`} onClick={() => change(p.id, 1)}>+</button>
                </span>
              </div>
            ))}
            {items.length > 0 && (
              <div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div>
            )}
            <p className="cart-footnote">Made for you to make something wonderful.</p>
          </aside>
        </div>
      )}
    </>
  );
}
