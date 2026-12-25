import { Link } from "react-router-dom";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { guidesPageUrl, getVisibleGuidesPages } from "@/lib/guidesPagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

type GuidesPaginationProps = {
  currentPage: number;
  totalPages: number;
  basePath: string;
};

export function GuidesPagination({ currentPage, totalPages, basePath }: GuidesPaginationProps) {
  if (totalPages <= 1) return null;

  const items = getVisibleGuidesPages(currentPage, totalPages);
  const prevDisabled = currentPage <= 1;
  const nextDisabled = currentPage >= totalPages;

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          {prevDisabled ? (
            <span
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pl-2.5 opacity-40")}
              aria-disabled
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </span>
          ) : (
            <Link
              to={guidesPageUrl(currentPage - 1, basePath)}
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pl-2.5")}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Link>
          )}
        </PaginationItem>

        {items.map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <Link
                to={guidesPageUrl(item, basePath)}
                aria-current={item === currentPage ? "page" : undefined}
                className={cn(
                  buttonVariants({
                    variant: item === currentPage ? "outline" : "ghost",
                    size: "icon",
                  })
                )}
              >
                {item}
              </Link>
            </PaginationItem>
          )
        )}

        <PaginationItem>
          {nextDisabled ? (
            <span
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pr-2.5 opacity-40")}
              aria-disabled
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </span>
          ) : (
            <Link
              to={guidesPageUrl(currentPage + 1, basePath)}
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pr-2.5")}
              aria-label="Next page"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
