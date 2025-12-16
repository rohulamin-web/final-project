import DealOfWeek from "@/components/pages/home/dealOfWeek";
import PopularCategory from "@/components/pages/home/PopularCategory";
import Service from "@/components/pages/home/service";
import Slider from "@/components/pages/home/slider";
import OfferCart from "@/components/share/offerCart";

export default function Home() {
  return (
    <>
      <Slider />
      <Service />
      <DealOfWeek />
      <div className="grid grid-cols-3 gap-4 ">
        <OfferCart />
        <OfferCart />
        <OfferCart />
      </div>
      <PopularCategory />
    </>
  );
}
