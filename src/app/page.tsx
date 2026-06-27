import Background from "@/module/home/Background";
import GetStarted from "@/module/home/GetStarted";
import HeroSection from "@/module/home/Hero";
import React from "react";

const Home = () => {
  return (
    <main className="relative">
      <HeroSection />
      <GetStarted />
    </main>
  );
};

export default Home;
