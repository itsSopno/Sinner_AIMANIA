import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid
} from 'recharts';

const focusRing =
  'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]';

const card = 'bg-[#19191b] border border-white/[0.08] rounded-xl p-6';

const tick = { fill: '#85858b', fontSize: 12, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' };

const truncate = (s) => (s && s.length > 18 ? `${s.slice(0, 17)}…` : s);

const AnalyticsCharts = () => {
  const [userData, setUserData] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [userRes, salesRes] = await Promise.all([
        axios.get('https://server-3-smoky.vercel.app/data'),
        axios.get('https://server-3-smoky.vercel.app/buyerdata')
      ]);

      setUserData(userRes.data);
      setPurchases(salesRes.data);
      setSalesData(processSalesData(salesRes.data));
    } catch (err) {
      console.error("API Error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-sm text-[#a1a1a6]">
        Loading
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm text-[#a1a1a6]">Couldn't load analytics</p>
        <button
          type="button"
          onClick={load}
          className={`h-9 px-4 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 ${focusRing}`}
        >
          Try again
        </button>
      </div>
    );
  }

  const stats = [
    { label: 'Users', value: userData.length },
    { label: 'Purchases', value: purchases.length },
  ];

  const recent = purchases.slice(-5).reverse();

  return (
    <div className="p-4 md:p-8 space-y-8 text-[#ededed] font-sans max-w-7xl mx-auto">
      <h1 className="text-3xl leading-[1.15] font-medium">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className={card}>
                <p className="text-[13px] leading-5 text-[#85858b]">{stat.label}</p>
                <p className="mt-2 text-3xl leading-none font-medium tabular-nums">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Main chart */}
          <div className={card}>
            <h2 className="text-sm font-medium mb-6">Top models by purchases</h2>
            {salesData.length === 0 ? (
              <p className="py-24 text-center text-sm text-[#a1a1a6]">No purchases yet</p>
            ) : (
              <div
                className="h-[320px] w-full"
                role="img"
                aria-label="Bar chart of purchases for the top models"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesData} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 0 }}>
                    <CartesianGrid horizontal={false} stroke="rgba(237,237,237,0.08)" />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={tick}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={144}
                      axisLine={false}
                      tickLine={false}
                      tick={tick}
                      tickFormatter={truncate}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(237,237,237,0.04)' }}
                      formatter={(v) => [v, 'Purchases']}
                      contentStyle={{
                        backgroundColor: '#19191b',
                        border: '1px solid rgba(237,237,237,0.08)',
                        borderRadius: 8,
                        fontSize: 13,
                      }}
                      labelStyle={{ color: '#a1a1a6' }}
                      itemStyle={{ color: '#ededed' }}
                    />
                    <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]} animationDuration={400}>
                      {salesData.map((entry, index) => (
                        <Cell key={entry.name} fill={index === 0 ? '#d0ff00' : '#4a4a50'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Recent purchases */}
        <div className="lg:col-span-4">
          <div className={`${card} h-full`}>
            <h2 className="text-sm font-medium mb-4">Recent purchases</h2>
            {recent.length === 0 ? (
              <p className="py-8 text-sm text-[#a1a1a6]">No purchases yet</p>
            ) : (
              <ul>
                {recent.map((p, i) => (
                  <li
                    key={p._id || i}
                    className="flex items-start justify-between gap-4 py-3 border-b border-white/[0.08] last:border-b-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-[#ededed] truncate">{p.modelName}</p>
                      <p className="text-[13px] leading-5 text-[#85858b] truncate">{p.buyerName}</p>
                    </div>
                    <span className="text-[13px] leading-5 text-[#a1a1a6] tabular-nums shrink-0">
                      {p.price}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
