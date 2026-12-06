import type { Metadata } from "next";
import { Suspense } from "react";
import { PageMessage } from "@/components/layout/page-message";
import { SearchPage } from "@/views/movies/search-page";

export const metadata: Metadata = {
    title: "영화 검색",
};

export default function SearchRoute() {
    return (
        <Suspense fallback={<PageMessage message="검색 화면을 준비하는 중이에요." />}>
            <SearchPage />
        </Suspense>
    );
}
