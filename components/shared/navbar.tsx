"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Sprout, LogOut, User as UserIcon, LayoutDashboard, Store, Truck, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

interface NavbarProps {
  user: {
    full_name: string;
    role: string;
    email: string;
  };
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const supabase = createClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const roleIcons: Record<string, React.ReactNode> = {
    farmer: <Sprout className="h-4 w-4 mr-2" />,
    buyer: <Store className="h-4 w-4 mr-2" />,
    transporter: <Truck className="h-4 w-4 mr-2" />,
    extension_provider: <Stethoscope className="h-4 w-4 mr-2" />,
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 bg-forest-600 rounded-lg flex items-center justify-center">
              <Sprout className="h-5 w-5 text-white" />
            </div>
            <span className="font-heading text-lg font-bold text-forest-900 tracking-tight hidden sm:block">
              FarmLink<span className="text-earth-500">Africa</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-6 ml-4">
            <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            <Link href="/marketplace" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Marketplace
            </Link>
            <Link href="/logistics" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Logistics
            </Link>
            <Link href="/extension" className="text-sm font-medium text-muted-foreground hover:text-forest-600 transition-colors">
              Extension
            </Link>
          </nav>
        </div>

        {/* User Dropdown */}
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border border-forest-100">
                  <AvatarFallback className="bg-forest-50 text-forest-700 font-semibold">
                    {getInitials(user.full_name)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.full_name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem className="capitalize">
                  {roleIcons[user.role]}
                  {user.role.replace("_", " ")}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}