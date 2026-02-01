import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import aviator from "assets/aviator.webp";
import ganesha from "assets/ganesha.webp";
import rummy from "assets/rummy.webp";
import mahjong from "assets/mahjong.webp";
import mahjong2 from "assets/mahjong2.webp";
import ganesha_fortune from "assets/ganesha_fortune.webp";
import jackpot from "assets/jackpot.webp";
import boxing from "assets/boxing.webp";
import fortune3 from "assets/Fortune3.webp";
import fortune2 from "assets/fortune2.webp";
import buffalo from "assets/buffalo.webp";
import lucky from "assets/lucky.webp";
import crazy777 from "assets/crazy777.webp";
import teenpatti from "assets/teen.webp";
import money from "assets/money.webp";
import fortune from "assets/fortune.webp";
import cockFighting from "assets/image_1768312639782.webp";
import jackpot2 from "assets/photo-1596838132731-3301c3fd4317.webp";
import chicken from "assets/pg.webp";
import money2 from "assets/money2.webp";

// Casino Images
import evolutionImg from "assets/evolution.webp";
import tvbet from "assets/vtvbet.webp";
import xpg from "assets/xpg.webp";
import sexy from "assets/sexy.webp";
import microgaming from "assets/microgaming.webp";
import oriental from "assets/og.webp";
import ezugi from "assets/ezugi.webp";
import pragmatic from "assets/pragmatic.webp";

/* ---------------- DATA ---------------- */

const allGames = [
  { name: "Aviator", img: aviator },
  { name: "Rummy", img: rummy },
  { name: "Ganesha Gold", img: ganesha },
  { name: "Ganesha Fortune", img: ganesha_fortune },
  { name: "Money Coming", img: money },
  { name: "Jackpot Fishing", img: jackpot },
  { name: "Fortune Gem", img: fortune },
  { name: "Boxing King", img: boxing },
  { name: "Fortune Gem 3", img: fortune3 },
  { name: "Fortune Gem 2", img: fortune2 },
  { name: "Charge Buffalo", img: buffalo },
  { name: "Lucky Coming", img: lucky },
  { name: "Crazy 777", img: crazy777 },
  { name: "Teen Patti", img: teenpatti },
  { name: "Chicken Run ", img: chicken },
  { name: "Money Coming 2 ", img: money2 },
  { name: "Mahjong Ways", img: mahjong },
  { name: "Mahjong Ways 2", img: mahjong2 },
];

const casinoGames = [
  { name: "Evolution", img: evolutionImg },
  { name: "TVBET", img: tvbet },
  { name: "XPG", img: xpg },
  { name: "Sexy", img: sexy },
  { name: "Microgaming", img: microgaming },
  { name: "Oriental Game", img: oriental },
  { name: "Ezugi", img: ezugi },
  { name: "Pragmatic Play", img: pragmatic },
];

/* ---------------- UI PARTS ---------------- */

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

