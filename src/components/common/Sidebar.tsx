import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldPlus,
  FileText,
  FileCheck,
  Landmark,
  Vote,
  BarChart3,
  Activity,
  Shield,
} from 'lucide-react';
import clsx from 'clsx';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
  { path: '/buy-policy', label: 'Buy Policy', icon: <ShieldPlus className="h-5 w-5" /> },
  { path: '/my-policies', label: 'My Policies', icon: <FileText className="h-5 w-5" /> },
  { path: '/claims', label: 'Claims', icon: <FileCheck className="h-5 w-5" /> },
  { path: '/risk-pools', label: 'Risk Pools', icon: <Landmark className="h-5 w-5" /> },
  { path: '/governance', label: 'Governance', icon: <Vote className="h-5 w-5" /> },
  { path: '/analytics', label: 'Analytics', icon: <BarChart3 className="h-5 w-5" /> },
  { path: '/oracle-status', label: 'Oracle Status', icon: <Activity className="h-5 w-5" /> },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-safi-primary">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-safi-primary">SafiGuard</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-safi-primary-50 text-safi-primary'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                  )
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 p-4">
        <div className="rounded-lg bg-safi-primary-50 p-3">
          <p className="text-xs font-medium text-safi-primary-900">
            SafiGuard Protocol
          </p>
          <p className="mt-0.5 text-xs text-safi-primary-700">
            Parametric micro-insurance for underserved markets
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
