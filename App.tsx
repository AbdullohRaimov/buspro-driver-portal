
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Flight from './pages/Flight';
import Schedule from './pages/Schedule';
import BusStatsPage from './pages/BusStats';
import Complaints from './pages/Complaints';
import News from './pages/News';
import About from './pages/About';
import { MOCK_DRIVER } from './constants';
import { Driver } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [driver, setDriver] = useState<Driver | null>(MOCK_DRIVER);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home onNavigate={setActiveTab} />;
      case 'flight': return <Flight />;
      case 'schedule': return <Schedule />;
      case 'stats': return <BusStatsPage />;
      case 'complaints': return <Complaints />;
      case 'news': return <News />;
      case 'about': return <About />;
      default: return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} driver={driver} setDriver={setDriver}>
      {renderContent()}
    </Layout>
  );
};

export default App;