const StackedCarousel = ({
  games,
  isSquare = false,
}: {
  games: any[];
  isSquare?: boolean;
}) => {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % games.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [games.length, isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setIndex((prev) => (prev + 1) % games.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setIndex((prev) => (prev - 1 + games.length) % games.length);
  };

  const [dragX, setDragX] = useState(0);

  return (
    <div className="relative h-[500px] w-full flex items-center justify-center overflow-hidden group/carousel">
      {/* Manual Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-20 z-[70] p-3 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-white/10"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 md:right-20 z-[70] p-3 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-white/10"
      >
        <ChevronRight size={24} />
      </button>

      <motion.div
        className="relative w-full max-w-4xl h-full flex items-center justify-center touch-pan-y"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={1}
        onDrag={(_, info) => setDragX(info.offset.x)}
        onDragEnd={(_, info) => {
          setDragX(0);
          const threshold = 50;
          if (info.offset.x < -threshold) handleNext();
          else if (info.offset.x > threshold) handlePrev();
        }}
      >
        <AnimatePresence initial={false}>
          {games.map((game, i) => {
            const isCenter = i === index;
            const isPrev = i === (index - 1 + games.length) % games.length;
            const isNext = i === (index + 1) % games.length;
            const isFarPrev = i === (index - 2 + games.length) % games.length;
            const isFarNext = i === (index + 2) % games.length;

            let x = 0;
            let scale = 0.6;
            let opacity = 0;
            let zIndex = 0;
            let blur = "blur(10px)";

            if (isCenter) {
              x = dragX;
              scale = 1.1;
              opacity = 1;
              zIndex = 50;
              blur = "blur(0px)";
            } else if (isNext) {
              x = 180 + dragX * 0.5;
              scale = 0.9;
              opacity = 0.8;
              zIndex = 40;
              blur = `blur(${Math.max(0, 4 - Math.abs(dragX) / 50)}px)`;
            } else if (isPrev) {
              x = -180 + dragX * 0.5;
              scale = 0.9;
              opacity = 0.8;
              zIndex = 40;
              blur = `blur(${Math.max(0, 4 - Math.abs(dragX) / 50)}px)`;
            } else if (isFarNext) {
              x = 320 + dragX * 0.3;
              scale = 0.7;
              opacity = 0.4;
              zIndex = 30;
              blur = "blur(8px)";
            } else if (isFarPrev) {
              x = -320 + dragX * 0.3;
              scale = 0.7;
              opacity = 0.4;
              zIndex = 30;
              blur = "blur(8px)";
            }

            if (!isCenter && !isNext && !isPrev && !isFarNext && !isFarPrev)
              return null;

            return (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, scale: 0.5, x: 0 }}
                animate={{ x, scale, opacity, zIndex, filter: blur }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
                className={`absolute ${isSquare ? "w-[200px] aspect-square" : "w-[180px] md:w-[240px] aspect-[2/3]"} flex flex-col items-center cursor-pointer pointer-events-auto`}
                onClick={() => {
                  if (!isCenter) {
                    setIsAutoPlaying(false);
                    setIndex(i);
                  }
                }}
              >
                <div className="w-full h-full rounded-3xl overflow-hidden border-2 border-[#f3d382]/50 shadow-[0_0_30px_rgba(243,211,130,0.2)] bg-black">
                  <img
                    src={game.img}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    alt={game.name}
                  />
                </div>
                <div className="mt-4 text-center w-full pb-8">
                  <span
                    className={`font-black text-[#f3d382] uppercase drop-shadow-lg block ${isSquare ? "text-sm md:text-base" : "text-lg md:text-xl"}`}
                  >
                    {game.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

import logoBgaming from "assets/logos/bgaming.webp";
import logoCo9 from "assets/logos/co9.webp";
import logoHeart from "assets/logos/heart.webp";
import logoHexagon from "assets/logos/hexagon.webp";
import logoJdb from "assets/logos/jdb.webp";
import logoJili from "assets/logos/jili.webp";
import logoMicrop from "assets/logos/microp.webp";
import logoPg from "assets/logos/pg.webp";
import logoPlay from "assets/logos/play.webp";
import logoSpribe from "assets/logos/spribe.webp";
import logoStar from "assets/logos/star.webp";

const partnerLogos = [
  logoBgaming,
  logoCo9,
  logoHeart,
  logoHexagon,
  logoJdb,
  logoJili,
  logoMicrop,
  logoPg,
  logoPlay,
  logoSpribe,
  logoStar,
];

const InfiniteLogoCarousel = () => {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-16 items-center px-8"
        >
          {[
            ...partnerLogos,
            ...partnerLogos,
            ...partnerLogos,
            ...partnerLogos,
          ].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="Partner Logo"
              className="h-12 md:h-16 w-auto object-contain "
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

/* ---------------- MAIN ---------------- */

export default function GameGrid() {
  return (
    <section className="py-12  bg-[#0a0a0a] relative z-10">
      <div className="container mx-auto px-4 max-w-6xl space-y-24">
        {/* SPECIAL GAMES – TOP */}
        <div className="text-center">
          <SectionHeader title="Special Games" />
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border-2 border-red-500/50 group"
            >
              <img
                src={cockFighting}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                  Cock Fighting
                </h3>
                <span className="text-red-500 font-bold text-sm tracking-widest uppercase mt-1">
                  Live Arena • Bet Now
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border-2 border-yellow-500/50 group"
            >
              <img
                src={jackpot2}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                  Fishing Games
                </h3>
                <span className="text-yellow-500 font-bold text-sm tracking-widest uppercase mt-1">
                  Daily Jackpot • Play to Win
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* POPULAR GAMES - STACKED CAROUSEL */}
        <div className="text-center">
          <SectionHeader title="Popular Games" />
          <StackedCarousel games={allGames} isSquare={true} />
          <InfiniteLogoCarousel />
        </div>

        {/* LOGO CAROUSEL */}

        {/* PLAY CASINO - STACKED CAROUSEL */}
        <div className="text-center">
          <SectionHeader title="Play Casino" />
          <StackedCarousel games={casinoGames} />
        </div>
      </div>
    </section>
  );
}
