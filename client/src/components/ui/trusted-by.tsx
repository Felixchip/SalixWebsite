import { motion } from "framer-motion";

export function TrustedBy() {
  const companies = [
    { name: "Fyntra", opacity: "opacity-40" },
    { name: "Nexora", opacity: "opacity-60" },
    { name: "Fluxenta", opacity: "opacity-50" },
    { name: "Veltriq", opacity: "opacity-60" },
    { name: "Fyntra", opacity: "opacity-40" },
  ];

  return (
    <section className="py-16 md:py-24 px-4 border-t border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm md:text-base font-medium text-gray-500 mb-8">
            Trusted by 17,000+ founders & business owners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {/* Fyntra */}
            <div className="text-gray-300 font-semibold text-lg opacity-40">Fyntra</div>
            
            {/* Nexora */}
            <svg width="140" height="32" viewBox="0 0 140 32" fill="none" className="opacity-60">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" className="text-red-500" />
              <path d="M12 12L20 20M20 12L12 20" stroke="currentColor" strokeWidth="2" className="text-red-500" />
              <text x="32" y="22" fontSize="18" fontWeight="700" fill="currentColor" className="text-gray-900">
                Nexora
              </text>
            </svg>
            
            {/* Fluxenta */}
            <div className="text-gray-400 font-semibold text-lg opacity-50">Fluxenta</div>
            
            {/* Veltriq */}
            <div className="text-gray-400 font-semibold text-lg opacity-60">Veltriq</div>
            
            {/* Fyntra */}
            <div className="text-gray-300 font-semibold text-lg opacity-40">Fyntra</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
