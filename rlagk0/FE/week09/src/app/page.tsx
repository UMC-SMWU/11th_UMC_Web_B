import type { Metadata } from "next";
import { Suspense } from "react";
import { PageMessage } from "@/components/layout/page-message";
import { MovieListPage } from "@/views/movies/movie-list-page";

export const metadata: Metadata = {
    title: { absolute: "영화 목록 | UMCine" },
};

export default function HomePage() {
    return (
        <Suspense fallback={<PageMessage message="영화 목록을 불러오는 중이에요." />}>
            <MovieListPage />
        </Suspense>
    );
}
