
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertCircle, MessageSquare, ThumbsDown, Star } from 'lucide-react';
import { getComplaintAnalysis } from '../geminiService';
import { COMPLAINT_DATA } from '../constants';

const COLORS = ['#3b82f6', '#8b5cf6', '#ef4444', '#f59e0b'];

const Complaints: React.FC = () => {
  const [analysis, setAnalysis] = useState("Analyzing your feedback data with Gemini AI...");

  const complaints = [
    { id: 1, date: 'Oct 12', category: 'Timing', text: 'Bus was 5 minutes late at Central station.', severity: 'low' },
    { id: 2, date: 'Oct 10', category: 'Safety', text: 'Hard braking at the intersection near Oak Park.', severity: 'medium' },
    { id: 3, date: 'Oct 05', category: 'Cleanliness', text: 'The back seats were quite dusty.', severity: 'low' },
  ];

  useEffect(() => {
    const fetchAnalysis = async () => {
      const result = await getComplaintAnalysis(complaints);
      setAnalysis(result);
    };
    fetchAnalysis();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Summary */}
        <div className="lg:col-span-1 space-y-6">
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
             <h3 className="text-xl font-bold mb-6">Complaint Distribution</h3>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={COMPLAINT_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {COMPLAINT_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="space-y-2 mt-4">
                {COMPLAINT_DATA.map((item, idx) => (
                   <div key={item.category} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                         <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                         <span className="text-slate-600">{item.category}</span>
                      </div>
                      <span className="font-bold">{item.count}</span>
                   </div>
                ))}
             </div>
           </div>

           <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                 <Star className="text-yellow-400 fill-yellow-400" />
                 <h3 className="text-lg font-bold">Driver Rating</h3>
              </div>
              <p className="text-4xl font-bold">4.8 <span className="text-sm text-slate-400 font-normal">/ 5.0</span></p>
              <p className="text-xs text-slate-400 mt-2">Top 5% of fleet drivers this month</p>
           </div>
        </div>

        {/* AI Insight & List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-3xl text-white">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
               <AlertCircle /> AI Feedback Summary
             </h3>
             <p className="text-blue-50 leading-relaxed italic">
               {analysis}
             </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
             <h3 className="text-xl font-bold mb-6">Recent Reports</h3>
             <div className="space-y-4">
                {complaints.map(complaint => (
                   <div key={complaint.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                      <div className={`p-2 rounded-xl ${complaint.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                         <MessageSquare size={20} />
                      </div>
                      <div className="flex-1">
                         <div className="flex items-center justify-between mb-1">
                            <p className="font-bold text-slate-800">{complaint.category}</p>
                            <span className="text-xs text-slate-500">{complaint.date}</span>
                         </div>
                         <p className="text-sm text-slate-600 line-clamp-2">{complaint.text}</p>
                      </div>
                   </div>
                ))}
             </div>
             <button className="w-full mt-6 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                View Feedback History
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complaints;
