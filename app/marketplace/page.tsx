import { AppLayout } from "@/components/shared/app-layout";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, MapPin, Scale } from "lucide-react";

export default async function MarketplacePage() {
  const supabase = await createClient();
  
  // Fetch all active listings from all farmers
  const { data: listings } = await supabase
    .from("produce_listings")
    .select(`
      *,
      users:farmer_id (full_name, location)
    `)
    .eq("status", "active")
    .order("created_at", { ascending: false });

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="font-heading text-3xl font-bold text-forest-900">Marketplace</h1>
          <p className="text-muted-foreground mt-1">Browse fresh produce directly from farmers across Kenya.</p>
        </div>

        {listings && listings.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <Card key={listing.id} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl capitalize font-heading text-forest-900">{listing.crop_type}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Sprout className="h-3 w-3" /> {listing.users?.full_name || "Farmer"}
                      </CardDescription>
                    </div>
                    <Badge className="bg-forest-100 text-forest-800 hover:bg-forest-100">Active</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-forest-700 font-medium">
                    <Scale className="h-4 w-4" /> {listing.quantity} {listing.unit} available
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-earth-500" /> {listing.pickup_location}
                  </div>
                  <div className="pt-3 mt-3 border-t border-border/50">
                    <p className="text-lg font-bold text-forest-900">
                      {listing.price_expectation ? `KES ${listing.price_expectation.toLocaleString()}` : "Negotiable"}
                      <span className="text-xs font-normal text-muted-foreground ml-1">/ {listing.unit}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-xl bg-white">
            <Sprout className="h-10 w-10 text-forest-200 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-forest-900">No produce listed yet</h3>
            <p className="text-muted-foreground">Check back later or ask a farmer to list their harvest.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}