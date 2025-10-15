import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Timeline } from "@/components/Timeline";
import { Tickets } from "@/components/Hours";
import { Blogs } from "@/components/BlogGrid";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Tickets />
        <Blogs />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
