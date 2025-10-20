
import React from "react";
import TeaPic from "../../img/tea-pic1.png";

const HeroSection: React.FC = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-32 px-8 bg-gradient-to-b from-white via-gray-100 to-gray-300 h-[400px]">
      {/* Text */}
      <div className="flex flex-col justify-center items-center gap-4 text-center">
        <h1 className="text-4xl font-bold text-red-600 animate__animated animate__fadeInDown">
          چای گلستان
        </h1>
        <p className="text-lg text-gray-800 opacity-80">
          سابقه‌ای به قدمت یک عمر
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center items-center">
        <img
          src={TeaPic}
          alt="Tea"
          className="animate__animated animate__fadeInDown max-w-xs"
        />
      </div>
    </section>
  );
};

export default HeroSection;
