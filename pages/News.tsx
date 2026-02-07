
import React from 'react';
import { Newspaper, Calendar, MapPin, ExternalLink } from 'lucide-react';

const News: React.FC = () => {
  const newsItems = [
    {
      id: 1,
      title: 'Major Transit Hub Upgrade: Phase 2',
      tag: 'Infrastructure',
      date: 'Dec 15, 2023',
      img: 'https://picsum.photos/seed/transit1/800/400',
      summary: 'Construction on the North Hub will begin next week. Drivers are advised to use the secondary entrance on Miller Ave.'
    },
    {
      id: 2,
      title: 'New Electric Buses Joining the Fleet',
      tag: 'Fleet',
      date: 'Dec 12, 2023',
      img: 'https://picsum.photos/seed/bus2/800/400',
      summary: 'We are excited to announce 15 new zero-emission buses. Training sessions for the new dashboard layout start Friday.'
    },
    {
      id: 3,
      title: 'Winter Readiness Checklist',
      tag: 'Safety',
      date: 'Dec 08, 2023',
      img: 'https://picsum.photos/seed/winter/800/400',
      summary: 'All vehicles must undergo a tire check before Dec 20th. Anti-freeze levels must be verified by the maintenance lead.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Autopark News</h2>
          <p className="text-slate-500 mt-2 text-lg">Stay updated with fleet announcements and local transit alerts.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
          <Newspaper size={18} /> 4 New Updates
        </div>
      </div>

      <div className="space-y-12">
        {newsItems.map((item, idx) => (
          <article key={item.id} className={`group flex flex-col md:flex-row gap-8 items-start ${idx !== 0 ? 'border-t border-slate-100 pt-12' : ''}`}>
            <div className="w-full md:w-1/3 overflow-hidden rounded-3xl shrink-0 shadow-lg">
               <img 
                 src={item.img} 
                 alt={item.title} 
                 className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
               />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-black uppercase rounded-lg">
                  {item.tag}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                  <Calendar size={14} /> {item.date}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {item.summary}
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
                Read Full Memo <ExternalLink size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default News;
