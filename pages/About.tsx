
import React from 'react';
import { ShieldCheck, Cpu, Headphones, Github } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-12 py-8">
      <div className="space-y-4">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white text-4xl font-black mx-auto shadow-xl shadow-blue-200">
          B
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">BusPro Driver v3.1.2</h2>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          The ultimate companion for modern transit professionals. Powered by advanced analytics and AI to keep our cities moving safely.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
           <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
             <ShieldCheck />
           </div>
           <h4 className="font-bold mb-2">Safety First</h4>
           <p className="text-sm text-slate-500">Real-time monitoring and emergency protocols integrated.</p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
           <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
             <Cpu />
           </div>
           <h4 className="font-bold mb-2">Help for Drivers</h4>
           <p className="text-sm text-slate-500">Guided assistance and troubleshooting for all driver needs.  </p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
           <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
             <Headphones />
           </div>
           <h4 className="font-bold mb-2">24/7 Support</h4>
           <p className="text-sm text-slate-500">Dedicated dispatch assistance available with one tap.</p>
        </div>
      </div>

      <div className="pt-12 border-t border-slate-200">
        <p className="text-sm text-slate-400">© 2024 BusPro Transit Systems. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
           <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">Privacy Policy</a>
           <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">Terms of Service</a>
           <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">Contact Fleet Admin: 94 318 1600</a>
        </div>
      </div>
    </div>
  );
};

export default About;
