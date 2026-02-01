import { motion } from "framer-motion";
import { Gamepad2, Trophy, Rocket, Club, Zap, Dice5, Bird } from "lucide-react";

const categories = [
  { name: "Sports", icon: Trophy, color: "from-blue-500 to-cyan-500", desc: "9Wickets, LuckSports" },
  { name: "Slots", icon: Gamepad2, color: "from-purple-500 to-pink-500", desc: "JILI, PG Soft, Pragmatic" },
  { name: "Crash Games", icon: Rocket, color: "from-red-500 to-orange-500", desc: "AVIATOR, Spaceman" },
  { name: "Live Casino", icon: Dice5, color: "from-green-500 to-emerald-500", desc: "Evolution, Ezugi" },
  { name: "Card Games", icon: Club, color: "from-yellow-500 to-amber-500", desc: "Rummy, Teen Patti" },
  { name: "Specialty", icon: Bird, color: "from-indigo-500 to-violet-500", desc: "Cockfighting, Fish" },
];

export default function Categories() {
  return (
    <section className="py-20 relative z-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
              Explore <span className="text-primary">Categories</span>
            </h2>
            <p className="text-white/60 max-w-md">
              Find your favorite games from our wide selection of premium providers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-xl`} />
              
              <div className="relative bg-card border border-white/5 hover:border-white/10 p-6 rounded-2xl flex flex-col items-center text-center gap-4 h-full transition-all group-hover:bg-card/80">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg mb-2`}>
                  <cat.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{cat.name}</h3>
                  <p className="text-xs text-white/50">{cat.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
