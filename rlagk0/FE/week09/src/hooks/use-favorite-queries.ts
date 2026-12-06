import { useQuery } from "@tanstack/react-query";
import type { Favorite } from "@/api/favorites/get-favorites";
import { favoriteQueries } from "@/queries/favorite-queries";
import { useAuthStore } from "@/stores/auth-store";

export function useFavoritesQuery<TData = Favorite[]>(
    select?: (favorites: Favorite[]) => TData,
    enabled = true,
) {
    const accessToken = useAuthStore((state) => state.accessToken);

    return useQuery({
        ...favoriteQueries.list(),
        select,
        enabled: Boolean(accessToken) && enabled,
    });
}

export function useFavoriteStatusQuery(movieId: number, enabled = true) {
    const accessToken = useAuthStore((state) => state.accessToken);

    return useQuery({
        ...favoriteQueries.status(movieId),
        enabled: Boolean(accessToken) && enabled,
    });
}
