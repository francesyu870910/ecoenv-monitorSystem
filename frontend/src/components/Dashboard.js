import React from 'react';

const Dashboard = ({ isActive }) => {
    const [stats, setStats] = React.useState({
        totalUsers: 0,
        airStations: 0,
        waterStations: 0,
        soilSites: 0,
        biodiversitySites: 0,
        carbonSinkSites: 0,
        noiseMonitorPoints: 0,
        alertsCount: 0,
        totalDataRecords: 0
    });

    React.useEffect(() => {
        if (isActive) {
            // Mock data loading
            setStats({
                totalUsers: 3,
                airStations: 2,
                waterStations: 2,
                soilSites: 2,
                biodiversitySites: 3,
                carbonSinkSites: 4,
                noiseMonitorPoints: 6,
                alertsCount: 5,
                totalDataRecords: 12850
            });
        }
    }, [isActive]);

    if (!isActive) {
        return null;
    }

    const statCards = [
        { label: '系统用户数', value: stats.totalUsers, icon: '👥', theme: 'primary' },
        { label: '空气监测站', value: stats.airStations, icon: '🌪️', theme: 'success' },
        { label: '水质监测站', value: stats.waterStations, icon: '💧', theme: 'info' },
        { label: '土壤监测点', value: stats.soilSites, icon: '🌱', theme: 'warning' },
        { label: '生物多样性点', value: stats.biodiversitySites, icon: '🦋', theme: 'success' },
        { label: '碳汇监测点', value: stats.carbonSinkSites, icon: '🌳', theme: 'info' },
        { label: '噪声监测点', value: stats.noiseMonitorPoints, icon: '🔊', theme: 'primary' },
        { label: '待处理告警', value: stats.alertsCount, icon: '⚠️', theme: 'danger' }
    ];

    return React.createElement('div', { className: 'page-content active' },
        React.createElement('h2', { className: 'page-title' }, '生态环境监测系统概览'),
        
        React.createElement('div', { className: 'stats-grid' },
            statCards.map(card => React.createElement('div', { key: card.label, className: `stat-card ${card.theme}` },
                React.createElement('div', { className: 'stat-value' }, card.value),
                React.createElement('div', { className: 'stat-label' }, card.label),
                React.createElement('div', { className: 'stat-icon' }, card.icon)
            ))
        ),

        React.createElement('div', { className: 'total-stats-card' },
            React.createElement('div', { className: 'total-stats-content' },
                React.createElement('h3', null, '数据统计总览'),
                React.createElement('div', { className: 'total-number' }, stats.totalDataRecords.toLocaleString()),
                React.createElement('div', { className: 'total-label' }, '累计监测数据记录'),
                React.createElement('div', { className: 'total-description' }, '包含空气、水质、土壤、生物多样性、碳汇、噪声等各类监测数据')
            )
        )
    );
};

export default Dashboard;
