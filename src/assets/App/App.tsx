// src/assets/App.tsx
import React from "react";
import Header from "../Components/Header/Header";
import HeroSection from "../Components/HeroSection/HeroSection";
import Intro from "../Components/Intro/Intro";
import ProductCard from "../Components/ProductCard/ProductCard";
import Footer from "../Components/Footer/footer";

// Import product images
import TeaPic1 from "../img/tea-pic1.png";
import TeaPic2 from "../img/tea-pic1.png"; // example second product image

interface Product {
  image: string;
  title: string;
  description: string;
  weights: string[];
}

const App: React.FC = () => {
  const products: Product[] = [
    {
      image: TeaPic1,
      title: "چای ممتاز هندوستان",
      description:
        "چای ممتاز هندوستان گلستان دستچینی است زبده از مرغوب‌ترین برگ و غنچه گیاه چای...",
      weights: ["100gr", "250gr", "500gr"],
    },
    {
      image: TeaPic2,
      title: "چای ممتاز اعلاء گرجی",
      description:
        "چای ممتاز اعلاء گلستان با کیفیت عالی و طعم دلپذیر، مناسب هر فنجان چای...",
      weights: ["100gr", "250gr", "500gr"],
    },
  ];

  return (
    <div className="rtl">
      <Header />
      <main className="pt-24">
        <HeroSection />
        <Intro />
        <section className="space-y-8 py-16">
          {products.map((p, idx) => (
            <ProductCard
              key={idx}
              image={p.image}
              title={p.title}
              description={p.description}
              weights={p.weights}
            />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
