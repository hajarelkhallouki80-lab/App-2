/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface ChartProps {
  data: { label: string; value: number; color?: string }[];
}

export const PipelineFunnelChart: React.FC<ChartProps> = ({ data }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div className="w-full">
      <h4 className="text-sm font-medium text-slate-500 mb-4 uppercase tracking-wider font-mono">Entonnoir de Recrutement</h4>
      <div className="space-y-4">
        {data.map((item, idx) => {
          const percentage = Math.round((item.value / maxValue) * 100);
          return (
            <div
              key={idx}
              className="relative p-1"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex justify-between items-center text-sm mb-1.5 font-sans">
                <span className="font-semibold text-slate-800 flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full inline-block"
                    style={{ backgroundColor: item.color || '#3b82f6' }}
                  />
                  {item.label}
                </span>
                <span className="font-mono text-slate-500 text-xs bg-slate-100 px-2 py-0.5 rounded-full font-bold">
                  {item.value} candidatures ({percentage}%)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative shadow-inner">
                <div
                  className="h-full rounded-lg transition-all duration-750 ease-out"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color || '#3b82f6',
                    opacity: hoveredIndex === idx ? 0.95 : 0.8
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MonthlyActivityChart: React.FC = () => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'];
  const values = [25, 42, 38, 65, 84, 91];
  const maxValue = Math.max(...values);
  const [activeBar, setActiveBar] = useState<number | null>(null);

  return (
    <div className="w-full">
      <h4 className="text-sm font-medium text-slate-500 mb-4 uppercase tracking-wider font-mono">Volume Mensuel de Candidatures</h4>
      <div className="flex items-end justify-between h-48 pt-6 border-b border-l border-slate-200 px-4">
        {months.map((label, idx) => {
          const heightPercent = (values[idx] / maxValue) * 100;
          return (
            <div key={idx} className="flex flex-col items-center flex-1 group">
              <div className="relative w-full flex justify-center h-40 items-end">
                {activeBar === idx && (
                  <div className="absolute bottom-full mb-2 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded shadow-lg font-mono z-10 animate-fade-in whitespace-nowrap">
                    +{values[idx]} demandes
                  </div>
                )}
                <div
                  className="w-10 rounded-t-md cursor-pointer transition-all duration-300 bg-linear-to-t from-indigo-600 to-indigo-400 group-hover:from-indigo-500 group-hover:to-indigo-300"
                  style={{ height: `${heightPercent}%` }}
                  onMouseEnter={() => setActiveBar(idx)}
                  onMouseLeave={() => setActiveBar(null)}
                />
              </div>
              <span className="text-xs font-medium text-slate-600 mt-2 font-sans">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
