const Dashboard = () => {
    const [stats, setStats] = React.useState({
        totalUsers: 0,
        airStations: 0,
        waterStations: 0,
        soilSites: 0
    });

    React.useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // 这里可以调用API获取实际统计数据
            setStats({
                totalUsers: 3,
                airStations: 2,
                waterStations: 2,
                soilSites: 2
            });
        } catch (error) {
            console.error('加载统计数据失败:', error);
        }
    };

    return React.createElement('div', { className: 'page-content active' },
        React.createElement('h2', { className: 'page-title' }, '系统概览'),
        
        React.createElement('div', { className: 'stats-grid' },
            React.createElement('div', { className: 'stat-card' },
                React.createElement('div', { className: 'stat-value' }, stats.totalUsers),
                React.createElement('div', { className: 'stat-label' }, '系统用户数')
            ),
            React.createElement('div', { className: 'stat-card' },
                React.createElement('div', { className: 'stat-value' }, stats.airStations),
                React.createElement('div', { className: 'stat-label' }, '空气监测站')
            ),
            React.createElement('div', { className: 'stat-card' },
                React.createElement('div', { className: 'stat-value' }, stats.waterStations),
                React.createElement('div', { className: 'stat-label' }, '水质监测站')
            ),
            React.createElement('div', { className: 'stat-card' },
                React.createElement('div', { className: 'stat-value' }, stats.soilSites),
                React.createElement('div', { className: 'stat-label' }, '土壤监测点')
            )
        ),

        React.createElement('div', { className: 'card' },
            React.createElement('div', { className: 'card-header' }, '系统功能模块'),
            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' } },
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '🌪️ 空气质量监测'),
                    React.createElement('p', null, '实时监测PM2.5、PM10、AQI等空气质量指标')
                ),
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '🌱 土壤质量监测'),
                    React.createElement('p', null, '监测土壤pH值、有机质、重金属等指标')
                ),
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '💧 水质监测'),
                    React.createElement('p', null, '监测水体DO、COD、总氮总磷等水质参数')
                ),
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '🦋 生物多样性监测'),
                    React.createElement('p', null, '调查动植物种类及生态系统健康状况')
                ),
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '🌳 碳汇计量监测'),
                    React.createElement('p', null, '监测森林、草原等生态系统碳储量')
                ),
                React.createElement('div', { className: 'card', style: { textAlign: 'center' } },
                    React.createElement('h3', null, '👥 用户管理'),
                    React.createElement('p', null, '管理系统用户、权限分配和操作日志')
                )
            )
        )
    );
};