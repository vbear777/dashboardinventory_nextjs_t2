import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    baseUrl: string;
    searchParams: Record<string, string>;
}

export default function Pagination({
    currentPage,
    totalPages,
    baseUrl,
    searchParams,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPageUrl = (page: number) => {
        const params = new URLSearchParams({...searchParams, page: String(page) });
        return `${baseUrl}?${params.toString()}`;
    }

    const getVisiblePages = () => {
        const delta = 2;
        const range: (number | string)[] = [];
        const result: (number | string)[] = [];

        for (
            let i = Math.max(2, currentPage - delta);
            i <= Math.min(totalPages - 1, currentPage + delta);
            i++
        ) {
            range.push(i);
        }

        if (currentPage - delta > 2) {
            result.push(1, "...");
        } else {
            result.push(1);
        }

        result.push(...range);

        if (currentPage + delta < totalPages - 1) {
            result.push("...", totalPages);
        } else {
            result.push(totalPages);
        }

        return result;
    };

    const visiblePages = getVisiblePages();

    
    return (
        <nav className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl backdrop-blur-md bg-white/10 text-white">
            {/* Prev Button */}
            <Link
                href={getPageUrl(currentPage - 1)}
                aria-disabled={currentPage <= 1}
                className={`bg-[#2f5747]/80 flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition
                    ${
                        currentPage <= 1
                            ? "opacity-40 cursor-not-allowed"
                            : "hover:bg-white/20"
                    }`}
            >
                <ChevronLeft size={16} />
                Previous
            </Link>

            {/* Pages */}
            {visiblePages.map((page, key) => {
                if (page === "...") {
                    return (
                        <span
                            key={key}
                            className="px-3 py-2 text-gray-300 select-none"
                        >
                            ...
                        </span>
                    );
                }

                const pageNumber = page as number;
                const isActive = pageNumber === currentPage;

                return (
                    <Link
                        key={key}
                        href={getPageUrl(pageNumber)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition 
                            ${
                                isActive
                                    ? "bg-white text-black shadow border border-white/30"
                                    : "hover:bg-white/20"
                            }`}
                    >
                        {pageNumber}
                    </Link>
                );
            })}

            {/* Next Button */}
            <Link
                href={getPageUrl(currentPage + 1)}
                aria-disabled={currentPage >= totalPages}
                className={`bg-[#2f5747]/80 flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition
                    ${
                        currentPage >= totalPages
                            ? "opacity-40 cursor-not-allowed"
                            : "hover:bg-white/20"
                    }`}
            >
                Next
                <ChevronRight size={16} />
            </Link>
        </nav>
    );
 
}



