import React from "react";
import Hero from "./Hero";
import AboutUs from "./About";
import ContactUs from "./Contact";

const LandingPage = () => {
  return <>
    <div className="bg-white rounded-xl shadow-lg overflow-hidden"><Hero /><AboutUs /><ContactUs /></div>
  </>;
};

export default LandingPage;
