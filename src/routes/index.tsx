import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero from "@/assets/bf-hero.jpg";
import tv from "@/assets/bf-tv.jpg";
import laptop from "@/assets/bf-laptop.jpg";
import headphones from "@/assets/bf-headphones.jpg";
import phone from "@/assets/bf-phone.jpg";
import console_ from "@/assets/bf-console.jpg";
import watch from "@/assets/bf-watch.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Best Buy Black Friday — Doorbusters Up to 60% Off" },
      { name: "description", content: "The biggest Black Friday deals of the year on TVs, laptops, headphones, phones and more. Limited stock. Members get early access." },
      { property: "og:title", content: "Best Buy Black Friday — Doorbusters Up to 60% Off" },
      { property: "og:description", content: "Doorbuster deals on the biggest tech of the year." },
    ],
  }),
  component: Index,
});

const deals = [
  { name: "75\" 4K OLED Smart TV", was: 1799, now: 899, tag: "SAVE $900", img: tv },
  { name: "Gaming Laptop RTX 4070", was: 1499, now: 999, tag: "DOORBUSTER", img: laptop },
  { name: "Wireless Noise-Cancel Headphones", was: 399, now: 179, tag: "55% OFF", img: headphones },
  { name: "Flagship 5G Smartphone", was: 1099, now: 699, tag: "SAVE $400", img: phone },
  { name: "Next-Gen Gaming Console Bundle", was: 599, now: 449, tag: "BUNDLE", img: console_ },
  { name: "Smartwatch GPS + Cellular", was: 429, now: 249, tag: "HOT DEAL", img: watch },
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s };
}

