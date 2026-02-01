import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import GameGrid from "@/components/GameGrid";

export default function Home() {
  return (
    <div>
      <Nav />
      <main className=" mx-auto mt-24">
        <Hero />
        <GameGrid />
      </main>
    </div>
  );
}
