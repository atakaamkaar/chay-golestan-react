// import React from "react";
// import icon1 from "../img/footer-icon1.png"
// import icon2 from "../img/footer-icon2.png"
// import icon3 from "../img/footer-icon3.png"
// import icon4 from "../img/footer-icon4.png"

// interface FooterColumnProps {
//   icon: string;
//   title: string;
//   links: string[];
// }

// const FooterColumn: React.FC<FooterColumnProps> = ({ icon, title, links }) => {
//   return (
//     <div className="flex flex-col items-center text-center space-y-2">
//       <img src={icon} alt={title} className="w-20 h-auto mb-2" />
//       <h3 className="text-lg font-semibold border-y border-gray-400 py-1 w-full">
//         {title}
//       </h3>
//       <ul className="space-y-1 mt-2">
//         {links.map((link, idx) => (
//           <li key={idx}>
//             <a
//               href="#"
//               className="text-gray-300 text-sm hover:text-white transition-colors"
//             >
//               {link}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// const Footer: React.FC = () => {
//   const footerData: FooterColumnProps[] = [
//     {
//       icon: icon1,
//       title: "چای گلستان",
//       links: [
//         "چای ممتاز هندوستان",
//         "چای ممتاز اعلاء گرجی",
//         "چای سیلان عطری",
//         "چای صبحانه گلستان",
//       ],
//     },
//     {
//       icon: icon2,
//       title: "تی بگ گلستان",
//       links: [
//         "تی بگ بلک لاین",
//         "تی بگ ارل گری",
//         "دمنوش نعناع",
//         "دمنوش بابونه",
//         "منوش چای سبز",
//       ],
//     },
//     {
//       icon: icon3,
//       title: "ادویه گلستان",
//       links: [
//         "زعفران ممتاز خراسان",
//         "ادویه کاری",
//         "ادویه ماست و خیار",
//         "فلفل سیاه خالص",
//         "زرچوبه ممتاز",
//       ],
//     },
//     {
//       icon: icon4,
//       title: "حبوبات گلستان",
//       links: [
//         "لوبیا قرمز ممتاز",
//         "لوبیا چیتی گلستان",
//         "عدس کانادایی",
//         "نخود زودپز کرمانشاه",
//         "لوبیا سفید گلستان",
//       ],
//     },
//   ];

//   return (
//     <footer className="bg-gray-900 text-gray-300 py-12">
//       <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//         {footerData.map((col, idx) => (
//           <FooterColumn
//             key={idx}
//             icon={col.icon}
//             title={col.title}
//             links={col.links}
//           />
//         ))}
//       </div>
//       <div className="mt-8 h-6 bg-red-600 w-full"></div>
//     </footer>
//   );
// };

// export default Footer;
// src/assets/components/Footer/Footer.tsx
import React from "react";
import FooterIcon1 from "../../img/footer-icon1.png";
import FooterIcon2 from "../../img/footer-icon2.png";
import FooterIcon3 from "../../img/footer-icon3.png";
import FooterIcon4 from "../../img/footer-icon4.png";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 text-center rtl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* Column 1 */}
        <div>
          <img src={FooterIcon1} alt="چای گلستان" className="mx-auto mb-2 w-20" />
          <h3 className="text-lg font-semibold mb-2 border-t border-b py-2">چای گلستان</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-red-500">چای ممتاز هندوستان</a></li>
            <li><a href="#" className="hover:text-red-500">چای ممتاز اعلاء گرجی</a></li>
            <li><a href="#" className="hover:text-red-500">چای سیلان عطری</a></li>
            <li><a href="#" className="hover:text-red-500">چای صبحانه گلستان</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <img src={FooterIcon2} alt="تی بگ گلستان" className="mx-auto mb-2 w-20" />
          <h3 className="text-lg font-semibold mb-2 border-t border-b py-2">تی بگ گلستان</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-red-500">تی بگ بلک لاین</a></li>
            <li><a href="#" className="hover:text-red-500">تی بگ ارل گری</a></li>
            <li><a href="#" className="hover:text-red-500">دمنوش نعناع</a></li>
            <li><a href="#" className="hover:text-red-500">دمنوش بابونه</a></li>
            <li><a href="#" className="hover:text-red-500">منوش چای سبز</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <img src={FooterIcon3} alt="ادویه گلستان" className="mx-auto mb-2 w-20" />
          <h3 className="text-lg font-semibold mb-2 border-t border-b py-2">ادویه گلستان</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-red-500">زعفران ممتاز خراسان</a></li>
            <li><a href="#" className="hover:text-red-500">ادویه کاری</a></li>
            <li><a href="#" className="hover:text-red-500">ادویه ماست و خیار</a></li>
            <li><a href="#" className="hover:text-red-500">فلفل سیاه خالص</a></li>
            <li><a href="#" className="hover:text-red-500">زرچوبه ممتاز</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <img src={FooterIcon4} alt="حبوبات گلستان" className="mx-auto mb-2 w-20" />
          <h3 className="text-lg font-semibold mb-2 border-t border-b py-2">حبوبات گلستان</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-red-500">لوبیا قرمز ممتاز</a></li>
            <li><a href="#" className="hover:text-red-500">لوبیا چیتی گلستان</a></li>
            <li><a href="#" className="hover:text-red-500">عدس کانادایی</a></li>
            <li><a href="#" className="hover:text-red-500">نخود زودپز کرمانشاه</a></li>
            <li><a href="#" className="hover:text-red-500">لوبیا سفید گلستان</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
