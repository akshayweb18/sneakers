"use client";

import { useCart } from "@/context/cartcontext";

const Sidebars = () => {
  const {
    cartItems,
    addToCart,
    decreaseCartQty,
    removeFromCart,
    totalAmount,
    isOpen,
    setIsOpen,
  } = useCart();

  return (
    <section
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => setIsOpen(false)}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Sidebar */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`absolute right-0 top-0 h-screen w-[360px]
        bg-gradient-to-br from-black via-neutral-900 to-black
        border-l border-lime-400/40
        shadow-[0_0_80px_rgba(57,255,20,0.35)]
        transform transition-transform duration-300 ease-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <h2 className="text-2xl font-extrabold tracking-wide text-white">
            Your Cart
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full border border-white/20
            flex items-center justify-center text-white
            hover:text-lime-400 hover:border-lime-400
            transition-all"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5 scrollbar-hide">
          {cartItems.length === 0 && (
            <p className="text-center text-gray-400 mt-24 text-sm">
              Your cart is empty 😢
            </p>
          )}

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl p-4
              bg-white/5 backdrop-blur-md
              border border-lime-400/30
              shadow-[0_0_25px_rgba(57,255,20,0.25)]
              hover:shadow-[0_0_35px_rgba(57,255,20,0.45)]
              transition-all"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-white leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    ₹{parseFloat(item.price).toLocaleString()} × {item.qty}
                  </p>

                  {/* Qty controls */}
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => decreaseCartQty(item)}
                      className="w-9 h-9 rounded-full
                      bg-white/10 text-white font-bold
                      hover:bg-white/20 active:scale-95
                      transition"
                    >
                      −
                    </button>

                    <span className="min-w-[24px] text-center text-white font-bold">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => addToCart(item)}
                      className="w-9 h-9 rounded-full
                      bg-lime-400 text-black font-bold
                      hover:bg-lime-500 active:scale-95
                      transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-xs font-semibold text-red-400
                  hover:text-red-500 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="sticky bottom-0 bg-black/90 backdrop-blur-lg px-6 py-5 border-t border-white/10">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-300 text-sm">Total</span>
              <span className="text-lime-400 text-2xl font-extrabold">
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>

            <a href="/payment">
              <button
                className="w-full py-4 rounded-2xl font-bold text-black
                bg-gradient-to-r from-lime-400 to-green-400
                hover:from-lime-500 hover:to-green-500
                shadow-[0_0_30px_rgba(57,255,20,0.6)]
                hover:shadow-[0_0_45px_rgba(57,255,20,0.9)]
                active:scale-[0.98]
                transition-all"
              >
                Buy Now
              </button>
            </a>
          </div>
        )}
      </aside>
    </section>
  );
};

export default Sidebars;
