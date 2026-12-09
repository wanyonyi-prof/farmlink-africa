"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { PostRequirementDialog } from "./post-requirement-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Store, ShoppingCart, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Requirement = {
  id: string;
  crop_type: string;
  quantity: number;
  unit: string;
  delivery_location: string;
  status: string;
  created_at: string;
  price_offer: number | null;
};

export function BuyerDashboard({ userId }: { userId: string }) {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchRequirements = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("buyer_requests")
      .select("*")
      .eq("buyer_id", userId)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setRequirements(data);
    }
    setLoading(false);
  }, [supabase, userId]);

  useEffect(() => {
    fetchRequirements();
  }, [fetchRequirements]);

  const activeRequests = requirements.filter((r) => r.status === "active").length;
  const totalVolume = requirements.reduce((sum, item) => sum + Number(item.quantity), 0);

  return (
    <div className="space-y-8">
      {/* Primary Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-border/50 shadow-sm">
        <div>
          <h2 className="text-xl font-heading font-semibold text-forest-900">My Requirements</h2>
          <p className="text-sm text-muted-foreground">Post what you need and get matched with farmers.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none border-forest-200 hover:bg-forest-50" asChild>
            <Link href="/marketplace"><Search className="mr-2 h-4 w-4" /> Browse Marketplace</Link>
          </Button>
          <div className="flex-1 sm:flex-none">
            <PostRequirementDialog onSuccess={fetchRequirements} />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Requests</CardTitle>
            <Store className="h-4 w-4 text-forest-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{activeRequests}</div>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Volume Needed</CardTitle>
            <ShoppingCart className="h-4 w-4 text-earth-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{totalVolume.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">units</span></div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-heading">Recent Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-40 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading your requests...
            </div>
          ) : requirements.length === 0 ? (
            <div className="text-center h-40 flex flex-col justify-center items-center text-muted-foreground border-2 border-dashed rounded-lg">
              <Store className="h-8 w-8 text-forest-200 mb-2" />
              <p>You haven't posted any requirements yet.</p>
              <p className="text-sm mt-1">Click "Post Requirement" to get started.</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Crop</TableHead>
                    <TableHead>Quantity Needed</TableHead>
                    <TableHead>Delivery Location</TableHead>
                    <TableHead>Price Offer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Date Posted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requirements.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium capitalize">{req.crop_type}</TableCell>
                      <TableCell>{req.quantity} {req.unit}</TableCell>
                      <TableCell>{req.delivery_location}</TableCell>
                      <TableCell>
                        {req.price_offer ? `KES ${req.price_offer.toLocaleString()}` : "Open to offers"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={req.status === "active" ? "default" : "secondary"} className={req.status === "active" ? "bg-earth-100 text-earth-800 hover:bg-earth-100" : ""}>
                          {req.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {new Date(req.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}