import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Inbox, 
  FolderKanban, 
  Activity, 
  CheckSquare, 
  Users, 
  MessageSquare,
  Bell,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  MoreHorizontal
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 4500 },
  { name: 'Fri', value: 6000 },
  { name: 'Sat', value: 5500 },
  { name: 'Sun', value: 7000 },
];

const smallChartData1 = [
  { val: 10 }, { val: 15 }, { val: 12 }, { val: 20 }, { val: 18 }, { val: 25 }, { val: 22 }
];

const smallChartData2 = [
  { val: 20 }, { val: 18 }, { val: 22 }, { val: 25 }, { val: 30 }, { val: 28 }, { val: 35 }
];

const smallChartData3 = [
  { val: 15 }, { val: 12 }, { val: 10 }, { val: 14 }, { val: 18 }, { val: 16 }, { val: 20 }
];

export function DashboardPreview() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      className="container mx-auto px-4 pb-20 relative z-20"
    >
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl shadow-black/5 border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-12 min-h-[600px]">
          {/* Sidebar */}
          <div className="col-span-2 border-r border-gray-50 p-6 flex flex-col gap-8 hidden md:flex">
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
              <span className="text-blue-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4V20M12 4L8 8M12 4L16 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              Salix
            </div>

            <div className="space-y-1">
              <SidebarItem icon={<Inbox className="w-4 h-4" />} label="Inbox" active badge="4" />
              <SidebarItem icon={<FolderKanban className="w-4 h-4" />} label="Project" />
              <SidebarItem icon={<Activity className="w-4 h-4" />} label="Activity" />
              <SidebarItem icon={<CheckSquare className="w-4 h-4" />} label="My task" />
              <SidebarItem icon={<Users className="w-4 h-4" />} label="Teams" />
              <SidebarItem icon={<MessageSquare className="w-4 h-4" />} label="Message" />
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-12 md:col-span-10 bg-gray-50/30 p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Search className="w-5 h-5" />
                  <Bell className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                    alt="User" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">Martin Jones</p>
                    <p className="text-xs text-gray-500">martin.j@email.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Balance Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2">Balance</p>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">$59,236.09</h3>
                  <p className="text-sm text-gray-500">
                    You've increased your sales by <span className="text-blue-500 font-medium">$59,236.09</span> this month
                  </p>
                </div>
                <div className="w-48 h-16">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <StatCard 
                title="Total Revenue" 
                value="$55,558.10" 
                trend="-4% vs last month" 
                trendUp={false}
                data={smallChartData1}
                color="#ef4444"
              />
              <StatCard 
                title="Total Customer" 
                value="7,368.59" 
                trend="+3% vs last month" 
                trendUp={true}
                data={smallChartData2}
                color="#3b82f6"
              />
              <StatCard 
                title="Total Transaction" 
                value="7,869.99" 
                trend="-2% vs last month" 
                trendUp={false}
                data={smallChartData3}
                color="#ef4444"
              />
            </div>

            {/* Bottom Section Placeholder */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-gray-900">Sales Pipeline</h4>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-gray-100 rounded text-gray-900">1W</span>
                    <span className="px-2 py-1 hover:bg-gray-50 rounded cursor-pointer">1M</span>
                    <span className="px-2 py-1 hover:bg-gray-50 rounded cursor-pointer">6M</span>
                    <span className="px-2 py-1 hover:bg-gray-50 rounded cursor-pointer">1Y</span>
                  </div>
                  <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    <Filter className="w-4 h-4" />
                    Filter
                  </div>
                </div>
              </div>
              <div className="h-32 flex items-center justify-center text-gray-300 border-2 border-dashed border-gray-100 rounded-xl">
                Chart Placeholder
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Chart Line Decoration on the right (outside the container in the main layout, but putting it here for simplicity or I'll move it to Hero) */}
      <div className="absolute top-0 -right-32 w-64 h-[600px] pointer-events-none hidden xl:block opacity-50">
         <svg width="100%" height="100%" viewBox="0 0 200 600" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M10 300 C 50 250, 100 350, 150 200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
         </svg>
      </div>
    </motion.div>
  );
}

function SidebarItem({ icon, label, active = false, badge }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <div className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}>
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="w-5 h-5 flex items-center justify-center bg-orange-500 text-white text-[10px] font-bold rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, data, color }: any) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <h4 className="text-xs font-medium text-gray-500 mb-2">{title}</h4>
      <div className="flex justify-between items-end">
        <div>
          <div className="text-xl font-bold text-gray-900 mb-1">{value}</div>
          <div className={`text-xs flex items-center gap-1 ${trendUp ? 'text-blue-500' : 'text-red-500'}`}>
            {trend}
          </div>
        </div>
        <div className="w-20 h-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.1}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="val" stroke={color} strokeWidth={2} fillOpacity={1} fill={`url(#gradient-${title})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
