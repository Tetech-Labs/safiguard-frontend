import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-4">
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p className="text-sm text-gray-500">
          {currentYear} SafiGuard by Tetech Labs. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Tetech-Labs/safiguard-frontend"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 transition-colors hover:text-safi-primary"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-sm text-gray-500 transition-colors hover:text-safi-primary"
          >
            Docs
          </a>
          <a
            href="#"
            className="text-sm text-gray-500 transition-colors hover:text-safi-primary"
          >
            Terms
          </a>
          <span className="text-xs text-gray-400">
            Powered by Stellar/Soroban
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
