import { NextRequest, NextResponse } from "next/server";
import { getGitHubContributions } from "@/lib/github";

export async function GET(request: NextRequest) {
  const username =
    request.nextUrl.searchParams.get("username")?.trim() || "kenji0011";

  // Basic GitHub username validation
  if (!/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
    return NextResponse.json(
      { error: "Invalid GitHub username" },
      { status: 400 }
    );
  }

  try {
    const contributions = await getGitHubContributions(username);
    const total = contributions.reduce((sum, day) => sum + day.count, 0);

    return NextResponse.json(
      { total, contributions },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Failed to fetch GitHub contributions";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
