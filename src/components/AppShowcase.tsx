import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { chartData, pieData, recentActivity, nearbyEntities, socialFeed } from "../data/mockData";

const tabs = [
  { id: "mobile", label: "Application mobile" },
  { id: "dashboard", label: "Dashboard web" },
];

const CustomTooltip: React.FC<{
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0f1629] border border-white/10 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-white/60 text-xs mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {entry.value.toLocaleString("fr-FR")}
        </p>
      ))}
    </div>
  );
};

const MobilePreview: React.FC = () => (
  <div className="flex justify-center">
    <div className="w-full max-w-[320px] bg-[#0f1629] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-white font-semibold text-sm">À proximité</p>
          <span className="text-[#40E0D0] text-xs">Voir tout</span>
        </div>
        <div className="relative h-36 rounded-xl overflow-hidden mb-3">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
            alt="Carte"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-[#007BFF] border-2 border-white shadow-lg animate-pulse" />
          </div>
        </div>
        <div className="space-y-2">
          {nearbyEntities.map((entity) => (
            <div
              key={entity.name}
              className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#007BFF]/30 to-[#40E0D0]/30" />
                <div>
                  <p className="text-white text-xs font-medium">{entity.name}</p>
                  <p className="text-white/40 text-[10px]">{entity.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#40E0D0] text-[10px]">{entity.distance}</p>
                <p className="text-white/50 text-[10px]">★ {entity.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4">
        <p className="text-white font-semibold text-sm mb-3">Fil social</p>
        {socialFeed.map((post) => (
          <div key={post.name} className="p-3 rounded-xl bg-white/5 mb-2">
            <p className="text-white text-xs font-medium">{post.name}</p>
            <p className="text-white/50 text-[10px] mt-1">{post.message}</p>
            <p className="text-[#40E0D0] text-[10px] mt-2">{post.likes} j&apos;aime</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DashboardPreview: React.FC = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {[
        { label: "Utilisateurs", value: "12 500", change: "+18%", color: "#007BFF" },
        { label: "Entités", value: "890", change: "+12%", color: "#7B1FA2" },
        { label: "Scans QR", value: "9 100", change: "+24%", color: "#40E0D0" },
        { label: "Revenus", value: "48 200 €", change: "+9%", color: "#92FE9D" },
      ].map((card) => (
        <motion.div
          key={card.label}
          whileHover={{ scale: 1.03 }}
          className="p-3 sm:p-4 rounded-xl bg-[#0f1629] border border-white/10"
        >
          <p className="text-white/50 text-[10px] sm:text-xs mb-1">{card.label}</p>
          <p className="text-white font-bold text-sm sm:text-lg">{card.value}</p>
          <p className="text-[10px] sm:text-xs mt-1" style={{ color: card.color }}>
            {card.change}
          </p>
        </motion.div>
      ))}
    </div>

    <div className="grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 p-4 rounded-xl bg-[#0f1629] border border-white/10">
        <p className="text-white font-semibold text-sm mb-4">Évolution des utilisateurs</p>
        <div className="h-48 sm:h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007BFF" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="mois" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="utilisateurs" name="Utilisateurs" stroke="#007BFF" fill="url(#colorUsers)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#0f1629] border border-white/10">
        <p className="text-white font-semibold text-sm mb-4">Répartition</p>
        <div className="h-48 sm:h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {pieData.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-white/50 text-[10px]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="p-4 rounded-xl bg-[#0f1629] border border-white/10">
      <p className="text-white font-semibold text-sm mb-3">Activité récente</p>
      <div className="space-y-2">
        {recentActivity.map((activity, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 text-xs"
          >
            <div>
              <span className="text-white font-medium">{activity.user}</span>
              <span className="text-white/50"> {activity.action} </span>
              <span className="text-[#40E0D0]">{activity.entity}</span>
            </div>
            <span className="text-white/30 text-[10px] shrink-0 ml-2">{activity.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const AppShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState("mobile");

  return (
    <section id="application" className="relative py-20 sm:py-28 bg-[#0a0f1e] overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#40E0D0] text-sm font-medium tracking-wider uppercase mb-4 block">
            Interfaces
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Mobile & Dashboard
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            Deux interfaces complémentaires pour une expérience utilisateur et
            une gestion administrative optimales.
          </p>
        </motion.div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 sm:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 ${
                  activeTab === tab.id ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={activeTab === "dashboard" ? "dashboard" : undefined}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 rounded-2xl bg-[#060a14]/80 border border-white/10 backdrop-blur-sm"
          >
            {activeTab === "mobile" ? <MobilePreview /> : <DashboardPreview />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AppShowcase;
