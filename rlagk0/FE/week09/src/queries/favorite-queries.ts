import { queryOptions } from "@tanstack/react-query";
import { getFavoriteStatus } from "@/api/favorites/get-favorite-status";
import { getFavorites } from "@/api/favorites/get-favorites";

export const favoriteQueries = {
    all: () => ["favorites"] as const,
    list: () =>
        queryOptions({
            queryKey: [...favoriteQueries.all(), "list"],
            queryFn: getFavorites,
        }),
    status: (movieId: number) =>
        queryOptions({
            queryKey: [...favoriteQueries.all(), "status", movieId],
            queryFn: () => getFavoriteStatus(movieId),
        }),
};
