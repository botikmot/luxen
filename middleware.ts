import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name) => req.cookies.get(name)?.value,
        set: (name, value, options) => {
          res.cookies.set({ name, value, ...options });
        },
        remove: (name, options) => {
          res.cookies.set({ name, value: "", ...options });
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = req.nextUrl.pathname;

  // =============================
  // NOT LOGGED IN
  // =============================
  if (!session) {
    if (
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/onboarding")
    ) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return res;
  }

  // =============================
  // LOGGED IN → CHECK ONBOARDING
  // =============================
  const { data: onboarding } = await supabase
    .from("user_onboarding")
    .select("completed")
    .eq("user_id", session.user.id)
    .single();

  const isCompleted = onboarding?.completed;

  // 🚫 Block dashboard if not onboarded
  if (!isCompleted && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/onboarding", req.url));
  }

  // 🚫 Block onboarding if already done
  if (isCompleted && pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // 🚫 Prevent login/register if logged in
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/register")
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return res;
}

export const config = {
  matcher: [
    "/login/:path*",
    "/register/:path*",
    "/dashboard/:path*",
    "/onboarding/:path*",
  ],
};