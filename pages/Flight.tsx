
import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Users, Shield, Clock } from 'lucide-react';

const Flight: React.FC = () => {
  const [progress, setProgress] = useState(35);
  const stops = [
    { name: 'Central Station', arrived: true, time: '08:00' },
    { name: 'Oak Park', arrived: true, time: '08:15' },
    { name: 'West Mall', arrived: false, time: '08:30' },
    { name: 'Riverside', arrived: false, time: '08:45' },
    { name: 'Terminal 2', arrived: false, time: '09:00' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">CURRENT FLIGHT</span>
            <h2 className="text-3xl font-bold mt-2">Route 42A • Central Loop</h2>
          </div>
          <div className="flex gap-3">
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3">
              <Users className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Passengers</p>
                <p className="font-bold">24 / 50</p>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3">
              <Navigation className="text-blue-500" />
              <div>
                <p className="text-xs text-slate-500">Next Stop</p>
                <p className="font-bold">West Mall</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Visualizer */}
        <div className="relative pt-8 pb-12">
          <div className="absolute top-[52px] left-0 w-full h-2 bg-slate-100 rounded-full"></div>
          <div 
            className="absolute top-[52px] left-0 h-2 bg-blue-600 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          ></div>
          
          <div className="flex justify-between relative z-10">
            {stops.map((stop, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-colors ${
                  stop.arrived ? 'bg-blue-600 border-blue-100 text-white' : 'bg-white border-slate-200 text-slate-300'
                }`}>
                  {stop.arrived ? <Shield size={12} /> : idx + 1}
                </div>
                <p className={`text-xs font-bold mt-4 ${stop.arrived ? 'text-blue-600' : 'text-slate-400'}`}>
                  {stop.name}
                </p>
                <p className="text-[10px] text-slate-400">{stop.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 border-t border-slate-100 pt-8">
            <div className="text-center">
                <Clock className="mx-auto text-slate-400 mb-2" size={20} />
                <p className="text-xs text-slate-500">Flight Time</p>
                <p className="font-bold">1h 15m</p>
            </div>
            <div className="text-center">
                <MapPin className="mx-auto text-slate-400 mb-2" size={20} />
                <p className="text-xs text-slate-500">Distance</p>
                <p className="font-bold">14.2 km</p>
            </div>
            <div className="text-center">
                <TrendingUpIcon className="mx-auto text-slate-400 mb-2" size={20} />
                <p className="text-xs text-slate-500">Speed</p>
                <p className="font-bold">42 km/h</p>
            </div>
            <div className="text-center">
                <Users className="mx-auto text-slate-400 mb-2" size={20} />
                <p className="text-xs text-slate-500">Total Pickups</p>
                <p className="font-bold">142</p>
            </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-red-500/20 rounded-2xl">
                <AlertTriangleIcon className="text-red-500" />
            </div>
            <div>
                <p className="font-bold text-lg">Emergency Protocol</p>
                <p className="text-sm text-slate-400">One-tap contact for immediate dispatch assistance</p>
            </div>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest transition-all">
            SOS Dispatch
        </button>
      </div>
    </div>
  );
};

const TrendingUpIcon = ({ className, size }: any) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
        <polyline points="16 7 22 7 22 13"></polyline>
    </svg>
);

const AlertTriangleIcon = ({ className }: any) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
);

export default Flight;
