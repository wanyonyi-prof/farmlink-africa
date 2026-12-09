import { AppLayout } from "@/components/shared/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, Bug, Leaf, Droplets, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const services = [
  {
    title: "Crop Disease Diagnosis",
    description: "Identify pests and diseases affecting your crops and get treatment recommendations.",
    icon: <Bug className="h-6 w-6 text-earth-600" />,
  },
  {
    title: "Soil Health & Fertility",
    description: "Understand your soil composition and learn how to optimize fertilizer use.",
    icon: <Leaf className="h-6 w-6 text-forest-600" />,
  },
  {
    title: "Post-Harvest Handling",
    description: "Learn best practices for storage and handling to reduce post-harvest losses.",
    icon: <Droplets className="h-6 w-6 text-blue-500" />,
  },
];

export default function ExtensionPage() {
  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-forest-900">Extension Services</h1>
            <p className="text-muted-foreground mt-1">Connect with certified agronomists and veterinary officers.</p>
          </div>
          <Button asChild className="bg-earth-500 hover:bg-earth-600 text-forest-950 font-semibold">
            <Link href="/dashboard">Request an Officer <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <Card key={i} className="border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center mb-2">
                  {service.icon}
                </div>
                <CardTitle className="font-heading text-lg text-forest-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-forest-900 text-white border-none mt-8">
          <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl font-heading font-bold">Need expert advice on your farm?</h2>
              <p className="text-forest-100">Our network of certified extension providers is ready to help.</p>
            </div>
            <Button asChild size="lg" className="bg-earth-500 hover:bg-earth-600 text-forest-950 font-semibold shrink-0">
              <Link href="/dashboard">Request Extension Service</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}