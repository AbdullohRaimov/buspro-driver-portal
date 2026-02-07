
import React from 'react';
import { User, Shield, CreditCard, Award, Calendar, FileText } from 'lucide-react';
import { MOCK_DRIVER } from '../constants';

const Profile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
            <img src={MOCK_DRIVER.avatar} className="w-32 h-32 rounded-3xl object-cover ring-4 ring-blue-50 shadow-xl" />
            <div className="absolute -bottom-2 -right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full"></div>
        </div>
        <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-bold">{MOCK_DRIVER.name}</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-500 text-sm">
                <span className="flex items-center gap-1"><Shield size={16} className="text-blue-500" /> Professional Driver</span>
                <span className="flex items-center gap-1"><Award size={16} className="text-yellow-500" /> Senior Grade</span>
            </div>
            <p className="text-slate-400 font-mono text-sm uppercase">Employee ID: {MOCK_DRIVER.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Credentials */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CreditCard className="text-blue-500" /> License & Certs
            </h3>
            <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500">Commercial License</p>
                        <p className="font-bold">{MOCK_DRIVER.licenseNumber}</p>
                    </div>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-black uppercase">Valid</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500">Exp. Date</p>
                        <p className="font-bold">Oct 24, 2026</p>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500">Total Experience</p>
                        <p className="font-bold">{MOCK_DRIVER.experienceYears} Years</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Career Progress */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="text-purple-500" /> Career Milestones
            </h3>
            <div className="space-y-6">
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <Calendar size={20} />
                    </div>
                    <div>
                        <p className="font-bold">Joined Autopark</p>
                        <p className="text-sm text-slate-500">January 15, 2016</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                        <User size={20} />
                    </div>
                    <div>
                        <p className="font-bold">1,000 Safe Trips</p>
                        <p className="text-sm text-slate-500">Achieved March 2022</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={20} />
                    </div>
                    <div>
                        <p className="font-bold">Defensive Driving Cert</p>
                        <p className="text-sm text-slate-500">Renewed Dec 2023</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
