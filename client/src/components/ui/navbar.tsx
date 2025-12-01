import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="text-2xl font-bold tracking-tight flex items-center gap-1 text-primary">
              <span className="text-blue-500">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4V20M12 4L8 8M12 4L16 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"/>
                  <path d="M4 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 opacity-50"/>
                </svg>
              </span>
              Salix
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/pages" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              All Pages
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </Link>
            <Link href="/product" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Product
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden md:block text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
            Login
          </Link>
          <Button className="rounded-full px-6 py-2 h-auto bg-black text-white hover:bg-black/90 shadow-lg shadow-black/10 transition-all cursor-pointer">
            Get 14 Days Free Trial
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
