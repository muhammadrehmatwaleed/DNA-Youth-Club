import React, { useState, useEffect } from 'react';
import { FaServer, FaExclamationTriangle} from 'react-icons/fa';
import { checkBackendHealth } from '../../utils/api';

const BackendCheck = () => {
    const [backendStatus, setBackendStatus] = useState('checking');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const checkStatus = async () => {
            const health = await checkBackendHealth();
            if (health.success) {
                setBackendStatus('connected');
                setMessage('Backend server is connected');
            } else {
                setBackendStatus('disconnected');
                setMessage(health.message);
            }
        };

        checkStatus();
        // Check every 30 seconds
        const interval = setInterval(checkStatus, 30000);
        
        return () => clearInterval(interval);
    }, []);

    if (backendStatus === 'connected') {
        return null; // Don't show anything if connected
    }

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <div className={`p-4 rounded-lg shadow-lg ${
                backendStatus === 'disconnected' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-yellow-500 text-white'
            }`}>
                <div className="flex items-center">
                    {backendStatus === 'disconnected' ? (
                        <FaExclamationTriangle className="mr-2" />
                    ) : (
                        <FaServer className="mr-2 animate-pulse" />
                    )}
                    <div>
                        <div className="font-bold">
                            {backendStatus === 'disconnected' ? 'Backend Disconnected' : 'Checking Backend...'}
                        </div>
                        <div className="text-sm">{message}</div>
                        {backendStatus === 'disconnected' && (
                            <button 
                                onClick={() => window.open('http://localhost:5001/health', '_blank')}
                                className="mt-2 text-sm underline"
                            >
                                Check Backend
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BackendCheck;