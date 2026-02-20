"use client";

import { useCart } from "@/context/cartcontext";
import Header from "@/header/page";
import Sidebars from "@/components/sidebar";
import Homeui from "../components/homeui";
import Logopart from "@/components/logopart";
import Newa from "./newarrival/page";
import Foot from "@/components/footer";

export default function Home() {
  const { isOpen } = useCart();

  return (
    <>
      <Header />

      <Sidebars />

      <Homeui />
      <Logopart />
      <Newa />
      <Foot />
    </>
  );
}
