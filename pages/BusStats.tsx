
import React, { useState, useEffect } from 'react';
import { Fuel, ShieldCheck, Wrench, Thermometer, Zap, AlertCircle } from 'lucide-react';
import { getBusMaintenanceTips } from '../geminiService';

const BusStatsPage: React.FC = () => {
  const [tips, setTips] = useState<string>("Loading AI Maintenance Tips...");

  const stats = {
    mileage: 45200,
    fuelLevel: 68,
    engineHealth: 92,
    tirePressure: 'OK',
    oilLife: 75,
    lastService: '2023-11-15'
  };

  useEffect(() => {
    const fetchTips = async () => {
      const result = await getBusMaintenanceTips(stats);
      setTips(result);
    };
    fetchTips();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Assigned Vehicle: <span className="text-blue-600">B-9981</span></h2>
          <p className="text-slate-500">Volvo 7900 Hybrid (2022)</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
             <Wrench size={16} /> Maintenance Log
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatMeter label="Fuel Level" value={stats.fuelLevel} unit="%" icon={<Fuel className="text-blue-500" />} />
        <StatMeter label="Engine Health" value={stats.engineHealth} unit="%" icon={<Zap className="text-yellow-500" />} />
        <StatMeter label="Oil Life" value={stats.oilLife} unit="%" icon={<ShieldCheck className="text-green-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
             <Thermometer className="text-red-500" /> Critical Sensors
           </h3>
           <div className="space-y-6">
              <SensorRow label="Coolant Temperature" value="82°C" status="optimal" />
              <SensorRow label="Brake Pad Wear" value="12%" status="optimal" />
              <SensorRow label="Tire Pressure" value="105 PSI" status="optimal" />
              <SensorRow label="Battery Voltage" value="24.4V" status="optimal" />
           </div>
        </div>

        <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                 <Zap className="text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold">AI Driver Assistant</h3>
           </div>
           <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
              <p className="text-blue-50 leading-relaxed italic">
                "{tips}"
              </p>
           </div>
           <div className="mt-6 flex items-center gap-2 text-sm text-blue-200">
              <AlertCircle size={14} /> Based on real-time vehicle telemetry
           </div>
        </div>
      </div>
    </div>
  );
};

const StatMeter = ({ label, value, unit, icon }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 text-sm font-medium">{label}</span>
            <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
        </div>
        <div className="flex items-end gap-1 mb-2">
            <span className="text-3xl font-bold">{value}</span>
            <span className="text-slate-400 text-sm mb-1">{unit}</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

const SensorRow = ({ label, value, status }: any) => (
    <div className="flex items-center justify-between">
        <span className="text-slate-600 font-medium">{label}</span>
        <div className="flex items-center gap-4">
            <span className="font-mono font-bold text-slate-800">{value}</span>
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        </div>
    </div>
);

export default BusStatsPage;
