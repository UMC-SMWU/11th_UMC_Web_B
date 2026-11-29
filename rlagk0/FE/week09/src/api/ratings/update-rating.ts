import type { MemberRating } from "../members/get-member-ratings";
import { authApi } from "../auth-api";

/**
 * PATCH에서 comment 생략 = 변경 안 함, 빈 문자열 = 후기 삭제
 */
export interface UpdateRatingRequest {
    score: number;
    comment: string;
}

interface UpdateRatingResponse {
    isSuccess: boolean;
    code: string;
    message: string;
    result: MemberRating;
}

export function updateRating({
    ratingId,
    body,
}: {
    ratingId: number;
    body: UpdateRatingRequest;
}) {
    return authApi
        .patch(`ratings/${ratingId}`, { json: body })
        .json<UpdateRatingResponse>();
}
