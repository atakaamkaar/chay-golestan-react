
import React from "react";
import Logo from "../../img/logo-fr.png";

const Header: React.FC = () => {
  const items = [
    "صفحه ی اصلی",
    "شرکت گلستان",
    "محصولات",
    "وبلاگ",
    "قرعه‌کشی",
    "استخدام",
    "تماس با ما",
    "EN",
  ];

  return (
    <header className="fixed  w-full flex justify-center items-center h-24 bg-gray-900 z-50 px-8 flex-row-reverse">
      {/* Logo */}
      <img src={Logo} alt="Logo" className="  h-18 md:h-22 mt-[88px] " />

      {/* Navbar */}
      <nav className="flex justify-center items-center gap-4 flex-row-reverse">
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <a
              href="#"
              className="text-white text-sm font-medium hover:text-red-500"
            >
              {item}
            </a>
            {idx !== items.length - 1 && (
              <div className="w-px h-5 bg-gray-500"></div>
            )}
          </React.Fragment>
        ))}
      </nav>
    </header>
  );
};

export default Header;
