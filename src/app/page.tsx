"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Camera,
  ChevronRight,
  Flame,
  Menu,
  MapPin,
  Phone,
  X,
  Salad,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Truck,
} from "lucide-react";

const brand = {
  name: "Flame & Crisp",
  tagline: "Premium fast food — crafted like fine dining.",
  phone: "+92 300 0000000",
  address: "Gulberg, Lahore",
};

const images = {
  hero: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1800&q=80",
  burger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
  fries:
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=80",
  chicken:
    "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=1400&q=80",
  dessert:
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=80",
  dining:
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80",
};

const featured = [
  {
    name: "Smoky Truffle Burger",
    desc: "Angus-style patty, truffle aioli, aged cheddar, toasted brioche.",
    price: "Rs 1290",
    img: images.burger,
    badge: "Signature",
  },
  {
    name: "Golden Sea-Salt Fries",
    desc: "Double-fried, rosemary salt, parmesan snow.",
    price: "Rs 590",
    img: images.fries,
    badge: "Best seller",
  },
  {
    name: "Crisp Fire Chicken",
    desc: "Buttermilk crunch, house heat glaze, pickles, slaw.",
    price: "Rs 1090",
    img: images.chicken,
    badge: "Spicy",
  },
];

const reviews = [
  {
    name: "Ayesha K.",
    quote:
      "It tastes premium. The burger is juicy, the fries are unreal. Packaging is top-tier.",
    rating: 5,
  },
  {
    name: "Hamza R.",
    quote:
      "Fast delivery, perfect crunch, and the sauce balance is chef-level. Easily my new go-to.",
    rating: 5,
  },
  {
    name: "Sara M.",
    quote:
      "Feels like a boutique restaurant but at fast-food speed. The vibe is luxurious.",
    rating: 5,
  },
];

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>;
}

