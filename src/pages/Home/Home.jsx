import React from "react";
import HeroSection from "./HeroSection";
import CategoriesSection from "./CategoriesSection";
import BannerSection from "./BannerSection";
import CampaignSection from "./CampaignSection";
import DownloadApp from "./DownloadApp";
import Footer from "../Navbar/Footer";
import HowWorks from "./HowWorks";

const Home = () => {
  

  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <BannerSection />
      <HowWorks />
      <CampaignSection />
      <DownloadApp />
      <Footer />
    </div>
  );
};

export default Home;