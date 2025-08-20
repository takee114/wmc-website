"use client";
import AboutUs from "@/components/AboutUs";
import Branches from "@/components/Branches";
import Chatbot from "@/components/Chatbot";
import FeaturedServices from "@/components/FeaturedServices";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HeroDetails from "@/components/HeroDetails";
import Leadership from "@/components/Leadership";
import Testimonials from "@/components/Testimonials";
import { useState } from "react";

function MainComponent() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const renderHomePage = () => (
    <div className="min-h-screen ">
      <Hero />
      <HeroDetails />
      <AboutUs />
      <FeaturedServices />
      <div id="branches">
        <Branches />
      </div>
      <Testimonials />
      <Leadership />
      <Footer />
      <Chatbot />
    </div>
  );

  return (
    <>
      <Header />
      {currentPage === "home" && renderHomePage()}
    </>
  );
}

export default MainComponent;
