import { mutationOptions, type QueryClient } from "@tanstack/react-query";
import { addFavorite } from "@/api/favorites/add-favorite";
import { removeFavorite } from "@/api/favorites/remove-favorite";
import { favoriteQueries } from "./favorite-queries";

interface ToggleFavoriteVariables {
    movieId: number;
    isFavorite: boolean;
}

export const favoriteMutations = {
    toggle: (queryClient: QueryClient) =>
        mutationOptions({
            mutationFn: async ({ movieId, isFavorite }: ToggleFavoriteVariables) =>
                isFavorite ? removeFavorite(movieId) : addFavorite(movieId),
            onSuccess: (response, { movieId, isFavorite }) => {
                queryClient.setQueryData(
                    favoriteQueries.status(movieId).queryKey,
                    { isFavorite: !isFavorite },
                );
                queryClient.setQueryData(
                    favoriteQueries.list().queryKey,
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
                queryClient.invalidateQueries({
                    queryKey: favoriteQueries.list().queryKey,
                });
            },
        }),
};
