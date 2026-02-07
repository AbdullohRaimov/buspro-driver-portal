
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Flight from './pages/Flight';
import Schedule from './pages/Schedule';
import BusStatsPage from './pages/BusStats';
import Complaints from './pages/Complaints';
import News from './pages/News';
import About from './pages/About';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home onNavigate={setActiveTab} />;
      case 'profile': return <Profile />;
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
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
