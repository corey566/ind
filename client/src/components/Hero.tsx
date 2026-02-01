import { motion, useMotionValue } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dashboardImg from "assets/photo_18_2026-01-13_13-05-01_1768293020864.webp";
import sabaImg from "assets/saba.webp";
import btiImg from "assets/bti.webp";
import betby from "assets/betby.webp";
import lucky from "assets/luckys.webp";
import btiAltImg from "assets/wicjets.webp";
// Sports Images
import wpl2026 from "assets/promo/wpl.webp";
import t20match from "assets/promo/t20.webp";
import ipl2026 from "assets/promo/ipl2026.webp";
import ranji from "assets/promo/ranji.webp";

const sportsGames = [
  {
    name: "WPL 2026",
    sub: "WOMEN'S CRICKET",
    img: wpl2026,
    color: "border-purple-500/50",
  },
  {
    name: "T20 MATCH",
    sub: "LIVE ACTION",
    img: t20match,
    color: "border-blue-500/50",
  },
  {
    name: "IPL 2026",
    sub: "LIVE BETTING",
    img: ipl2026,
    color: "border-orange-500/50",
  },
  {
    name: "RANJI",
    sub: "INSTANT WIN !!",
    img: ranji,
    color: "border-green-500/50",
  },
];

const isMobile =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches;
const SectionHeader = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center mb-8">
    <div className="flex items-center gap-4 mb-2">
      <div className="w-8 h-[2px] bg-gradient-to-r from-transparent to-yellow-500" />
      <div className="rotate-45 w-2 h-2 bg-yellow-500" />
      <h2 className="text-2xl md:text-4xl font-black text-[#f3d382] uppercase tracking-tighter">
        {title}
      </h2>
      <div className="rotate-45 w-2 h-2 bg-yellow-500" />
      <div className="w-8 h-[2px] bg-gradient-to-l from-transparent to-yellow-500" />
    </div>
    <div className="w-12 h-1 bg-yellow-500/50 rounded-full" />
  </div>
);
function CardStack({ items }: { items: any[] }) {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const dragX = useMotionValue(0);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length, isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setIndex((prev) => (prev + 1) % items.length);
    // Resume autoplay after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
    // Resume autoplay after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
      <motion.div
        className="relative w-full max-w-[216px] h-[450px] mx-auto flex items-center justify-center group/stack touch-pan-y"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={1}
        onDrag={(_, info) => dragX.set(info.offset.x)}
        onDragEnd={(_, info) => {
          dragX.set(0);
          const threshold = 50;
          if (info.offset.x < -threshold) handleNext();
          else if (info.offset.x > threshold) handlePrev();
        }}
      >
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-[-40px] z-[70] p-2 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover/stack:opacity-100 transition-opacity hover:bg-white/10"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-[-40px] z-[70] p-2 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover/stack:opacity-100 transition-opacity hover:bg-white/10"
        >
          <ChevronRight size={20} />
        </button>

        {items.map((item, i) => {
          const isFront = i === index;
          const isNext = i === (index + 1) % items.length;
          const isPrev = i === (index - 1 + items.length) % items.length;

          if (!isFront && !isNext && !isPrev) return null;

          let position = "hidden";
          if (isFront) position = "front";
          else if (isNext) position = "right";
          else if (isPrev) position = "left";

          const variants = {
            front: {
              scale: 1,
              x: 0,
              zIndex: 30,
              opacity: 1,
              filter: "brightness(1) blur(0px)",
            },
            right: {
              scale: 0.85,
              x: 120,
              zIndex: 20,
              opacity: 0.5,
              filter: isMobile ? "none" : "brightness(0.6) blur(2px)",
            },
            left: {
              scale: 0.85,
              x: -120,
              zIndex: 20,
              opacity: 0.5,
              filter: isMobile ? "none" : "brightness(0.6) blur(2px)",
            },
            hidden: {
              scale: 0.5,
              x: 0,
              zIndex: 10,
              opacity: 0,
              filter: "brightness(0) blur(10px)",
            },
          };

          return (
            <motion.div
              key={item.name}
              initial="hidden"
              animate={position}
              variants={variants}
              transition={{
                duration: isMobile ? 0.45 : 0.8,
                ease: "easeOut",
              }}
              className="absolute w-full flex flex-col items-center cursor-pointer pointer-events-auto z-[60] will-change-transform transform-gpu"
              onClick={() => {
                if (!isFront) {
                  setIsAutoPlaying(false);
                  setIndex(i);
                }
              }}
            >
              <div className="w-full aspect-[725/1280] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black will-change-transform transform-gpu">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
              <div className="mt-4 text-center w-full pb-4">
                <span className="text-lg md:text-xl font-black text-white uppercase tracking-[0.2em] drop-shadow-lg block">
                  {item.name}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="relative pt-20 flex flex-col items-center  min-h-screen cursor-pointer select-none ">
      {/* Dynamic background with glowing elements like reference */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute inset-0 " />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px] animate-pulse-slow" />
      </div>

      <div className="container relative mx-auto px-4 flex flex-col items-center z-10 max-w-6xl py-4 space-y-6">
        {/* Promotional Headers */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2 mb-4"
        >
          <div className="flex flex-col items-center">
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-orange-600 ">
              <span className="text-white">IND NO1:</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-orange-500 ">
                India's #1 Most Trusted Gaming & Betting Website.
              </span>
            </h1>
            <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-orange-600 drop-shadow-[0_2px_10px_rgba(250,204,21,0.5)] mt-1"></h1>
          </div>
        </motion.div>

        {/* Dashboard Mockup - Refined with Phone Frame and Floating Widgets */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-4xl pt-4 flex justify-center"
        >
          <div className="relative group w-[95%] md:w-full max-w-[800px]">
            {/* Phone Frame around Landscape Dashboard */}
            <div className="relative rounded-[2 rem] md:rounded-[2 rem] border-[2px] md:border-[6px] border-[#1a1a1a] bg-black overflow-hidden shadow-[0_0_80px_rgba(250,108,24,0.3)] aspect-[1280/656] transition-all duration-700 hover:rotate-1">
              <img
                src={dashboardImg}
                alt="IND NO1 Dashboard"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-center px-4"
            >
              <h2 className="text-xl md:text-3xl uppercase italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-orange-600 ">
                100% SPORTS WELCOME BONUS
              </h2>
              <br></br>
              <p className="text-lg md:text-2xl uppercase italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-orange-600">
                100% SLOTS & CRASH GAMES WELCOME BONUS • INSTANT BONUS
              </p>
            </motion.div>

            {/* Floating Widgets - Mirroring Reference style */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -right-2 -top-6 md:-right-8 md:-top-3 z-20"
            >
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 md:p-6 rounded-xl md:rounded-3xl shadow-2xl border border-white/20">
                <span className="block text-xl md:text-4xl font-black text-white drop-shadow-md leading-none text-center">
                  50%
                </span>
                <span className="text-[8px] md:text-xs font-black text-white/90 uppercase tracking-tighter text-center block">
                  CASHBACK
                </span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute -left-2 bottom-2 md:-left-12 md:bottom-12 z-20"
            ></motion.div>
          </div>
        </motion.div>

        {/* Promo Bar Below Image */}
        <div className="w-full max-w-4xl bg-gradient-to-r from-red-600/20 via-orange-500/20 to-red-600/20 backdrop-blur-md border-y border-white/10 py-4 px-4 rounded-xl">
          <div className="grid grid-cols-1 md:flex md:flex-wrap justify-center items-center gap-4 md:gap-8 text-center">
            <div className="flex flex-col">
              <span className="text-primary font-black text-base md:text-lg uppercase tracking-tighter">
                100% RISK-FREE
              </span>
              <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest">
                FIRST BET ON AVIATOR
              </span>
            </div>
            <div className="w-full h-px md:w-px md:h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-primary font-black text-base md:text-lg uppercase tracking-tighter">
                100% RISK-FREE
              </span>
              <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest">
                FIRST BET ON CRICKET
              </span>
            </div>
            <div className="w-full h-px md:w-px md:h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-yellow-400 font-black text-base md:text-lg uppercase tracking-tighter">
                Refer a Friend
              </span>
              <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest">
                Get an 8% High Deposit Bonus!
              </span>
            </div>
          </div>
        </div>
        {/* SPORTS SECTION */}
        <div className="text-center">
          <SectionHeader title="Cricket Betting" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {sportsGames.map((game) => (
              <motion.div
                key={game.name}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative rounded-3xl overflow-hidden border-2 ${game.color} group cursor-pointer bg-zinc-900 shadow-xl shadow-black/50`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={game.img}
                    alt={game.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 bg-gradient-to-b from-transparent to-black/80">
                  <h3 className="text-xl font-black text-white italic tracking-tighter">
                    {game.name}
                  </h3>
                  <p className="text-xs font-bold text-zinc-400 tracking-widest uppercase">
                    {game.sub}
                  </p>
                </div>
                <div className="absolute inset-0 bg-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sports & iGaming Partners Section */}
        <div className="w-full max-w-5xl space-y-8 pt-12 md:pt-4 px-4 md:px-6 overflow-hidden">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-8 h-[2px] bg-gradient-to-r from-transparent to-yellow-500" />
              <div className="rotate-45 w-1.5 h-1.5 bg-yellow-500" />
              <h2 className="text-2xl md:text-3xl font-black text-[#f3d382] uppercase tracking-[0.2em]">
                Sports
              </h2>
              <div className="rotate-45 w-1.5 h-1.5 bg-yellow-500" />
              <div className="w-8 h-[2px] bg-gradient-to-l from-transparent to-yellow-500" />
            </div>
          </div>

          <div className="relative h-[560px] md:h-[405px] w-full flex items-center justify-center perspective-1000 mt-12 md:mt-16 overflow-visible">
            <CardStack
              items={[
                { img: sabaImg, name: "SABA Sports" },
                { img: btiAltImg, name: "9 Wickets" },
                { img: btiImg, name: "BTI Sports" },
                { img: betby, name: "BetBy" },
                { img: lucky, name: "Lucky Sports" },
              ]}
            />
          </div>
        </div>

        {/* Campaign Banners */}
      </div>
    </div>
  );
}
