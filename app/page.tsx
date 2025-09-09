import ParticlesBackground from "@/components/ParticlesBackground";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { mikhak } from "@/public/mikhak";
export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <ParticlesBackground />
      <Header />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
        <Hero />
      </div>
    </main>
  );
}
