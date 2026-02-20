"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { HeartIcon, Check } from "lucide-react";
import { useCart } from "@/context/cartcontext";

const Shoescard = ({ product }) => {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);

    // reset button
    setTimeout(() => setAdded(false), 1200);
    // trigger cart shake (custom event)
    window.dispatchEvent(new Event("cart:add"));
  };

  return (  
    <div className="relative max-w-sm rounded-3xl overflow-hidden shadow-xl
      bg-gradient-to-br from-gray-900 to-gray-800
      border border-gray-700 mb-10
      hover:shadow-[0_0_40px_rgba(163,230,53,0.15)]
      transition">

      {/* IMAGE */}
      <div className="relative h-64 w-full">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
        />

        <Button
          size="icon"
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 rounded-full bg-black/40
            hover:bg-black/60 transition"
        >
          <HeartIcon
            className={`transition ${liked
                ? "fill-lime-400 stroke-lime-400 scale-110"
                : "stroke-white"
              }`}
          />
        </Button>
      </div>

      {/* CONTENT */}
      <div className="bg-black/80 p-4">
        <h3 className="text-white font-bold">{product.title}</h3>
        <p className="text-gray-400">{product.type}</p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-lime-400 font-bold">₹{product.price}</span>

          <Button
            onClick={handleAdd}
            disabled={added}
            className={`relative overflow-hidden font-semibold
              transition-all duration-300
              ${added
                ? "bg-lime-500 text-black scale-105 shadow-[0_0_25px_rgba(163,230,53,0.8)]"
                : "bg-lime-400 text-black hover:bg-lime-500"
              }`}
          >
            {added ? (
              <span className="flex items-center gap-2 animate-bounce">
                <Check size={16} /> Added!
              </span>
            ) : (
              "Add to cart"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Shoescard;
