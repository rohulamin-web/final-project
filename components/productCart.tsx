"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import ProductCartList from "./productCartList";
import { useState } from "react";
import ActiveOverlay from "./activeOverlay";

function ProductCart() {
  const [active, setActive] = useState(false);

  return (
    <div className="flex flex-col justify-center items-center relative">
      <Link href={"/"} onMouseEnter={() => setActive(true)}>
        <span className="absolute -top-1.5 -right-2.5 bg-primary text-xs min-w-4 h-4 flex justify-center items-center rounded-full text-white">
          9
        </span>
        <ShoppingCart size={22} />
        <span className="text-xs hidden lg:block">Cart</span>
      </Link>
      {active && <ProductCartList />}
      <ActiveOverlay onClick={() => setActive(false)} isActive={active} />
    </div>
  );
}

export default ProductCart;
