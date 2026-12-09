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

export function PostRequirementDialog({ onSuccess }: { onSuccess: () => void }) {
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
      return;
    }

    const { error } = await supabase.from("buyer_requests").insert({
      buyer_id: user.id,
      crop_type: formData.get("crop_type"),
      quantity: Number(formData.get("quantity")),
      unit: formData.get("unit"),
      delivery_location: formData.get("delivery_location"),
      needed_by: formData.get("needed_by") || null,
      price_offer: Number(formData.get("price_offer")) || null,
      status: "active",
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Requirement posted successfully!");
      setOpen(false);
      onSuccess();
    }
    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-forest-600 hover:bg-forest-700">
          <Plus className="mr-2 h-4 w-4" /> Post Requirement
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Post a Requirement</DialogTitle>
          <DialogDescription>
            Tell farmers what you need and get matched with fresh produce.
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
            <Label htmlFor="delivery_location">Delivery Location</Label>
            <Input id="delivery_location" name="delivery_location" required placeholder="e.g. Nairobi, CBD" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price_offer">Price Offer (KES per unit)</Label>
              <Input id="price_offer" name="price_offer" type="number" placeholder="e.g. 4500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="needed_by">Needed By</Label>
              <Input id="needed_by" name="needed_by" type="date" />
            </div>
          </div>

          <Button type="submit" className="w-full bg-forest-600 hover:bg-forest-700 mt-2" disabled={loading}>
            {loading ? "Posting..." : "Post Requirement"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}