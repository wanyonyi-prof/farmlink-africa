"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { ListProduceDialog } from "./list-produce-dialog";
import { RequestExtensionDialog } from "./request-extension-dialog";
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
import { Sprout, Truck, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Listing = {
  id: string;
  crop_type: string;
  quantity: number;
  unit: string;
  pickup_location: string;
  status: string;
  created_at: string;
  price_expectation: number | null;
};

export function FarmerDashboard({ userId }: { userId: string }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchListings = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("produce_listings")
      .select("*")
      .eq("farmer_id", userId)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setListings(data);
    }
    setLoading(false);
  }, [supabase, userId]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const activeListings = listings.filter((l) => l.status === "active").length;
  const totalVolume = listings.reduce((sum, item) => sum + Number(item.quantity), 0);

  return (
    <div className="space-y-8">
      {/* Primary Action Bar */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white p-6 rounded-xl border border-border/50 shadow-sm">
        <div>
          <h2 className="text-xl font-heading font-semibold text-forest-900">My Produce</h2>
          <p className="text-sm text-muted-foreground">Manage your harvest and connect with buyers.</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full xl:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none border-forest-200 hover:bg-forest-50" asChild>
            <Link href="/logistics"><Truck className="mr-2 h-4 w-4" /> Find Transport</Link>
          </Button>
          
          <RequestExtensionDialog onSuccess={() => {
             toast.success("Check your email for updates from our team.");
          }} />

          <div className="flex-1 sm:flex-none">
            <ListProduceDialog onSuccess={fetchListings} />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Listings</CardTitle>
            <Sprout className="h-4 w-4 text-forest-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{activeListings}</div>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Volume</CardTitle>
            <Truck className="h-4 w-4 text-earth-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-forest-900">{totalVolume.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">units</span></div>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm bg-forest-900 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-forest-100">Matched Deals</CardTitle>
            <ArrowRight className="h-4 w-4 text-earth-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">0</div>
            <p className="text-xs text-forest-300">Keep listing to get matched</p>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-heading">Recent Listings</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-40 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading your produce...
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center h-40 flex flex-col justify-center items-center text-muted-foreground border-2 border-dashed rounded-lg">
              <Sprout className="h-8 w-8 text-forest-200 mb-2" />
              <p>You haven't listed any produce yet.</p>
              <p className="text-sm mt-1">Click "List Produce" to get started.</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Crop</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Pickup Location</TableHead>
                    <TableHead>Price Expectation</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Date Listed</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listings.map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell className="font-medium capitalize">{listing.crop_type}</TableCell>
                      <TableCell>{listing.quantity} {listing.unit}</TableCell>
                      <TableCell>{listing.pickup_location}</TableCell>
                      <TableCell>
                        {listing.price_expectation ? `KES ${listing.price_expectation.toLocaleString()}` : "Negotiable"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={listing.status === "active" ? "default" : "secondary"} className={listing.status === "active" ? "bg-forest-100 text-forest-800 hover:bg-forest-100" : ""}>
                          {listing.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {new Date(listing.created_at).toLocaleDateString()}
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