import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isVerified } from "@/lib/verified";

export const dynamic = "force-dynamic";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ user: null }, { headers });

  const { data } = await supabase.auth.getUser();
  if (!data?.user) return NextResponse.json({ user: null }, { headers });

  const { data: profile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", data.user.id)
    .single();

  return NextResponse.json(
    {
      user: {
        username: profile?.username ?? data.user.email?.split("@")[0] ?? "user",
        verified: isVerified(data.user.id),
      },
    },
    { headers }
  );
}
