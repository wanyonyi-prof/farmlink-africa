"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ListProduceDialog({ onSuccess }: { onSuccess: () => void }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      toast.error("You must be logged in.");
      setLoading(false);
      return;
    }

    const pickupLocation = formData.get("pickup_location") as string;
    const destination = formData.get("destination") as string;
    const availableDate = formData.get("available_date") as string;

    // 1. Insert the produce listing
    const { data: listing, error: listingError } = await supabase
      .from("produce_listings")
      .insert({
        farmer_id: user.id,
        crop_type: formData.get("crop_type"),
        quantity: Number(formData.get("quantity")),
        unit: formData.get("unit"),
        pickup_location: pickupLocation,
        destination: destination || "Not specified",
        price_expectation: Number(formData.get("price_expectation")) || null,
        available_date: availableDate || null,
        status: "active",
      })
      .select()
      .single();

    if (listingError) {
      toast.error(listingError.message);
      setLoading(false);
      return;
    }

    // 2. Auto-create a transport job if a destination is provided
    if (destination && listing) {
      const { error: transportError } = await supabase.from("transport_jobs").insert({
        listing_id: listing.id,
        route_origin: pickupLocation,
        route_destination: destination,
        departure_date: availableDate || null,
        capacity_available: Number(formData.get("quantity")),
        status: "available",
      });

      if (transportError) {
        console.error("Failed to create transport job:", transportError);
      }
    }

    toast.success("Produce listed and transport job created!");
    setOpen(false);
    onSuccess();
    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-forest-600 hover:bg-forest-700">
          <Plus className="mr-2 h-4 w-4" /> List Produce
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">List New Produce</DialogTitle>
          <DialogDescription>
            Enter the details of your harvest to connect with buyers.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="crop_type">Crop Type</Label>
              <Select name="crop_type" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="maize">Maize</SelectItem>
                  <SelectItem value="beans">Beans</SelectItem>
                  <SelectItem value="potatoes">Potatoes</SelectItem>
                  <SelectItem value="tomatoes">Tomatoes</SelectItem>
                  <SelectItem value="kale">Kale (Sukuma Wiki)</SelectItem>
                  <SelectItem value="onions">Onions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <div className="flex gap-2">
                <Input id="quantity" name="quantity" type="number" required min="1" placeholder="e.g. 500" />
                <Select name="unit" defaultValue="kg">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kg">kg</SelectItem>
                    <SelectItem value="bags">bags</SelectItem>
                    <SelectItem value="tons">tons</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pickup_location">Pickup Location (Farm)</Label>
            <Input id="pickup_location" name="pickup_location" required placeholder="e.g. Nakuru, Rongai" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination">Preferred Destination (Optional)</Label>
            <Input id="destination" name="destination" placeholder="e.g. Nairobi, Wakulima Market" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price_expectation">Price (KES per unit)</Label>
              <Input id="price_expectation" name="price_expectation" type="number" placeholder="e.g. 4500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="available_date">Available Date</Label>
              <Input id="available_date" name="available_date" type="date" />
            </div>
          </div>

          <Button type="submit" className="w-full bg-forest-600 hover:bg-forest-700 mt-2" disabled={loading}>
            {loading ? "Listing..." : "Confirm Listing"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}