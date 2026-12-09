import Link from "next/link";
import { Sprout, ArrowRight, Tractor, ShoppingCart, Truck, Stethoscope, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-forest-600 rounded-lg flex items-center justify-center">
              <Sprout className="h-5 w-5 text-white" />
            </div>
            <span className="font-heading text-xl font-bold text-forest-900 tracking-tight">
              FarmLink<span className="text-earth-500">Africa</span>
            </span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#marketplace" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Marketplace
            </Link>
            <Link href="#logistics" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Logistics
            </Link>
            <Link href="#extension" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Extension Services
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/sign-in" className="text-sm font-medium hover:text-forest-600 transition-colors">
              Sign In
            </Link>
            <Button asChild className="bg-forest-600 hover:bg-forest-700">
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-grain pt-24 pb-32">
          <div className="container relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-sm font-medium text-forest-700 mb-8 animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-forest-500 mr-2"></span>
              Connecting Kenya's Agriculture
            </div>
            
            <h1 className="font-heading text-5xl md:text-7xl font-extrabold tracking-tight text-forest-900 mb-6 leading-[1.1] animate-fade-up">
              The logistics layer for <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest-600 to-earth-500">
                African Agriculture.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-up" style={{ animationDelay: '100ms' }}>
              FarmLink connects farmers, buyers, transporters, and extension providers in one unified platform. Reduce post-harvest loss, access markets, and grow your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-up" style={{ animationDelay: '200ms' }}>
              <Button asChild size="lg" className="bg-forest-600 hover:bg-forest-700 h-12 px-8 text-base shadow-lg shadow-forest-600/20">
                <Link href="/sign-up">Join the Network <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base border-forest-200 hover:bg-forest-50">
                <Link href="/sign-in">I already have an account</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Roles Section (3 Columns) */}
        <section className="py-24 bg-white" id="roles">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
                Built for every link in the chain
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Whether you're harvesting, buying, moving, or advising—we have the tools you need to succeed.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Farmer Card */}
              <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-forest-50 flex items-center justify-center mb-4">
                    <Tractor className="h-6 w-6 text-forest-600" />
                  </div>
                  <CardTitle className="font-heading text-xl text-forest-900">For Farmers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">List your produce directly to buyers. Find reliable transport and get expert agronomy advice.</p>
                  <ul className="space-y-2">
                    {["List produce in seconds", "Find verified transport", "Request extension services"].map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-forest-800">
                        <CheckCircle2 className="h-4 w-4 text-forest-500 mr-2 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Buyer Card */}
              <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-earth-50 flex items-center justify-center mb-4">
                    <ShoppingCart className="h-6 w-6 text-earth-600" />
                  </div>
                  <CardTitle className="font-heading text-xl text-forest-900">For Buyers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">Source high-quality produce directly from farmers. Post requirements and get matched instantly.</p>
                  <ul className="space-y-2">
                    {["Access fresh produce", "Post bulk requirements", "Track deliveries in real-time"].map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-forest-800">
                        <CheckCircle2 className="h-4 w-4 text-earth-500 mr-2 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Transporter Card */}
              <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-forest-50 flex items-center justify-center mb-4">
                    <Truck className="h-6 w-6 text-forest-600" />
                  </div>
                  <CardTitle className="font-heading text-xl text-forest-900">For Transporters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">Never drive empty again. Browse available jobs, accept routes, and grow your logistics business.</p>
                  <ul className="space-y-2">
                    {["Browse local jobs", "Accept trips instantly", "Optimize your routes"].map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-forest-800">
                        <CheckCircle2 className="h-4 w-4 text-forest-500 mr-2 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Extension Services Highlight */}
        <section className="py-24 bg-forest-900 text-white overflow-hidden relative" id="extension">
          <div className="absolute inset-0 bg-grain opacity-20"></div>
          <div className="container relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-800 border border-forest-700 text-sm font-medium text-earth-300 mb-6">
                  <Stethoscope className="h-4 w-4" /> Extension Services
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                  Expert advice, right when you need it.
                </h2>
                <p className="text-forest-100 text-lg mb-8 leading-relaxed">
                  Connect directly with certified agronomists and veterinary officers. From pest control to soil health, get the guidance you need to maximize your yield.
                </p>
                <Button asChild size="lg" className="bg-earth-500 hover:bg-earth-600 text-forest-950 font-semibold h-12 px-8">
                  <Link href="/sign-up">Request an Extension Officer</Link>
                </Button>
              </div>
              <div className="bg-forest-800/50 border border-forest-700 p-8 rounded-2xl backdrop-blur-sm">
                <div className="space-y-4">
                  {[
                    { title: "Crop Disease Diagnosis", desc: "Upload photos and get immediate feedback." },
                    { title: "Soil Testing & Fertility", desc: "Learn what your soil actually needs." },
                    { title: "Post-Harvest Handling", desc: "Reduce waste and improve quality." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 items-start p-4 rounded-xl bg-forest-900/50 border border-forest-800">
                      <ShieldCheck className="h-6 w-6 text-earth-400 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-sm text-forest-200">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-white">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 bg-forest-600 rounded flex items-center justify-center">
              <Sprout className="h-4 w-4 text-white" />
            </div>
            <span className="font-heading font-semibold text-forest-900">FarmLink Africa</span>
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} FarmLink Africa. Built for Kenyan Agriculture.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-forest-600">Privacy</Link>
            <Link href="#" className="hover:text-forest-600">Terms</Link>
            <Link href="#" className="hover:text-forest-600">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}