import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const { searchParams, pathname } = request.nextUrl;

    const hasCode = searchParams.has("code");
    const hasError = searchParams.has("error") || searchParams.has("error_description");
    const isRecovery = searchParams.get("type") === "recovery";

    // If they land on the homepage with an auth code, error, or recovery type,
    // redirect them to the reset password page immediately.
    if (pathname === "/" && (hasCode || hasError || isRecovery)) {
        const redirectUrl = new URL("/auth/reset-password", request.url);
        
        // Forward all query parameters
        searchParams.forEach((value, key) => {
            redirectUrl.searchParams.set(key, value);
        });

        return NextResponse.redirect(redirectUrl);
    }

    return NextResponse.next();
}

// Only match the home page path
export const config = {
    matcher: "/",
};
