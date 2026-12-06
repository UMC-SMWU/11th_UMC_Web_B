import { mutationOptions, type QueryClient } from "@tanstack/react-query";
import { createRating } from "@/api/ratings/create-rating";
import { deleteRating } from "@/api/ratings/delete-rating";
import { updateRating } from "@/api/ratings/update-rating";
import { ratingQueries } from "./rating-queries";

export const ratingMutations = {
    create: (queryClient: QueryClient, memberId: number | null) =>
        mutationOptions({
            mutationFn: createRating,
            onSuccess: (response) => {
                queryClient.setQueryData(
                    ratingQueries.byMember(memberId).queryKey,
                    (ratings) => ratings && [response.result, ...ratings],
                );
            },
        }),

    update: (queryClient: QueryClient, memberId: number | null) =>
        mutationOptions({
            mutationFn: updateRating,
            onSuccess: (response) => {
                queryClient.setQueryData(
                    ratingQueries.byMember(memberId).queryKey,
                    (ratings) =>
                        ratings?.map((rating) =>
                            rating.ratingId === response.result.ratingId
                                ? response.result
                                : rating,
                        ),
                );
            },
        }),

    delete: (queryClient: QueryClient, memberId: number | null) =>
        mutationOptions({
            mutationFn: deleteRating,
            onSuccess: (_, ratingId) => {
                queryClient.setQueryData(
                    ratingQueries.byMember(memberId).queryKey,
                    (ratings) =>
                        ratings?.filter(
                            (rating) => rating.ratingId !== ratingId,
                        ),
                );
            },
        }),
};
