import type { Metadata } from "next";
import { Suspense } from "react";
import { PageMessage } from "@/components/layout/page-message";
import { MovieDetailPage } from "@/views/movies/movie-detail-page";

export const metadata: Metadata = {
    title: "영화 상세",
};

export default function MovieDetailRoute() {
    return (
        <Suspense fallback={<PageMessage message="영화 정보를 불러오는 중이에요." />}>
            <MovieDetailPage />
        </Suspense>
    );
}
