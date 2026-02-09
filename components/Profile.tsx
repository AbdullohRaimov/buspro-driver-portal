
import React from 'react';
import { User, Shield, CreditCard, Award, Calendar, FileText, Edit2, Trash2 } from 'lucide-react';
import { MOCK_DRIVER } from '../constants';
import { Driver } from '../types';

interface ProfileProps {
  driver: Driver | null;
  setDriver: React.Dispatch<React.SetStateAction<Driver | null>>;
}

const Profile: React.FC<ProfileProps> = ({ driver, setDriver }) => {
  const handleDelete = () => {
    if (!driver) return;
    const confirmed = window.confirm('Delete your profile information? This cannot be undone.');
    if (confirmed) setDriver(null);
  };

  const handleEdit = () => {
    if (!driver) return;
    const newName = window.prompt('Update name', driver.name);
    const newLicense = window.prompt('Update license number', driver.licenseNumber);
    setDriver({ ...driver, name: newName || driver.name, licenseNumber: newLicense || driver.licenseNumber });
  };

  if (!driver) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <p className="text-lg font-semibold">No profile information available.</p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              onClick={() => setDriver(MOCK_DRIVER)}
            >
              Restore Sample
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
            <img src={driver.avatar} className="w-32 h-32 rounded-3xl object-cover ring-4 ring-blue-50 shadow-xl" />
            <div className="absolute -bottom-2 -right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full"></div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <h2 className="text-3xl font-bold">{driver.name}</h2>
              <div className="ml-auto md:ml-0 flex gap-2">
                <button onClick={handleEdit} className="p-2 rounded-md hover:bg-slate-100"><Edit2 size={16} /></button>
                <button onClick={handleDelete} className="p-2 rounded-md hover:bg-slate-100 text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-500 text-sm">
                <span className="flex items-center gap-1"><Shield size={16} className="text-blue-500" /> Professional Driver</span>
                <span className="flex items-center gap-1"><Award size={16} className="text-yellow-500" /> Senior Grade</span>
            </div>
            <p className="text-slate-400 font-mono text-sm uppercase">Employee ID: {driver.id}</p>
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
                        <p className="font-bold">{driver.licenseNumber}</p>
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
                        <p className="font-bold">{driver.experienceYears} Years</p>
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
