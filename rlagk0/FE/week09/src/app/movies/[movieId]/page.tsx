import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { getMovieDetail } from "@/api/movies/get-movie-detail";
import { PageMessage } from "@/components/layout/page-message";
import { MovieDetailPage } from "@/views/movies/movie-detail-page";

const DEFAULT_TITLE = "영화 상세";

// 같은 영화 제목을 요청할 때마다 TMDB를 다시 부르지 않도록 캐시해요.
async function getMovieTitle(movieId: number) {
    "use cache";
    cacheLife("hours");

    try {
        const movie = await getMovieDetail(movieId);
        return movie.title;
    } catch {
        return null;
    }
}

export async function generateMetadata({
    params,
}: PageProps<"/movies/[movieId]">): Promise<Metadata> {
    const { movieId: movieIdParam } = await params;
    const movieId = Number(movieIdParam);

    if (!Number.isInteger(movieId) || movieId <= 0) {
        return { title: DEFAULT_TITLE };
    }

    const title = await getMovieTitle(movieId);
    return { title: title ?? DEFAULT_TITLE };
}

export default function MovieDetailRoute() {
    return (
        <Suspense fallback={<PageMessage message="영화 정보를 불러오는 중이에요." />}>
            <MovieDetailPage />
        </Suspense>
    );
}
