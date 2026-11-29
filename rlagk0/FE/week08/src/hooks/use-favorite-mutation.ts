import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavorite } from "@/api/favorites/add-favorite";
import type { FavoriteStatus } from "@/api/favorites/get-favorite-status";
import type { Favorite } from "@/api/favorites/get-favorites";
import { removeFavorite } from "@/api/favorites/remove-favorite";

interface ToggleFavoriteVariables {
    movieId: number;
    isFavorite: boolean;
}

export function useFavoriteMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ movieId, isFavorite }: ToggleFavoriteVariables) =>
            isFavorite ? removeFavorite(movieId) : addFavorite(movieId),
        onSuccess: (response, { movieId, isFavorite }) => {
            queryClient.setQueryData<FavoriteStatus>(
                ["favorites", "status", movieId],
                { isFavorite: !isFavorite },
            );
            queryClient.setQueryData<Favorite[]>(
                ["favorites", "list"],
                (list) => {
                    if (isFavorite) {
                        return list?.filter(
                            (favorite) => favorite.movieId !== movieId,
                        );
                    }
                    return list && response.result
                        ? [response.result, ...list]
                        : list;
                },
            );
            queryClient.invalidateQueries({ queryKey: ["favorites", "list"] });
        },
    });
}
