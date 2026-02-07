
import React from 'react';
import { 
  Bus, 
  Clock, 
  CheckCircle, 
  ChevronRight, 
  TrendingUp, 
  AlertTriangle 
} from 'lucide-react';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Hero Welcome */}
      <div className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white shadow-xl shadow-blue-200">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome Back, Alex!</h2>
          <p className="text-blue-100 mb-6">Your next flight (Route 42A) departs in 45 minutes.</p>
          <button 
            onClick={() => onNavigate('flight')}
            className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors"
          >
            Start Shift <ChevronRight size={18} />
          </button>
        </div>
        {/* Background Decor */}
        <Bus className="absolute -right-8 -bottom-8 w-48 h-48 text-blue-500 opacity-20" />
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Weekly Hours" value="38.5" icon={<Clock className="text-blue-500" />} change="+2.4" />
        <StatCard title="Fuel Efficiency" value="94%" icon={<TrendingUp className="text-green-500" />} change="+5%" />
        <StatCard title="Total Trips" value="1,240" icon={<CheckCircle className="text-purple-500" />} change="+12" />
        <StatCard title="Alerts" value="2" icon={<AlertTriangle className="text-orange-500" />} color="text-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Today's Flight Schedule</h3>
            <button onClick={() => onNavigate('schedule')} className="text-blue-600 text-sm font-semibold hover:underline">View Graphics</button>
          </div>
          <div className="space-y-4">
            <FlightItem route="42A" time="08:00 - 12:00" status="Active" active />
            <FlightItem route="10B" time="13:30 - 17:30" status="Pending" />
            <FlightItem route="55C" time="18:00 - 20:00" status="Pending" />
          </div>
        </div>

        {/* Latest News */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-6">Autopark News</h3>
          <div className="space-y-6">
            <div className="group cursor-pointer">
              <span className="text-xs font-bold text-blue-600 uppercase">Maintenance</span>
              <h4 className="font-semibold group-hover:text-blue-600 transition-colors">Bay 4 Closing for Repaving</h4>
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">Starting Monday, all buses assigned to Bay 4 should relocate to Bay 7...</p>
            </div>
            <div className="group cursor-pointer">
              <span className="text-xs font-bold text-green-600 uppercase">Event</span>
              <h4 className="font-semibold group-hover:text-blue-600 transition-colors">Driver Safety Seminar</h4>
              <p className="text-sm text-slate-500 mt-1">Join us this Friday for the annual winter safety workshop.</p>
            </div>
            <button onClick={() => onNavigate('news')} className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors">
              Read All News
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, change, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-sm text-slate-500 mb-1">{title}</p>
      <h4 className={`text-2xl font-bold ${color || 'text-slate-900'}`}>{value}</h4>
      {change && <p className="text-xs text-green-600 mt-1 font-semibold">{change} from last week</p>}
    </div>
    <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
  </div>
);

const FlightItem = ({ route, time, status, active }: any) => (
  <div className={`p-4 rounded-xl border flex items-center justify-between ${active ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
        {route}
      </div>
      <div>
        <p className="font-bold">{time}</p>
        <p className="text-xs text-slate-500">Scheduled Flight</p>
      </div>
    </div>
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
      {status}
    </span>
  </div>
);

export default Home;
