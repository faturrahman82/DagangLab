"use client";

import dynamic from "next/dynamic";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { UserAnalytics } from "@/lib/supabase/types";

export function PerformanceChart({ data }: { data: UserAnalytics["chart"] }) {
  return <ClientChart data={data} />;
}

function PerformanceChartInner({ data }: { data: UserAnalytics["chart"] }) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <AreaChart data={data} margin={{ bottom: 0, left: 0, right: 0, top: 10 }}>
          <defs>
            <linearGradient id="profit" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="omzet" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" />
          <XAxis dataKey="day" stroke="#64748B" tickLine={false} />
          <YAxis stroke="#64748B" tickFormatter={(value) => `${Number(value) / 1000}k`} tickLine={false} />
          <Tooltip />
          <Area dataKey="revenue" fill="url(#omzet)" name="Omzet" stroke="#2563EB" strokeWidth={3} />
          <Area dataKey="profit" fill="url(#profit)" stroke="#10B981" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const ClientChart = dynamic(() => Promise.resolve(PerformanceChartInner), {
  loading: () => <div className="h-80 w-full rounded-3xl bg-surface-soft" />,
  ssr: false,
});
