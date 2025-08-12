const App = () => {
    const [activeTab, setActiveTab] = React.useState('dashboard');

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    return React.createElement('div', { className: 'app' },
        React.createElement(Header),
        React.createElement(Sidebar, { activeTab, onTabChange: handleTabChange }),
        React.createElement('main', { className: 'main-content' },
            activeTab === 'dashboard' && React.createElement(Dashboard),
            activeTab === 'users' && React.createElement(UserManagement, { isActive: true }),
            activeTab === 'air-quality' && React.createElement(AirQuality, { isActive: true }),
            activeTab === 'soil-quality' && React.createElement(SoilQuality, { isActive: true }),
            activeTab === 'water-quality' && React.createElement(WaterQuality, { isActive: true }),
            activeTab === 'biodiversity' && React.createElement(Biodiversity, { isActive: true }),
            activeTab === 'carbon-sink' && React.createElement(CarbonSink, { isActive: true }),
            activeTab === 'noise-monitoring' && React.createElement(NoiseMonitoring, { isActive: true })
        )
    );
};