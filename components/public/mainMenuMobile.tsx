"use client";

import { Menu, Search, X } from "lucide-react";
import ProductCart from "../productCart";
import { useState } from "react";
import ProductSearchForm from "../searchForm";
import { useNavigationStore } from "@/store/navigation.store";

export default function MainMenuMobile() {
  const [active, setActive] = useState(false);

  const { isActive, updateActive } = useNavigationStore();

  return (
    <div className="flex justify-end gap-3 ">
      <Search
        onClick={() => setActive(true)}
        className="hover:text-primary cursor-pointer"
      />
      <Menu
        onClick={() => updateActive(!isActive)}
        className="hover:text-primary cursor-pointer"
      />
      <ProductCart />
      {active && (
        <div className="absolute top-0 left-0 w-full h-full p-2 border bg-white flex justify-between">
          <ProductSearchForm />
          <div className="flex justify-center items-center -ml-2.5">
            <X
              onClick={() => setActive(false)}
              className="cursor-pointer hover:text-primary"
            />
          </div>
        </div>
      )}
    </div>
  );
}
