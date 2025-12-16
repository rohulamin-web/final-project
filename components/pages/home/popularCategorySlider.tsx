import {} from "@/components/ui/carousel";

export default function PopularCategorySlider({
  categoryId,
}: {
  categoryId: string | null;
}) {
  return <div className="my-container py-8">category id is {categoryId}</div>;
}
