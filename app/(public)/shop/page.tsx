import ProductFilterTop from "@/components/pages/shop/productFilterTop";
import PageBreadcrumb from "@/components/share/pageBreadcrumb";
import { IBreadcrumb } from "@/type/type";

export default function ShopPage() {
  const pages: IBreadcrumb[] = [
    {
      label: "Shop",
      href: "/shop",
    },
  ];

  return (
    <>
      <PageBreadcrumb pages={pages} />
      <ProductFilterTop />
    </>
  );
}
