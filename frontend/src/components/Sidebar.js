import React from 'react';

const Sidebar = ({ activeTab, onTabChange }) => {
    const menuItems = [
        { id: 'dashboard', name: '系统概览', icon: '📊' },
        { id: 'air-quality', name: '空气质量监测', icon: '🌪️' },
        { id: 'soil-quality', name: '土壤质量监测', icon: '🌱' },
        { id: 'water-quality', name: '水质监测', icon: '💧' },
        { id: 'biodiversity', name: '生物多样性监测', icon: '🦋' },
        { id: 'carbon-sink', name: '碳汇计量监测', icon: '🌳' },
        { id: 'noise-monitoring', name: '噪声监测', icon: '🔊' },
        { id: 'users', name: '用户管理', icon: '👥' },
    ];

    return React.createElement('nav', { className: 'sidebar' },
        React.createElement('ul', { className: 'sidebar-menu' },
            menuItems.map(item =>
                React.createElement('li', { key: item.id },
                    React.createElement('a', {
                        href: '#',
                        className: activeTab === item.id ? 'active' : '',
                        onClick: (e) => {
                            e.preventDefault();
                            onTabChange(item.id);
                        }
                    },
                        React.createElement('span', { style: { marginRight: '8px' } }, item.icon),
                        item.name
                    )
                )
            )
        )
    );
};

export default Sidebar;