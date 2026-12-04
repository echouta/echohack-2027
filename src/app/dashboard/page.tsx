import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server"

// The page itself: this outer shell can be prerendered
export default function DashboardPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900 text-white">
      <Suspense fallback={<p>Loading...</p>}>
        <UserInfo />
      </Suspense>
    </main>
  );
}

// The per-person part: reads cookies, so it runs fresh for each visitor
// UserInfo Date.now() unstable despite await statements
async function UserInfo() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    redirect("/login");
  }


  return (
    <>
      <Suspense>
        <h1 className="text-3xl font-bold">You&#39;re logged in</h1 >
        <p className="mt-2">{data.claims.email}</p>
      </Suspense>
    </>
  );
}