import type { Metadata } from "next";
import { GuestOnly } from "@/components/auth/guest-only";
import { SignupPage } from "@/views/auth/signup-page";

export const metadata: Metadata = {
    title: "회원가입",
};

export default function SignupRoute() {
    return (
        <GuestOnly>
            <SignupPage />
        </GuestOnly>
    );
}
