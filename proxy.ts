import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

// Only app and auth pages need the session. The landing page (/) stays static.
export const config = {
  matcher: ["/login", "/signup", "/board/:path*", "/my-stuff/:path*", "/items/:path*", "/profile/:path*"],
};
