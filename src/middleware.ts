import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isJiitEmail } from "@/lib/supabase/domain";

// Routes that require a signed-in, verified JIIT user.
const PROTECTED_PREFIXES = [
  "/marketplace",
  "/sell",
  "/listing",
  "/cart",
  "/messages",
  "/orders",
  "/profile",
  "/admin",
  "/onboarding",
];

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value: "", ...options });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isProtected = PROTECTED_PREFIXES.some((p) => path.startsWith(p));
  const isAdminRoute = path.startsWith("/admin");

  if (!isProtected) {
    return response;
  }

  // --- Not signed in at all -> bounce to login ---------------------------
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  // --- THE CRITICAL CHECK -------------------------------------------------
  // Even if a session cookie exists (e.g. Google OAuth succeeded), it must
  // carry a *verified* @mail.jiit.ac.in email or every protected route
  // redirects away and the session is torn down. This runs on every
  // request server-side — it is not something the client can bypass by
  // hiding UI, and it backs up (does not replace) the database-level RLS
  // checks that also require this on every read/write.
  const email = user.email ?? "";
  const emailVerified = Boolean((user as any).email_confirmed_at || (user.user_metadata as any)?.email_verified);

  if (!emailVerified || !isJiitEmail(email)) {
    await supabase.auth.signOut();
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("denied", "1");
    return NextResponse.redirect(url);
  }

  // --- Admin routes need admin_roles membership ---------------------------
  if (isAdminRoute) {
    const { data: adminRow } = await supabase
      .from("admin_roles")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!adminRow) {
      const url = request.nextUrl.clone();
      url.pathname = "/marketplace";
      return NextResponse.redirect(url);
    }
  }

  // --- Onboarding gate: everything except /onboarding itself requires a
  // completed profile ------------------------------------------------------
  if (path !== "/onboarding") {
    const { data: profile } = await supabase
      .from("profiles")
      .select("onboarding_complete")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || !profile.onboarding_complete) {
      const url = request.nextUrl.clone();
      url.pathname = "/onboarding";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/marketplace/:path*",
    "/sell/:path*",
    "/listing/:path*",
    "/cart/:path*",
    "/messages/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/admin/:path*",
    "/onboarding/:path*",
  ],
};
