import Background from "@/module/home/Background";
import GetStarted from "@/module/home/GetStarted";
import HeroSection from "@/module/home/Hero";
import React from "react";

const Home = () => {
  return (
    <main className="relative">
      <Background
        className="fixed inset-0 -z-10 w-full h-screen"
        glow="right"
      />
      <div className="relative">
        <HeroSection />
        <GetStarted />
      </div>
    </main>
  );
};

export default Home;
