import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Portfolio } from "@/components/Portfolio";
import { PortfolioTitle } from "@/components/PortfolioTitle";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* เส้นคอนทัวร์ผืนเดียวต่อโซน จึงไม่เห็นรอยต่อระหว่างส่วน
            One topo layer per zone so the lines run on across sections without seams. */}
        <div className="relative isolate overflow-hidden bg-ink">
          <div className="topo -z-10 text-white/[0.055]" />
          <Hero />
          <About />
        </div>
        <PortfolioTitle />
        <div className="relative isolate overflow-hidden bg-paper">
          <div className="topo -z-10 text-slate-900/[0.07]" />
          <Portfolio />
          <Contact />
        </div>
      </main>
    </>
  );
}
