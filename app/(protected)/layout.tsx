import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/shared/navbar";

// ✅ THIS LINE FIXES THE VERCEL PRERENDER ERROR FOR ALL PAGES INSIDE
export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/sign-in");

  const { data: profile } = await supabase
    .from("users")
    .select("full_name, role, email")
    .eq("id", user.id)
    .single();

  if (!profile) {
    await supabase.auth.signOut();
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen bg-muted/10 flex flex-col">
      <Navbar user={profile} />
      <main className="flex-1 container py-8">
        {children}
      </main>
    </div>
  );
}