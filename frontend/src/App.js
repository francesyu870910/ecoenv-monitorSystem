import React, { useState, useEffect } from 'react';
import Header from './components/Header.js';
import Sidebar from './components/Sidebar.js';
import Dashboard from './components/Dashboard.js';
import UserManagement from './components/UserManagement.js';
import AirQuality from './components/AirQuality.js';
import SoilQuality from './components/SoilQuality.js';
import WaterQuality from './components/WaterQuality.js';
import Biodiversity from './components/Biodiversity.js';
import CarbonSink from './components/CarbonSink.js';
import NoiseMonitoring from './components/NoiseMonitoring.js';
import Login from './components/Login.js';

const App = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('dashboard');

    console.log(`%cApp Render:`, 'color: yellow', { user, loading });

    useEffect(() => {
        const savedUser = localStorage.getItem('loggedInUser');
        if (savedUser) {
            try {
                const parsedUser = JSON.parse(savedUser);
                setUser(parsedUser);
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('loggedInUser');
            }
        }
        setLoading(false);
    }, []);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    const handleLoginSuccess = (loggedInUser) => {
        console.log('%cLogin Success:', 'color: blue', loggedInUser);
        localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
        setUser(loggedInUser);
    };

    const handleLogout = () => {
        console.log('%cLogout Called', 'color: red');
        localStorage.removeItem('loggedInUser');
        setUser(null);
        setActiveTab('dashboard');
    };

    if (loading) {
        console.log('Render: Loading screen');
        return React.createElement('div', { style: { height: '100vh', width: '100vw', backgroundColor: '#f5f5f5' } });
    }

    if (!user) {
        console.log('Render: Login component');
        return React.createElement(Login, { onLoginSuccess: handleLoginSuccess });
    }

    console.log('Render: Main App');
    return React.createElement('div', { className: 'app' },
        React.createElement(Header, { user: user, onLogout: handleLogout }),
        React.createElement(Sidebar, { activeTab, onTabChange: handleTabChange }),
        React.createElement('main', { className: 'main-content' },
            activeTab === 'dashboard' && React.createElement(Dashboard, { isActive: activeTab === 'dashboard' }),
            activeTab === 'users' && React.createElement(UserManagement, { isActive: activeTab === 'users' }),
            activeTab === 'air-quality' && React.createElement(AirQuality, { isActive: activeTab === 'air-quality' }),
            activeTab === 'soil-quality' && React.createElement(SoilQuality, { isActive: activeTab === 'soil-quality' }),
            activeTab === 'water-quality' && React.createElement(WaterQuality, { isActive: activeTab === 'water-quality' }),
            activeTab === 'biodiversity' && React.createElement(Biodiversity, { isActive: activeTab === 'biodiversity' }),
            activeTab === 'carbon-sink' && React.createElement(CarbonSink, { isActive: activeTab === 'carbon-sink' }),
            activeTab === 'noise-monitoring' && React.createElement(NoiseMonitoring, { isActive: activeTab === 'noise-monitoring' })
        )
    );
};

export default App;