function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={[
        "fixed inset-0 z-[90]",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div
        className={[
          "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <div
        className={[
          "absolute right-0 top-0 flex h-full w-[86vw] max-w-sm flex-col border-l border-white/10 bg-[#07070A] shadow-[0_40px_120px_-55px_rgba(0,0,0,0.9)] transition-transform",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="relative flex items-center justify-between p-4 pr-16">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-black">
              <Flame className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-semibold tracking-tight">
                {brand.name}
              </div>
              <div className="truncate text-xs text-white/60 sm:block">
                {brand.tagline}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white shadow-lg backdrop-blur"
            aria-label="Close menu"
          >
            <X className="h-5 w-5 text-white" strokeWidth={2.4} />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-2">
            {[
              { href: "#menu", label: "Menu" },
              { href: "#gallery", label: "Gallery" },
              { href: "#reviews", label: "Reviews" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/90"
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 text-white/60" />
              </a>
            ))}
          </div>

          <a
            href="#location"
            onClick={onClose}
            className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold text-white/90"
          >
            <span>Location</span>
            <ChevronRight className="h-4 w-4 text-white/60" />
          </a>

        </div>

        <div className="p-4 pt-0">
          <div className="mb-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/75">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-300" />
              <span className="font-semibold text-white/90">{brand.address}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-300" />
              <span>{brand.phone}</span>
            </div>
          </div>
          <a
            href="#order"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-semibold text-black"
          >
            Order now <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Pill({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-medium leading-tight text-white/90 backdrop-blur sm:w-auto sm:gap-2 sm:px-3 sm:py-1 sm:text-xs">
      <span className="text-amber-300">{icon}</span>
      <span className="text-center">{children}</span>
    </div>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function RotatingText({
  items,
  typeMs = 70,
  holdMs = 950,
}: {
  items: string[];
  typeMs?: number;
  holdMs?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const word = items[idx];
    if (visibleChars < word.length) {
      const t = window.setTimeout(() => {
        setVisibleChars((v) => v + 1);
      }, typeMs);
      return () => window.clearTimeout(t);
    }

    const hold = window.setTimeout(() => {
      setIdx((v) => (v + 1) % items.length);
      setVisibleChars(0);
    }, holdMs);
    return () => window.clearTimeout(hold);
  }, [idx, visibleChars, items, typeMs, holdMs]);

  return (
    <span className="inline-block min-w-[7ch] whitespace-nowrap bg-gradient-to-r from-amber-300 via-orange-400 to-rose-300 bg-clip-text text-transparent">
      {items[idx].slice(0, visibleChars)}
    </span>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [hotIdx, setHotIdx] = useState(0);

  const heroBadges = useMemo(
    () => [
      {
        label: "Premium taste",
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        label: "Fresh & hygienic",
        icon: <ShieldCheck className="h-4 w-4" />,
      },
      {
        label: "25–35 min avg",
        icon: <Timer className="h-4 w-4" />,
      },
    ],
    [],
  );

  const hotItems = useMemo(
    () => [
      {
        title: "Smoky Truffle Burger",
        detail: "Rs 1290 • Bestseller",
        img: images.burger,
      },
      {
        title: "Crisp Fire Chicken",
        detail: "Rs 1090 • Spicy pick",
        img: images.chicken,
      },
      {
        title: "Choco Sprinkle Dessert",
        detail: "Rs 690 • Sweet ending",
        img: images.dessert,
      },
    ],
    [],
  );

  const fadeUp = (delay = 0) => ({
    initial: false,
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay,
    },
  });

  const hoverLift = {
    whileHover: reduceMotion ? {} : { y: -2, scale: 1.01 },
    whileTap: reduceMotion ? {} : { scale: 0.985 },
  };

  useEffect(() => {
    const t = window.setInterval(() => {
      setHotIdx((v) => (v + 1) % hotItems.length);
    }, 2400);
    return () => window.clearInterval(t);
  }, [hotItems.length]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#07070A] text-white">
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-black shadow-[0_10px_30px_-12px_rgba(245,158,11,0.6)]">
                <Flame className="h-5 w-5" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="truncate font-semibold tracking-tight">
                  {brand.name}
                </div>
                <div className="hidden truncate text-xs text-white/60 sm:block">
                  {brand.tagline}
                </div>
              </div>
            </div>

            <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
              <a className="hover:text-white" href="#menu">
                Menu
              </a>
              <a className="hover:text-white" href="#gallery">
                Gallery
              </a>
              <a className="hover:text-white" href="#reviews">
                Reviews
              </a>
              <a className="hover:text-white" href="#location">
                Location
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative z-[95] inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/90 md:hidden"
                aria-label="Open menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileNavOpen(true);
                }}
              >
                <Menu className="h-5 w-5" />
              </button>
              <motion.a
                {...hoverLift}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-sm font-semibold text-black shadow-[0_16px_40px_-18px_rgba(245,158,11,0.8)] transition hover:brightness-110"
                href="#order"
              >
                <span className="hidden sm:inline">Order now</span>
                <span className="sm:hidden">Order</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.hero}
            alt="Premium burger and fast food photography"
            fill
            priority
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#07070A]" />
        </div>

        <Container>
          <div className="relative grid h-[calc(100svh-4rem)] items-stretch gap-4 py-0 sm:min-h-0 sm:h-auto sm:py-14 md:min-h-[calc(100vh-4rem)] md:grid-cols-2 md:py-10 lg:gap-12 lg:py-14">
            <div className="flex h-full flex-col justify-between gap-4 py-4 sm:block sm:h-auto sm:py-0 lg:justify-between lg:gap-0">
              <motion.div
                {...fadeUp(0)}
                className="-mx-2 px-2 pt-1 sm:mx-0 sm:px-0 sm:py-0"
              >
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
                  {heroBadges.map((b) => (
                    <div key={b.label} className="min-w-0">
                      <Pill icon={b.icon}>{b.label}</Pill>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                <motion.h1
                  {...fadeUp(0.08)}
                  className="max-w-[16ch] font-[var(--font-display)] text-[1.92rem] font-semibold leading-[1.06] tracking-tight sm:max-w-none sm:text-5xl lg:text-6xl"
                >
                  Premium fast food,{" "}
                  <span className="inline-flex items-baseline whitespace-nowrap">
                    built for&nbsp;
                    <RotatingText items={["crave", "speed", "wow", "quality"]} />.
                  </span>
                </motion.h1>

                <motion.p
                  {...fadeUp(0.16)}
                  className="max-w-xl text-[15px] leading-6 text-white/75 sm:text-lg sm:leading-7"
                >
                  Crisp, bold, and clean — premium taste with fast delivery.
                </motion.p>

                <motion.div
                  {...fadeUp(0.2)}
                  className="grid gap-3 sm:hidden"
                >
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm backdrop-blur">
                    <div className="flex items-center gap-2 text-white/80">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-white/90">4.9</span>
                      <span className="text-white/55">(2,100+)</span>
                    </div>
                    <span className="text-xs text-white/60">Top rated</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm backdrop-blur">
                    <div className="flex items-center gap-2 text-white/80">
                      <Truck className="h-4 w-4 text-amber-300" />
                      <span className="font-semibold text-white/90">Free delivery</span>
                    </div>
                    <span className="text-xs text-white/60">Over Rs 2500</span>
                  </div>
                </motion.div>

                <motion.div
                  {...fadeUp(0.22)}
                  className="relative h-[72px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur sm:h-[76px] sm:max-w-md"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={hotItems[hotIdx].title}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -24, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full items-center gap-3"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-14 sm:w-14">
                        <Image
                          src={hotItems[hotIdx].img}
                          alt={hotItems[hotIdx].title}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-white/90 sm:text-base">
                          {hotItems[hotIdx].title}
                        </div>
                        <div className="text-xs text-white/60 sm:text-sm">
                          {hotItems[hotIdx].detail}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/25 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/25 to-transparent" />
                </motion.div>
              </div>
              
              <motion.div
                {...fadeUp(0.24)}
                className="mt-2 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:items-center"
              >
                <motion.a
                  {...hoverLift}
                  id="order"
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-base font-semibold text-black shadow-[0_20px_55px_-25px_rgba(245,158,11,0.95)] transition hover:brightness-110 sm:text-sm"
                >
                  Explore menu <ArrowRight className="h-4 w-4" />
                </motion.a>
              </motion.div>

              <motion.div
                {...fadeUp(0.32)}
                className="hidden lg:mt-[70px] lg:grid lg:grid-cols-3 lg:gap-3"
              >
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/75 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-300" />
                    <span>Free delivery</span>
                  </div>
                  <div className="mt-1 text-xs text-white/55">Over Rs 2500</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur">
                  <div className="text-xs text-white/60">Average rating</div>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars count={5} />
                    <div className="text-sm font-semibold">4.9</div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/70 backdrop-blur">
                  <span className="text-white/90 font-semibold">Open</span> •
                  12:00 PM – 2:00 AM
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: [0, -4, 0] }
              }
              transition={
                reduceMotion
                  ? { duration: 0.7, delay: 0.12 }
                  : {
                      opacity: { duration: 0.7, delay: 0.12 },
                      scale: { duration: 0.7, delay: 0.12 },
                      y: {
                        duration: 4.2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      },
                    }
              }
              className="relative mx-auto hidden w-full max-w-md md:block md:max-w-none"
            >
              <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-rose-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_40px_120px_-55px_rgba(0,0,0,0.9)]">
                <div className="relative h-[300px] sm:h-[360px] md:h-[420px] lg:h-[520px]">
                  <Image
                    src={images.dining}
                    alt="Premium restaurant ambience"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 hidden gap-3 sm:grid sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <Salad className="h-4 w-4 text-amber-300" />
                        Fresh ingredients
                      </div>
                      <div className="mt-1 text-xs leading-5 text-white/70">
                        Daily-prepped sauces, crisp produce, premium oils.
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <Flame className="h-4 w-4 text-amber-300" />
                        Real flame finish
                      </div>
                      <div className="mt-1 text-xs leading-5 text-white/70">
                        Sear, smoke, and crunch — the trio that wins hearts.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Featured menu */}
      <section id="menu" className="py-14 sm:py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-widest text-amber-300/90">
                SIGNATURE PICKS
              </div>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                Crafted to look premium — built to taste unforgettable
              </h2>
              <p className="mt-3 text-white/70">
                Clean plating, premium ingredients, and an elevated brand vibe — so
                your client is impressed instantly.
              </p>
            </div>
            <a
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 md:self-auto"
              href="#order"
            >
              Order on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((item, idx) => (
              <motion.article
                key={item.name}
                initial={false}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.05 * idx }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -inset-20 bg-gradient-to-br from-amber-400/10 via-orange-500/5 to-rose-500/5 blur-2xl" />
                </div>
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur">
                      {item.badge}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-white/70">
                          {item.desc}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-2xl bg-white/10 px-3 py-2 text-sm font-semibold">
                        {item.price}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs text-white/70">
                        <Timer className="h-4 w-4 text-amber-300" /> 18–25 min
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs text-white/70">
                        <ShieldCheck className="h-4 w-4 text-amber-300" /> Sealed
                        pack
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-14 sm:py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold tracking-widest text-amber-300/90">
                GALLERY
              </div>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                High-end visuals that sell the brand
              </h2>
              <p className="mt-3 max-w-2xl text-white/70">
                Images are used from high-quality stock photography (Unsplash) —
                perfect for a first impression demo.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            <div className="grid gap-5 md:col-span-7">
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={images.burger}
                    alt="Burger close-up"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/8 via-white/5 to-white/3 p-6 md:p-7">
                <div className="text-xs font-semibold tracking-widest text-amber-300/90">
                  BRAND NOTE
                </div>
                <h3 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white">
                  Built to look modern. Built to sell fast.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                  Sleek visuals, confident copy, and premium food styling designed
                  to impress customers in the first 3 seconds.
                </p>
              </div>
            </div>
            <div className="grid gap-5 md:col-span-5">
              {[
                { src: images.fries, alt: "Crispy fries" },
                { src: images.dessert, alt: "Dessert" },
              ].map((g) => (
                <div
                  key={g.src}
                  className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5"
                >
                  <div className="relative aspect-[16/11]">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-14 sm:py-16 md:py-20">
        <Container>
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/6 via-white/4 to-white/3 p-7 md:p-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs font-semibold tracking-widest text-amber-300/90">
                  SOCIAL PROOF
                </div>
                <h2 className="mt-2 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                  Loved for taste. Remembered for vibe.
                </h2>
                <p className="mt-3 max-w-2xl text-white/70">
                  Premium brands win with trust — here’s what people say after the
                  first bite.
                </p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/75">
                <Camera className="h-4 w-4 text-amber-300" />
                <span className="font-medium text-white/90">@flameandcrisp</span>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {reviews.map((r, idx) => (
                <motion.div
                  key={r.name}
                  initial={false}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.05 * idx }}
                  className="rounded-[28px] border border-white/10 bg-black/25 p-6"
                >
                  <Stars count={r.rating} />
                  <p className="mt-4 text-sm leading-6 text-white/75">
                    “{r.quote}”
                  </p>
                  <div className="mt-5 text-sm font-semibold">{r.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Location / Footer */}
      <section id="location" className="py-14 sm:py-16 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 md:p-10">
              <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight">
                Visit us — or get it delivered.
              </h2>
              <p className="mt-3 text-white/70">
                Quick pickup, premium packaging, and a consistent brand experience.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-amber-300" />
                  <div>
                    <div className="text-sm font-semibold">Address</div>
                    <div className="text-sm text-white/70">{brand.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <Phone className="mt-0.5 h-5 w-5 text-amber-300" />
                  <div>
                    <div className="text-sm font-semibold">Phone</div>
                    <div className="text-sm text-white/70">{brand.phone}</div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110"
                  href="#menu"
                >
                  Build my order <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                  href="#reviews"
                >
                  See reviews <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
              <div className="absolute -inset-20 bg-gradient-to-br from-amber-400/15 via-orange-500/10 to-rose-500/10 blur-2xl" />
              <div className="relative grid h-full place-items-center p-7 text-center sm:p-10">
                <div className="mx-auto max-w-md">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-semibold text-white/80">
                    <Sparkles className="h-4 w-4 text-amber-300" /> Premium brand
                    ready
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight">
                    Ready to impress on first glance.
                  </h3>
                  <p className="mt-3 text-white/70">
                    This homepage is designed for a luxury fast-food client pitch —
                    bold hero, premium cards, and clean typography.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                      href="#order"
                    >
                      Get a quote <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                      href="#gallery"
                    >
                      View gallery <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="mt-10 rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.05] to-white/[0.03] p-6 text-sm text-white/60 md:p-8">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <div className="text-base font-semibold text-white/90">
                  {brand.name}
                </div>
                <div className="mt-1 text-white/55">
                  Premium fast food — crafted like fine dining.
                </div>
                <div className="mt-3 text-white/50">
                  © {new Date().getFullYear()} {brand.name}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a className="transition hover:text-white" href="#menu">
                  Menu
                </a>
                <a className="transition hover:text-white" href="#gallery">
                  Gallery
                </a>
                <a className="transition hover:text-white" href="#reviews">
                  Reviews
                </a>
                <a className="transition hover:text-white" href="#location">
                  Location
                </a>
              </div>

              <div className="space-y-2 text-white/65">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-300" />
                  <span>{brand.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-amber-300" />
                  <span>{brand.phone}</span>
                </div>
              </div>
            </div>
          </footer>
        </Container>
      </section>
    </main>
  );
}
