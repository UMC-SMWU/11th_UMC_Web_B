import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MemberRating } from "@/api/members/get-member-ratings";
import { createRating } from "@/api/ratings/create-rating";
import { deleteRating } from "@/api/ratings/delete-rating";
import { updateRating } from "@/api/ratings/update-rating";

export function useCreateRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createRating,
        onSuccess: (response) => {
            queryClient.setQueryData<MemberRating[]>(
                ["members", memberId, "ratings"],
                (ratings) => ratings && [response.result, ...ratings],
            );
        },
    });
}

export function useUpdateRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateRating,
        onSuccess: (response) => {
            queryClient.setQueryData<MemberRating[]>(
                ["members", memberId, "ratings"],
                (ratings) =>
                    ratings?.map((rating) =>
                        rating.ratingId === response.result.ratingId
                            ? response.result
                            : rating,
                    ),
            );
        },
    });
}

export function useDeleteRatingMutation(memberId: number | null) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteRating,
        onSuccess: (_, ratingId) => {
            queryClient.setQueryData<MemberRating[]>(
                ["members", memberId, "ratings"],
                (ratings) =>
                    ratings?.filter((rating) => rating.ratingId !== ratingId),
            );
        },
    });
}
