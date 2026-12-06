import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoriteMutations } from "@/queries/favorite-mutations";

export function useFavoriteMutation() {
    const queryClient = useQueryClient();
    return useMutation(favoriteMutations.toggle(queryClient));
}
