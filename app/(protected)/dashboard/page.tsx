export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { FarmerDashboard } from "@/components/dashboard/farmer-dashboard";
import { BuyerDashboard } from "@/components/dashboard/buyer-dashboard";
import { TransporterDashboard } from "@/components/dashboard/transporter-dashboard";
import { ExtensionDashboard } from "@/components/dashboard/extension-dashboard";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/sign-in");

  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  const role = profile?.role || "farmer";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-forest-900 capitalize">
          {role.replace("_", " ")} Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, <span className="font-medium text-forest-800">{profile?.full_name}</span>.
        </p>
      </div>

      {/* Render specific dashboard based on role */}
      {role === "farmer" && <FarmerDashboard userId={user.id} />}
      {role === "buyer" && <BuyerDashboard userId={user.id} />}
      {role === "transporter" && <TransporterDashboard userId={user.id} />}
      {role === "extension_provider" && <ExtensionDashboard userId={user.id} />}
    </div>
  );
}