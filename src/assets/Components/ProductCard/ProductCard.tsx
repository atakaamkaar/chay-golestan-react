
import React from "react";

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  weights: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  title,
  description,
  weights,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-xl overflow-hidden shadow-md max-w-3xl mx-auto">
      {/* Product Image */}
      <div className="flex justify-center items-center p-6 bg-white">
        <img src={image} alt={title} className="max-w-xs w-full" />
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col justify-between">
        <h3 className="text-2xl font-bold text-red-600 mb-2">{title}</h3>

        {/* Weights */}
        <div className="flex gap-2 mb-4">
          {weights.map((w, idx) => (
            <span
              key={idx}
              className="bg-red-600 text-white text-sm font-semibold px-3 py-1 rounded"
            >
              {w}
            </span>
          ))}
        </div>

        <p className="text-gray-700 text-sm mb-4">{description}</p>

        {/* Purchase Button */}
        <button
          className="px-6 py-2 rounded-lg font-semibold text-gray-800 
             bg-transparent border border-gray-400 
             hover:bg-gradient-to-r hover:from-orange-400 hover:to-orange-600 
             hover:text-white transition-all duration-300 shadow-sm"
        >
          خرید محصول
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
