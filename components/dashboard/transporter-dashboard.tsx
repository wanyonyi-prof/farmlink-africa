"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, MapPin, Package, Loader2 } from "lucide-react";

type TransportJob = {
  id: string;
  route_origin: string;
  route_destination: string;
  departure_date: string | null;
  capacity_available: number | null;
  status: string;
  listing_id: string | null;
  transporter_id: string | null;
};

export function TransporterDashboard({ userId }: { userId: string }) {
  const [jobs, setJobs] = useState<TransportJob[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    // For this prototype, we fetch all available jobs
    const { data, error } = await supabase
      .from("transport_jobs")
      .select("*")
      .eq("status", "available")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setJobs(data);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleAcceptJob = async (jobId: string) => {
    const { error } = await supabase
      .from("transport_jobs")
      .update({ status: "accepted", transporter_id: userId })
      .eq("id", jobId);

    if (error) {
      toast.error("Failed to accept job");
    } else {
      toast.success("Job accepted! The farmer has been notified.");
      fetchJobs();
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/50 shadow-sm bg-forest-900 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-forest-100">My Vehicle Status</CardTitle>
            <Truck className="h-4 w-4 text-earth-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">Available</div>
            <p className="text-xs text-forest-300 mt-1">Ready to accept jobs</p>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available Jobs</CardTitle>
            <MapPin className="h-4 w-4 text-forest-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{jobs.length}</div>
            <p className="text-xs text-muted-foreground mt-1">In your region</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-heading">Available Transport Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-40 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center h-40 flex flex-col justify-center items-center text-muted-foreground border-2 border-dashed rounded-lg">
              <Truck className="h-8 w-8 text-forest-200 mb-2" />
              <p>No available transport jobs right now.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border rounded-lg hover:border-forest-300 transition-colors bg-white">
                  <div className="space-y-1 mb-4 sm:mb-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-forest-900">{job.route_origin}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="font-semibold text-forest-900">{job.route_destination}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {job.departure_date && <span>Date: {new Date(job.departure_date).toLocaleDateString()}</span>}
                      {job.capacity_available && <span>Capacity: {job.capacity_available} units</span>}
                    </div>
                  </div>
                  <Button onClick={() => handleAcceptJob(job.id)} className="bg-earth-500 hover:bg-earth-600 text-forest-950 font-semibold w-full sm:w-auto">
                    Accept Job
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}