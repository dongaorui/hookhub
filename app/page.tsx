import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HookGrid } from "./components/HookGrid";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <Header />
      <Hero />
      <main className="flex-1">
        <HookGrid />
      </main>
      <Footer />
    </div>
  );
}
