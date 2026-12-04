import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import InitiativeEcosystem from "../../components/upscMainContent/jdaxInitiatives";
import BankingPage from "../../components/sscContent/BankingPage";
import RegulatoryPage from "../../components/sscContent/RegulatoryPage";

const Regulatory = () => {
  return (
    <div
    // className="
    //   min-h-screen
    //   bg-[#d3d3ff]
    //   p-4                /* base padding for mobile */
    //   sm:p-6             /* small screens */
    //   md:p-8             /* tablets */
    //   lg:p-12            /* laptops */
    //   xl:p-14            /* desktops */
    //   box-border
    // "
    >
      <div className="bg-white rounded-xl shadow-lg overflow-clip">
        {/* Static Header */}
        <Header />

        {/* Page content will be injected here */}
        <main className="flex-grow">
          <RegulatoryPage />
        </main>

        {/* Static Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Regulatory;
