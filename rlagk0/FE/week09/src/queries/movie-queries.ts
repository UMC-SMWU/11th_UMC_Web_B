import { queryOptions } from "@tanstack/react-query";
import { getMovieDetail } from "@/api/movies/get-movie-detail";

export const movieQueries = {
    detail: (movieId: number) =>
        queryOptions({
            queryKey: ["movies", "detail", movieId],
            queryFn: ({ signal }) => getMovieDetail(movieId, signal),
        }),
};
