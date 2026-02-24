import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';
import Loading from './components/common/Loading';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const BuyPolicy = lazy(() => import('./pages/BuyPolicy'));
const MyPolicies = lazy(() => import('./pages/MyPolicies'));
const Claims = lazy(() => import('./pages/Claims'));
const RiskPools = lazy(() => import('./pages/RiskPools'));
const Governance = lazy(() => import('./pages/Governance'));
const Analytics = lazy(() => import('./pages/Analytics'));
const OracleStatus = lazy(() => import('./pages/OracleStatus'));

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-safi-background">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/buy-policy" element={<BuyPolicy />} />
              <Route path="/my-policies" element={<MyPolicies />} />
              <Route path="/claims" element={<Claims />} />
              <Route path="/risk-pools" element={<RiskPools />} />
              <Route path="/governance" element={<Governance />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/oracle-status" element={<OracleStatus />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
