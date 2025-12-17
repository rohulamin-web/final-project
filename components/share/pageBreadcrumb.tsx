import { IBreadcrumb } from "@/type/type";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import Link from "next/link";
import { House } from "lucide-react";

export default function PageBreadcrumb({ pages }: { pages: IBreadcrumb[] }) {
  return (
    <div className="bg-white py-3 border-b border-t">
      <div className="my-container">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link className="flex items-center gap-x-1" href="/">
                  <House size={16} />
                  Home
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            {pages.map((page, index) => {
              if (index === pages.length - 1) {
                return (
                  <BreadcrumbItem key={index}>
                    <BreadcrumbPage>{page.label}</BreadcrumbPage>
                  </BreadcrumbItem>
                );
              }

              return (
                <>
                  <BreadcrumbItem key={index}>
                    <BreadcrumbLink asChild>
                      <Link href={page.href ? page.href : "/"}>
                        {page.label}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>

                  <BreadcrumbSeparator />
                </>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}
