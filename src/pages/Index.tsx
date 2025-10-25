import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { useAnalytics } from "@/hooks/useAnalytics";

const Index = () => {
  // Track page analytics
  useAnalytics('Home');

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      
      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Riya Tiwari. Built with React, TypeScript & Tailwind CSS</p>
          <p className="text-sm mt-2">Senior Senior .NET Full Stack Developer</p>
          <p className="text-sm mt-1">📧 riyatiwari7805@gmail.com | 📞 +91 7805901694</p>
          <p className="text-sm mt-1">📍 Ahmedabad, Gujarat</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
