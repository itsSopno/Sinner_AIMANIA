import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, CartesianGrid
} from 'recharts';

const AnalyticsCharts = () => {
  const [userData, setUserData] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const [userRes, salesRes] = await Promise.all([
          axios.get('https://server-3-smoky.vercel.app/data'),
          axios.get('https://server-3-smoky.vercel.app/buyerdata')
        ]);

        setUserData(userRes.data);
        const processedData = processSalesData(salesRes.data);
        setSalesData(processedData);
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const processSalesData = (data) => {
    const counts = data.reduce((acc, curr) => {
      acc[curr.modelName] = (acc[curr.modelName] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(counts).map(key => ({
      name: key,
      value: counts[key]
    })).sort((a, b) => b.value - a.value).slice(0, 5);
  };

  const COLORS = ['#8116e0', '#d0ff00', '#00C49F', '#FFBB28', '#FF8042'];

  const stats = [
    { label: "Total Users", value: userData.length, sub: "+12.5% vs LW", color: "#d0ff00" },
    { label: "Total Sales", value: salesData.reduce((acc, curr) => acc + curr.value, 0), sub: "Stable Performance", color: "#8116e0" },
    { label: "System Uptime", value: "99.9%", sub: "Industrial Grade", color: "#00C49F" },
    { label: "Global Nodes", value: "24", sub: "Active Regions", color: "#FFBB28" },
  ];

  const recentActivity = [
    { title: "NEW_USER_CONNECTED", time: "2m ago", desc: "User from region ASIA_PACIFIC connected.", status: "SUCCESS" },
    { title: "MODEL_DEPLO_READY", time: "15m ago", desc: "Neural Engine v2.4 initialized successfully.", status: "STABLE" },
    { title: "DB_SYNC_COMPLETE", time: "45m ago", desc: "Syncing 1,420 delta records to cluster_01.", status: "SUCCESS" },
    { title: "W_LATENCY_SPIKE", time: "1h ago", desc: "Temporary latency spike detected in US_EAST_1.", status: "WARNING" },
  ];
  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#d0ff00]/20 border-t-[#d0ff00] rounded-full animate-spin" />
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.4em]">Initializing_Kernel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-12 text-white font-sans max-w-7xl mx-auto">

      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">
            Analytics<span className="text-[#d0ff00]">_Kernel</span>
          </h2>
          <p className="text-[10px] font-mono text-gray-500 mt-2 tracking-[0.3em] uppercase">
            Platform telemetry // Live Data Stream
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-sm">
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-gray-600 uppercase">System Status</span>
            <span className="text-[10px] font-black text-[#d0ff00] uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#d0ff00] rounded-full animate-pulse" />
              Operational_Stable
            </span>
          </div>
        </div>
      </div>

      {/* 2. Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white/[0.02] border border-white/10 p-6 relative overflow-hidden hover:bg-white/[0.04] transition-all"
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-4xl font-black italic tracking-tighter" style={{ color: stat.color }}>{i + 1}</span>
            </div>
            <p className="text-[9px] font-mono text-gray-500 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <h4 className="text-3xl font-black tracking-tighter mb-1">{stat.value}</h4>
            <p className="text-[8px] font-mono opacity-50 uppercase tracking-widest">{stat.sub}</p>
            <div className="absolute bottom-0 left-0 w-full h-[2px] opacity-20" style={{ backgroundColor: stat.color }} />
          </motion.div>
        ))}
      </div>

      {/* 3. Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* CHARTS (Bar & Pie) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Bar Chart */}
            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.2em]">User Registration Volume</h3>
                <span className="text-[8px] font-mono text-gray-600">Metric: Total_Count</span>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[{ name: 'TOTAL', count: userData.length }]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="name" stroke="#444" fontSize={10} hide />
                    <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0px' }}
                      itemStyle={{ fontSize: '10px', color: '#d0ff00', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="count" fill="#d0ff00" radius={[0, 0, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.2em]">Market Distribution</h3>
                <span className="text-[8px] font-mono text-gray-600">Metric: Top_5_Models</span>
              </div>
              <div className="h-[250px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={salesData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {salesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '0px', fontSize: '10px' }} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Custom Overlay for Pie Center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[8px] font-mono text-gray-600 uppercase">Sales</span>
                  <span className="text-xl font-black">78%</span>
                </div>
              </div>
            </div>

          </div>

          {/* Activity Feed Implementation */}
          <div className="bg-[#0c0c0c] border border-white/10 p-8 rounded-sm overflow-hidden relative">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-2">
                <span className="w-1 h-3 bg-[#8116e0]" />
                Internal Activity Logs
              </h3>
              <div className="h-[1px] flex-grow mx-4 bg-white/5" />
              <span className="text-[8px] font-mono text-gray-600 animate-pulse">STREAM_LIVE</span>
            </div>
            <div className="space-y-4">
              {recentActivity.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-start justify-between border-b border-white/[0.03] pb-4 group"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[8px] px-1 font-mono font-bold ${log.status === 'WARNING' ? 'bg-orange-500/10 text-orange-500' : 'bg-[#d0ff00]/10 text-[#d0ff00]'}`}>
                        [{log.title}]
                      </span>
                      <span className="text-[10px] text-gray-300 font-bold group-hover:text-white transition-colors uppercase tracking-wider">{log.desc}</span>
                    </div>
                    <span className="text-[8px] font-mono text-gray-600">{log.time} // NODE_ID: 884-AX</span>
                  </div>
                  <span className="text-[8px] font-mono text-gray-700 tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity uppercase">Trace: OK</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* SIDE VITALS & STATUS */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#0c0c0c] border border-white/10 p-8 rounded-sm relative overflow-hidden h-full">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-10 text-center">System Vitals_</h3>

            <div className="space-y-12">
              {[
                { label: "Core Processing Load", value: 42, color: "#d0ff00" },
                { label: "Neural API Latency", value: 18, color: "#8116e0" },
                { label: "Memory Saturation", value: 65, color: "#00C49F" },
                { label: "Encrypted Node Handshake", value: 89, color: "#FFBB28" }
              ].map((vital, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{vital.label}</span>
                    <span className="text-[10px] font-mono text-white" style={{ color: vital.color }}>{vital.value}%</span>
                  </div>
                  <div className="h-1 bg-white/[0.05] relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${vital.value}%` }}
                      transition={{ duration: 1.5, ease: "circOut", delay: i * 0.2 }}
                      className="h-full relative shadow-[0_0_10px_0_rgba(255,255,255,0.1)]"
                      style={{ backgroundColor: vital.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 border-t border-white/5 pt-8 text-center">
              <div className="inline-block p-4 border border-white/5 bg-white/[0.01]">
                <span className="text-[8px] font-mono text-gray-600 uppercase tracking-[0.5em]">Global Fingerprint</span>
                <p className="text-[10px] font-black text-white mt-1 uppercase tracking-[0.2em]">88:F2:1A:00:C4:E9</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsCharts;
