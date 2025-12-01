import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { DashboardPreview } from "@/components/ui/dashboard-preview";
import { TrustedBy } from "@/components/ui/trusted-by";
import { Features } from "@/components/ui/features";

export default function Home() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <DashboardPreview />
        <TrustedBy />
        <Features />
      </main>
      
      {/* Right Side Floating Decoration - Chart Scale */}
      <div className="hidden 2xl:block fixed right-10 top-1/2 -translate-y-1/2 h-[600px] w-64 pointer-events-none select-none z-0 opacity-50">
        <div className="absolute right-0 top-0 h-full flex flex-col justify-between text-xs text-gray-300 font-mono text-right pr-4">
          <span>70K</span>
          <span>60K</span>
          <span>50K</span>
          <span>40K</span>
          <span>30K</span>
          <span>20K</span>
          <span>0</span>
        </div>
        
        {/* Decorative Line Chart */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <path 
            d="M-50 600 C 0 550, 50 580, 100 500 S 150 450, 200 300 S 250 100, 300 0" 
            stroke="url(#gradient-line)" 
            strokeWidth="2" 
            fill="none"
            strokeDasharray="4 4"
          />
          <defs>
            <linearGradient id="gradient-line" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#e5e7eb" stopOpacity="1" />
              <stop offset="100%" stopColor="#e5e7eb" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Points */}
        <div className="absolute top-[50%] left-[60%] w-3 h-3 bg-white border-2 border-gray-200 rounded-full shadow-sm" />
      </div>
    </div>
  );
}