function Index() {
  const target = new Date("2026-11-28T00:00:00");
  const { d, h, m, s } = useCountdown(target);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />

      {/* Top ticker */}
      <div className="stripe-bg h-3" />
      <div className="bg-primary text-primary-foreground py-2 overflow-hidden border-y-2 border-foreground">
        <div className="flex gap-12 whitespace-nowrap animate-[scroll_30s_linear_infinite] font-display text-sm tracking-widest">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>★ DOORBUSTERS LIVE ★ FREE SHIPPING $35+ ★ MEMBERS GET EARLY ACCESS ★ PRICE MATCH GUARANTEE</span>
          ))}
        </div>
        <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      </div>

      {/* Nav */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground font-display text-2xl px-3 py-1 leading-none">BEST<br/>BUY</div>
            <span className="font-display text-xl tracking-wide hidden sm:block">BLACK FRIDAY '26</span>
          </div>
          <nav className="hidden md:flex gap-6 font-bold text-sm uppercase tracking-wider">
            <a href="#deals" className="hover:text-primary transition">Deals</a>
            <a href="#doorbusters" className="hover:text-primary transition">Doorbusters</a>
            <a href="#categories" className="hover:text-primary transition">Shop</a>
            <a href="#members" className="hover:text-primary transition">Members</a>
          </nav>
          <button className="bg-accent text-accent-foreground font-display tracking-wider px-5 py-2 hover:scale-105 transition">SHOP NOW</button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src={hero} alt="Black Friday electronics" width={1920} height={1080} className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="inline-block bg-accent text-accent-foreground px-4 py-1 font-bold text-xs tracking-[0.3em] mb-6">
            ▸ NOV 28 ONE NIGHT ONLY
          </div>
          <h1 className="font-display text-[18vw] md:text-[12rem] leading-[0.85] uppercase">
            Black<br/>
            <span className="text-primary">Friday</span><br/>
            <span className="text-accent">Mayhem.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            The lowest prices of the year on TVs, laptops, audio, gaming & more.
            When they're gone, they're gone.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="bg-primary text-primary-foreground font-display text-xl px-8 py-4 tracking-wider hover:bg-foreground transition">
              SHOP DOORBUSTERS →
            </button>
            <button className="border-2 border-foreground text-foreground font-display text-xl px-8 py-4 tracking-wider hover:bg-foreground hover:text-background transition">
              VIEW THE AD
            </button>
          </div>

          {/* Countdown */}
          <div className="mt-14 flex gap-4 md:gap-8">
            {[{l:"DAYS",v:d},{l:"HRS",v:h},{l:"MIN",v:m},{l:"SEC",v:s}].map(t => (
              <div key={t.l} className="text-center">
                <div className="bg-card border border-border px-4 md:px-6 py-3 md:py-4 font-display text-4xl md:text-6xl text-primary tabular-nums">
                  {String(t.v).padStart(2,"0")}
                </div>
                <div className="text-xs font-bold tracking-widest mt-2 text-muted-foreground">{t.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="stripe-bg h-3" />
      </section>

      {/* Doorbusters */}
      <section id="doorbusters" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-accent font-bold text-sm tracking-[0.3em] mb-2">⚡ LIMITED STOCK</div>
              <h2 className="font-display text-6xl md:text-8xl uppercase">Doorbusters</h2>
            </div>
              <p className="text-muted-foreground max-w-md">Once they're sold out, that's it. Set your alarm — these go live at midnight.</p>
          </div>

          <div id="deals" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal, i) => {
              const pct = Math.round((1 - deal.now / deal.was) * 100);
              return (
                <article key={i} className="group relative bg-card border border-border hover:border-primary transition overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground font-display tracking-wider px-3 py-1 text-sm">
                    {deal.tag}
                  </div>
                  <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground font-display text-2xl px-3 py-1 leading-none">
                    -{pct}%
                  </div>
                  <div className="aspect-square bg-background overflow-hidden">
                    <img src={deal.img} alt={deal.name} width={800} height={800} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  </div>
                  <div className="p-6 border-t border-border">
                    <h3 className="font-bold text-lg mb-3 min-h-[3.5rem]">{deal.name}</h3>
                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="font-display text-4xl text-primary">${deal.now}</span>
                      <span className="price-strike text-muted-foreground">${deal.was}</span>
                    </div>
                    <button className="w-full bg-foreground text-background font-display tracking-wider py-3 hover:bg-primary hover:text-primary-foreground transition">
                      ADD TO CART
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-card py-20 px-6 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-12">
            Save Big On <span className="text-primary">Everything.</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {n:"TVs & Home Theater", s:"Up to $1,200 off"},
              {n:"Laptops & Computers", s:"Save up to 50%"},
              {n:"Headphones & Audio", s:"From $29.99"},
              {n:"Gaming", s:"Console bundles"},
              {n:"Smartphones", s:"$400 off w/ trade"},
              {n:"Major Appliances", s:"Up to 40% off"},
              {n:"Smart Home", s:"Buy 2, save 30%"},
              {n:"Cameras & Drones", s:"Lowest prices ever"},
            ].map((c, i) => (
              <a key={i} href="#"
                className="group block p-6 bg-background border border-border hover:bg-primary hover:text-primary-foreground transition">
                <div className="font-display text-2xl uppercase leading-tight">{c.n}</div>
                <div className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/80">{c.s}</div>
                <div className="mt-6 font-bold text-sm tracking-widest">SHOP →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Members CTA */}
      <section id="members" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-primary text-primary-foreground px-3 py-1 font-bold text-xs tracking-[0.3em] mb-4">
              MY BEST BUY PLUS™
            </div>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-none">
              Members<br/>shop <span className="text-accent">first.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-md">
              Get 24-hour early access to every doorbuster, free 2-day shipping,
              and an extended 60-day return window.
            </p>
            <button className="mt-8 bg-accent text-accent-foreground font-display text-xl px-8 py-4 tracking-wider hover:scale-105 transition">
              JOIN FOR $49/YR →
            </button>
          </div>
          <div className="relative aspect-square stripe-bg p-8">
            <div className="absolute inset-8 bg-background flex flex-col items-center justify-center text-center p-6">
              <div className="font-display text-[8rem] md:text-[12rem] leading-none text-primary">60%</div>
              <div className="font-display text-2xl uppercase tracking-widest">Max Savings</div>
              <div className="mt-2 text-muted-foreground text-sm">Across 2,000+ products</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom stripe */}
      <div className="stripe-bg h-3" />
      <footer className="bg-card py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground font-display text-2xl px-3 py-1 leading-none">BEST<br/>BUY</div>
            <span className="text-muted-foreground text-sm">© 2026 Black Friday Ad. While supplies last.</span>
          </div>
          <div className="flex gap-6 text-sm font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-primary">Stores</a>
            <a href="#" className="hover:text-primary">Support</a>
            <a href="#" className="hover:text-primary">Order Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
