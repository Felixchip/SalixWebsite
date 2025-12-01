import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none">
        <div className="absolute top-[-100px] right-[10%] w-[300px] h-[300px] bg-blue-100/50 rounded-full blur-3xl opacity-60 animate-pulse duration-1000" />
        <div className="absolute top-[-50px] left-[20%] w-[200px] h-[200px] bg-purple-100/50 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-sm font-medium text-gray-600">
              Join +1000 scaling business
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]"
          >
            The Smartest Way to
            <br />
            Bring Best ROI for{" "}
            <span className="relative inline-flex items-center">
              <span>Sa</span>
              <span className="relative">
                les
                <span className="absolute inset-0 bg-gradient-to-r from-transparent to-white/90 backdrop-blur-[2px]" />
              </span>
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
          >
            The smarter way to manage sales starts with using tools that streamline every step of the process
          </motion.p>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <Button className="relative rounded-full px-8 py-6 text-lg bg-black text-white hover:bg-black/90 shadow-2xl shadow-black/20 transition-all hover:scale-105 cursor-pointer">
                Get 14 Days Free Trial
              </Button>
            </div>
            <span className="text-sm text-gray-400">No Credit Card Required</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
