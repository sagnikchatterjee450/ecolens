
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Activities from './pages/Activities';
import Insights from './pages/Insights';
import Organization from './pages/Organization';
import { ActivityProvider } from './context/ActivityContext';

const App: React.FC = () => {
  return (
    <ActivityProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/admin" element={<Organization />} />
          </Routes>
        </Layout>
      </Router>
    </ActivityProvider>
  );
};

export default App;
