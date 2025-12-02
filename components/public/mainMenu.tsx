import Image from "next/image";
import Link from "next/link";
import ProductSearchForm from "../searchForm";
import { GitCompareArrows, Heart } from "lucide-react";
import ProductCart from "../productCart";

function PublicMainMenu() {
  return (
    <div className="py-4">
      <div className="my-container">
        <div className="flex items-center">
          <Link href={"/"}>
            <Image
              src={"/logo.svg"}
              alt="my-logo"
              width={160}
              height={60}
              className="w-40 h-auto"
            />
          </Link>
          <ProductSearchForm />
          <div>
            <div className="flex gap-12">
              <Link
                href={"/"}
                className="flex flex-col justify-center items-center"
              >
                <GitCompareArrows size={22} />
                <span className="text-xs">Compare</span>
              </Link>

              <Link
                href={"/"}
                className="flex flex-col justify-center items-center"
              >
                <Heart size={22} />
                <span className="text-xs">Wishlist</span>
              </Link>
              <ProductCart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicMainMenu;
