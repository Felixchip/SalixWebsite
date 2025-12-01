import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

const trafficData = [
  { name: "Google", value: 40, fill: "#3b82f6" },
  { name: "Facebook", value: 60, fill: "#ef4444" },
  { name: "X", value: 20, fill: "#06b6d4" },
];

const chartData1 = [
  { val: 10 }, { val: 15 }, { val: 12 }, { val: 20 }, { val: 18 }, { val: 25 }, { val: 22 }
];

const chartData2 = [
  { val: 20 }, { val: 18 }, { val: 22 }, { val: 25 }, { val: 30 }, { val: 28 }, { val: 35 }
];

const benefitCards = [
  {
    title: "Task & Activity Tracking",
    description: "Assign tasks, schedule meetings and track team activities",
  },
  {
    title: "Real-Time Visits",
    description: "Generate detailed reports on sales performance, team productivity",
  },
  {
    title: "Reporting & Analytics",
    description: "Enable seamless communication and file sharing among sales reps",
  },
];

export function Features() {
  return (
    <section className="py-20 md:py-32 px-4 bg-white relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-sm font-medium text-gray-600 mb-6">
            <Zap className="w-4 h-4" />
            Power Pack
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why businesses choose Salix
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Businesses choose Salix because it simplifies the complexity of sales management.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Today's Task Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Today's Task</h3>
            
            {/* Task Items */}
            <div className="space-y-4">
              {/* Task 1 */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">Designing team meeting</h4>
                <p className="text-xs text-gray-500 mb-2">09AM - 10AM</p>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center"
                      style={{
                        marginLeft: i > 0 ? "-8px" : "0",
                        zIndex: 3 - i,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Task 2 */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">Webflow Team</h4>
                <p className="text-xs text-gray-500 mb-2">08AM - 11AM</p>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center"
                      style={{
                        marginLeft: i > 0 ? "-8px" : "0",
                        zIndex: 3 - i,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Task 3 */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">Framer Team</h4>
                <p className="text-xs text-gray-500 mb-2">11AM - 12AM</p>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center"
                      style={{
                        marginLeft: i > 0 ? "-8px" : "0",
                        zIndex: 3 - i,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Traffic Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Traffic</h3>
            
            <div className="space-y-4">
              {/* Google Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-blue-500 h-8 rounded flex items-center justify-end pr-2">
                  <span className="text-xs font-semibold text-white">40%</span>
                </div>
              </div>

              {/* Facebook Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-red-500 h-8 rounded flex items-center justify-end pr-2">
                  <span className="text-xs font-semibold text-white">60%</span>
                </div>
              </div>

              {/* X Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-cyan-400 h-8 rounded flex items-center justify-end pr-2">
                  <span className="text-xs font-semibold text-white">20%</span>
                </div>
              </div>

              {/* Legend */}
              <div className="flex gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-gray-500">●</span>
                  <span className="text-xs text-gray-600">Google</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-gray-500">●</span>
                  <span className="text-xs text-gray-600">Facebook</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-gray-500">●</span>
                  <span className="text-xs text-gray-600">X</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sales Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Sales overview</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Stat 1 */}
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <p className="text-[11px] text-gray-500 mb-1">Total Transaction</p>
                <p className="text-lg font-bold text-gray-900 mb-1">7,869.99</p>
                <p className="text-[10px] text-red-500">-2% vs last month</p>
                <div className="w-full h-6 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData1}>
                      <defs>
                        <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="val" stroke="#ef4444" strokeWidth={1} fill="url(#grad1)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <p className="text-[11px] text-gray-500 mb-1">Total Customer</p>
                <p className="text-lg font-bold text-gray-900 mb-1">7,368.59</p>
                <p className="text-[10px] text-green-500">+3% vs last r</p>
                <div className="w-full h-6 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData2}>
                      <defs>
                        <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="val" stroke="#10b981" strokeWidth={1} fill="url(#grad2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <p className="text-[11px] text-gray-500 mb-1">Total Customer</p>
                <p className="text-lg font-bold text-gray-900 mb-1">7,368.59</p>
                <p className="text-[10px] text-green-500">+3% vs last month</p>
              </div>

              {/* Stat 4 */}
              <div className="bg-white rounded-xl p-3 border border-gray-100">
                <p className="text-[11px] text-gray-500 mb-1">Total Transac</p>
                <p className="text-lg font-bold text-gray-900 mb-1">7,869.99</p>
                <p className="text-[10px] text-red-500">-2% vs last r</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefitCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              className="p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
              <p className="text-gray-500 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
