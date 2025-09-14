import React from 'react';
import { PLATFORMS } from '../constants';
import { Platform } from '../types';

interface AccountConnectorProps {
  connectedPlatforms: Platform[];
  onPlatformConnectToggle: (platform: Platform) => void;
  connectingPlatform: Platform | null;
}

const AccountConnector: React.FC<AccountConnectorProps> = ({ connectedPlatforms, onPlatformConnectToggle, connectingPlatform }) => {
  return (
    <div className="space-y-3">
      {PLATFORMS.map((platform) => {
        const isConnected = connectedPlatforms.includes(platform.id);
        const isConnecting = connectingPlatform === platform.id;

        return (
          <div
            key={platform.id}
            className="flex items-center justify-between p-3 bg-slate-800/70 rounded-lg border border-slate-700"
          >
            <div className="flex items-center gap-4">
              <span className={`p-2 rounded-full ${isConnected ? 'bg-green-500/20' : 'bg-slate-700'}`}>
                <span className={isConnected ? 'text-green-400' : 'text-slate-400'}>{platform.icon}</span>
              </span>
              <div>
                <p className="font-semibold text-white">{platform.name}</p>
                <p className={`text-xs ${isConnected ? 'text-green-400' : 'text-slate-400'}`}>
                  {isConnected ? 'Connected' : 'Not Connected'}
                </p>
              </div>
            </div>

            <button
              onClick={() => onPlatformConnectToggle(platform.id)}
              disabled={isConnecting}
              className={`px-4 py-1.5 text-sm font-bold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 flex items-center justify-center w-32
                ${
                  isConnected
                    ? 'bg-red-600/20 text-red-300 hover:bg-red-600/40 hover:text-red-200 focus:ring-red-500'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-indigo-500'
                }
                ${isConnecting ? 'bg-slate-600 cursor-not-allowed' : ''}
              `}
            >
              {isConnecting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Connecting...
                </>
              ) : isConnected ? (
                'Disconnect'
              ) : (
                'Connect Account'
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default AccountConnector;
