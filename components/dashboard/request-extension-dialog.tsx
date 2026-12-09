"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

export function RequestExtensionDialog({ onSuccess }: { onSuccess: () => void }) {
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

    const { error } = await supabase.from("extension_requests").insert({
      farmer_id: user.id,
      issue_type: formData.get("issue_type"),
      description: formData.get("description"),
      preferred_date: formData.get("preferred_date") || null,
      status: "pending",
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Extension request submitted!");
      setOpen(false);
      onSuccess();
    }
    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-forest-200 hover:bg-forest-50">
          <Plus className="mr-2 h-4 w-4" /> Request Extension
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Request Extension Service</DialogTitle>
          <DialogDescription>
            Describe your issue and an expert will get back to you.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="issue_type">Issue Type</Label>
            <Select name="issue_type" required>
              <SelectTrigger>
                <SelectValue placeholder="Select issue" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="crop_disease">Crop Disease</SelectItem>
                <SelectItem value="pest_control">Pest Control</SelectItem>
                <SelectItem value="soil_health">Soil Health</SelectItem>
                <SelectItem value="post_harvest">Post-Harvest Handling</SelectItem>
                <SelectItem value="livestock">Livestock Health</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              name="description" 
              required 
              placeholder="Please describe what you are seeing on your farm..."
              className="resize-none"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferred_date">Preferred Date</Label>
            <Input id="preferred_date" name="preferred_date" type="date" />
          </div>
          <Button type="submit" className="w-full bg-forest-600 hover:bg-forest-700 mt-2" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}