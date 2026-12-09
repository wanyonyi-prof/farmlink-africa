"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Stethoscope, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";

type ExtensionRequest = {
  id: string;
  issue_type: string;
  description: string;
  preferred_date: string | null;
  status: string;
  created_at: string;
};

export function ExtensionDashboard({ userId }: { userId: string }) {
  const [requests, setRequests] = useState<ExtensionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const supabase = createClient();

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("extension_requests")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setRequests(data);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAcceptRequest = async (requestId: string) => {
    const { error } = await supabase
      .from("extension_requests")
      .update({ status: "assigned" })
      .eq("id", requestId);

    if (error) {
      toast.error("Failed to accept request");
    } else {
      toast.success("Request accepted! Farmer notified.");
      fetchRequests();
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/50 shadow-sm bg-forest-900 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-forest-100">Provider Status</CardTitle>
            <Stethoscope className="h-4 w-4 text-earth-400" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mt-2">
              <div className="text-xl font-bold text-white">
                {isAvailable ? "Available for visits" : "Currently unavailable"}
              </div>
              <Switch checked={isAvailable} onCheckedChange={setIsAvailable} className="data-[state=checked]:bg-earth-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Requests</CardTitle>
            <AlertCircle className="h-4 w-4 text-earth-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{requests.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Farmers waiting for help</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-heading">Incoming Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-40 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading requests...
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center h-40 flex flex-col justify-center items-center text-muted-foreground border-2 border-dashed rounded-lg">
              <CheckCircle2 className="h-8 w-8 text-forest-200 mb-2" />
              <p>No pending requests right now.</p>
              <p className="text-sm mt-1">You're all caught up!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="flex flex-col sm:flex-row justify-between items-start p-4 border rounded-lg hover:border-forest-300 transition-colors bg-white">
                  <div className="space-y-2 mb-4 sm:mb-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-earth-300 text-earth-700 bg-earth-50 capitalize">
                        {req.issue_type.replace("_", " ")}
                      </Badge>
                      {req.preferred_date && (
                        <span className="text-xs text-muted-foreground">
                          Preferred: {new Date(req.preferred_date).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-forest-900 font-medium">{req.description}</p>
                  </div>
                  <Button onClick={() => handleAcceptRequest(req.id)} className="bg-earth-500 hover:bg-earth-600 text-forest-950 font-semibold w-full sm:w-auto shrink-0">
                    Accept Request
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