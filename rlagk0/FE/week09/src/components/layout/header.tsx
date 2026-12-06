"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ME_QUERY_KEY, useMeQuery } from "@/hooks/use-me-query";
import { favoriteQueries } from "@/queries/favorite-queries";
import { useAuthStore } from "@/stores/auth-store";
import { cn } from "@/utils/cn";

const headerButtonClassName =
    "grid h-12 place-items-center rounded-[9px] bg-[#536ce6] px-[21px] text-[15px] font-bold text-white no-underline";

const headerOutlineButtonClassName =
    "grid h-12 place-items-center rounded-[9px] border border-[#dfe3e9] bg-white px-[21px] text-[15px] font-bold text-[#17191f]";

const NAV_ITEMS = [
    { href: "/", label: "영화", exact: true },
    { href: "/search", label: "검색", exact: false },
    { href: "/me", label: "내 정보", exact: false },
];

export function Header() {
    return (
        <header className="shrink-0 border-b border-[#e1e4e9] bg-white">
            <div className="mx-auto flex h-[100px] w-[calc(100%-48px)] max-w-[1420px] items-center">
                <Link
                    className="flex items-center gap-3 text-xl font-extrabold text-[#17191f] no-underline"
                    href="/"
                >
                    <span className="grid h-[38px] w-[38px] place-items-center rounded-[11px] border-[3px] border-[#17191f]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/icons/movie-icons/movie.svg"
                            alt="UMCine Logo"
                        />
                    </span>

                    <span>UMCine</span>
                </Link>

                <Suspense fallback={<HeaderNav pathname={null} />}>
                    <ActiveHeaderNav />
                </Suspense>

                <div className="ml-auto flex items-center gap-3">
                    <Link
                        className="grid h-12 w-12 place-items-center rounded-[10px] border border-[#dfe3e9] bg-white"
                        href="/search"
                        aria-label="영화 검색"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            className="h-[23px] w-[23px]"
                            src="/icons/movie-icons/search.svg"
                            alt=""
                        />
                    </Link>

                    <HeaderAuthButtons />
                </div>
            </div>
        </header>
    );
}

function ActiveHeaderNav() {
    const pathname = usePathname();
    return <HeaderNav pathname={pathname} />;
}

function HeaderNav({ pathname }: { pathname: string | null }) {
    return (
        <nav className="ml-12 flex items-center gap-[30px] text-[15px]">
            {NAV_ITEMS.map(({ href, label, exact }) => {
                const isActive =
                    pathname !== null &&
                    (exact
                        ? pathname === href
                        : pathname === href || pathname.startsWith(`${href}/`));

                return (
                    <Link
                        key={href}
                        className={cn(
                            "border-b-2 py-2 pb-0.5 font-semibold no-underline",
                            isActive
                                ? "border-[#17191f] text-[#17191f]"
                                : "border-transparent text-[#535869]",
                        )}
                        href={href}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}

function HeaderAuthButtons() {
    const accessToken = useAuthStore((state) => state.accessToken);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);
    const logout = useAuthStore((state) => state.logout);
    const meQuery = useMeQuery();
    const queryClient = useQueryClient();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        queryClient.removeQueries({ queryKey: favoriteQueries.all() });
        queryClient.removeQueries({ queryKey: ME_QUERY_KEY });
        router.push("/");
    };

    if (!hasHydrated || (accessToken && meQuery.isLoading)) {
        return (
            <span className="h-12 w-[110px] animate-pulse rounded-[9px] bg-gray-200" />
        );
    }

    if (!accessToken) {
        return (
            <Link className={headerButtonClassName} href="/login">
                로그인
            </Link>
        );
    }

    return (
        <>
            <Link className={headerButtonClassName} href="/me">
                마이페이지
            </Link>
            <button
                className={headerOutlineButtonClassName}
                type="button"
                onClick={handleLogout}
            >
                로그아웃
            </button>
        </>
    );
}
