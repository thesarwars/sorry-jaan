import Hero from "@/components/Hero";
import HerPortrait from "@/components/HerPortrait";
import Confessions from "@/components/Confessions";
import Promises from "@/components/Promises";
import MemoryFrame from "@/components/MemoryFrame";
import ForgiveMe from "@/components/ForgiveMe";
import Closing from "@/components/Closing";
import Petals from "@/components/Petals";
import ScrollProgress from "@/components/ScrollProgress";
import MusicToggle from "@/components/MusicToggle";

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Petals />
      <MusicToggle />

      <main className="relative">
        <Hero />
        <HerPortrait />
        <Confessions />
        <Promises />
        <MemoryFrame />
        <ForgiveMe />
        <Closing />
      </main>
    </>
  );
}
