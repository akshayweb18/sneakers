"use client";

import Link from "next/link";
import { useCart } from "@/context/cartcontext";

const Header = () => {
  const { count, setIsOpen } = useCart();

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mt-4 grid grid-cols-3 items-center rounded-full border border-white/15 bg-black/50 backdrop-blur-xl px-6 py-3 shadow-lg shadow-black/40">
          
          {/* LEFT - Logo */}
          <div className="flex items-center">
            <span className="text-white font-bold text-lg tracking-wide cursor-pointer">
              Sneaker<span className="text-lime-400 ml-0.5">Store</span>
            </span>
          </div>

          {/* CENTER - Nav */}
          <nav className="hidden md:flex justify-center gap-8">
            {["Home", "Shop", "New", "Contact"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 hover:text-lime-400 transition relative"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* RIGHT - Cart */}
          <div className="flex justify-end">
            <button
              onClick={() => setIsOpen(true)}
              className="relative h-11 w-11 rounded-full bg-black/70 border border-white/20 text-lg hover:border-lime-400 hover:text-lime-400 transition"
            >
              🛒
              {count > 0 && (
                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-lime-400 text-black text-xs font-bold flex items-center justify-center shadow-md">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
