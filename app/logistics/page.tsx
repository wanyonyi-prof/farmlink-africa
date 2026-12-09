import { AppLayout } from "@/components/shared/app-layout";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function LogisticsPage() {
  const supabase = await createClient();
  
  const { data: jobs } = await supabase
    .from("transport_jobs")
    .select(`
      *,
      produce_listings (crop_type, quantity, unit)
    `)
    .eq("status", "available")
    .order("created_at", { ascending: false });

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-forest-900">Logistics</h1>
            <p className="text-muted-foreground mt-1">Available transport jobs across the region.</p>
          </div>
          <Button asChild className="bg-forest-600 hover:bg-forest-700">
            <Link href="/dashboard">Go to My Dashboard</Link>
          </Button>
        </div>

        {jobs && jobs.length > 0 ? (
          <div className="grid gap-4">
            {jobs.map((job) => (
              <Card key={job.id} className="border-border/50 shadow-sm hover:border-forest-300 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-earth-50 text-earth-700 border-earth-200">Transport Job</Badge>
                        {job.produce_listings && (
                          <span className="text-sm font-medium text-forest-800 capitalize">
                            {job.produce_listings.crop_type} ({job.produce_listings.quantity} {job.produce_listings.unit})
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-forest-900 flex items-center gap-2">
                        {job.route_origin} <span className="text-muted-foreground font-normal">→</span> {job.route_destination}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Pickup</span>
                        {job.departure_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {new Date(job.departure_date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button asChild variant="outline" className="border-forest-200 text-forest-700 hover:bg-forest-50">
                      <Link href="/dashboard">View & Accept</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-xl bg-white">
            <Truck className="h-10 w-10 text-forest-200 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-forest-900">No transport jobs available</h3>
            <p className="text-muted-foreground">Check back later for new logistics opportunities.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}