const Dashboard = () => {
    const [stats, setStats] = React.useState({
        totalUsers: 0,
        airStations: 0,
        waterStations: 0,
        soilSites: 0
    });

    const [environmentData, setEnvironmentData] = React.useState({
        waterQuality: {
            class1: 25,  // I类水质比例
            class2: 35,  // II类水质比例
            class3: 30,  // III类水质比例
            class4: 10   // IV类及以下水质比例
        },
        soilHealth: {
            avgPH: 6.8,
            avgOrganicMatter: 3.2,
            healthLevel: 'good' // good, normal, poor
        },
        biodiversity: {
            totalSpecies: 1247,
            shannonIndex: 3.45,
            trend: 'up', // up, down, stable
            changePercent: 5.2
        }
    });

    React.useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // 获取实际统计数据
            const usersData = await api.users.getAll().catch(() => []);
            const airData = await api.airQuality.getAll().catch(() => []);
            const waterData = await api.waterQuality.getAll().catch(() => []);
            const soilData = await api.soilQuality.getAll().catch(() => []);
            const biodiversityData = await api.biodiversity.getAll().catch(() => []);

            // 计算水质等级分布
            const waterStats = { class1: 0, class2: 0, class3: 0, class4: 0 };
            waterData.forEach(item => {
                const level = item.waterQualityLevel || 'III类';
                if (level === 'I类') waterStats.class1++;
                else if (level === 'II类') waterStats.class2++;
                else if (level === 'III类') waterStats.class3++;
                else waterStats.class4++;
            });

            const totalWater = waterData.length || 1;
            const waterPercent = {
                class1: Math.round((waterStats.class1 / totalWater) * 100),
                class2: Math.round((waterStats.class2 / totalWater) * 100),
                class3: Math.round((waterStats.class3 / totalWater) * 100),
                class4: Math.round((waterStats.class4 / totalWater) * 100)
            };

            // 计算土壤健康度
            const avgPH = soilData.length > 0 ?
                (soilData.reduce((sum, item) => sum + (parseFloat(item.ph) || 7), 0) / soilData.length).toFixed(1) : 7.0;
            const avgOM = soilData.length > 0 ?
                (soilData.reduce((sum, item) => sum + (parseFloat(item.organicMatter) || 3), 0) / soilData.length).toFixed(1) : 3.0;

            const healthLevel = avgPH >= 6.5 && avgPH <= 7.5 && avgOM >= 3 ? 'good' :
                avgPH >= 6.0 && avgPH <= 8.0 && avgOM >= 2 ? 'normal' : 'poor';

            // 计算生物多样性
            const totalSpecies = biodiversityData.reduce((sum, item) =>
                sum + (parseInt(item.totalPlantSpecies) || 0) + (parseInt(item.totalAnimalSpecies) || 0), 0);
            const avgShannonIndex = biodiversityData.length > 0 ?
                (biodiversityData.reduce((sum, item) => sum + (parseFloat(item.shannonIndex) || 0), 0) / biodiversityData.length).toFixed(2) : 0;

            setStats({
                totalUsers: usersData.length,
                airStations: airData.length,
                waterStations: waterData.length,
                soilSites: soilData.length
            });

            setEnvironmentData({
                waterQuality: waterPercent,
                soilHealth: {
                    avgPH: parseFloat(avgPH),
                    avgOrganicMatter: parseFloat(avgOM),
                    healthLevel: healthLevel
                },
                biodiversity: {
                    totalSpecies: totalSpecies,
                    shannonIndex: parseFloat(avgShannonIndex),
                    trend: 'stable',
                    changePercent: 0
                }
            });
        } catch (error) {
            console.error('加载统计数据失败:', error);
            // 设置默认值防止闪退
            setStats({
                totalUsers: 0,
                airStations: 0,
                waterStations: 0,
                soilSites: 0
            });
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

        // 环境数据可视化区域
        React.createElement('div', { className: 'environment-overview' },
            React.createElement('h3', { style: { marginBottom: '1.5rem', color: '#2c3e50' } }, '环境状况总览'),

            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' } },

                // 水质状况饼图
                React.createElement('div', { className: 'card' },
                    React.createElement('div', { className: 'card-header' }, '💧 水质状况分布'),
                    React.createElement('div', { style: { padding: '1rem' } },
                        React.createElement('div', { style: { display: 'flex', justifyContent: 'center', marginBottom: '1rem' } },
                            React.createElement('div', {
                                style: {
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    background: `conic-gradient(
                                        #00ff00 0deg ${environmentData.waterQuality.class1 * 3.6}deg,
                                        #00bfff ${environmentData.waterQuality.class1 * 3.6}deg ${(environmentData.waterQuality.class1 + environmentData.waterQuality.class2) * 3.6}deg,
                                        #ffff00 ${(environmentData.waterQuality.class1 + environmentData.waterQuality.class2) * 3.6}deg ${(environmentData.waterQuality.class1 + environmentData.waterQuality.class2 + environmentData.waterQuality.class3) * 3.6}deg,
                                        #ff6b6b ${(environmentData.waterQuality.class1 + environmentData.waterQuality.class2 + environmentData.waterQuality.class3) * 3.6}deg 360deg
                                    )`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '14px'
                                }
                            }, '水质分布')
                        ),
                        React.createElement('div', { style: { fontSize: '12px' } },
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginBottom: '4px' } },
                                React.createElement('div', { style: { width: '12px', height: '12px', backgroundColor: '#00ff00', marginRight: '8px' } }),
                                `I类: ${environmentData.waterQuality.class1}%`
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginBottom: '4px' } },
                                React.createElement('div', { style: { width: '12px', height: '12px', backgroundColor: '#00bfff', marginRight: '8px' } }),
                                `II类: ${environmentData.waterQuality.class2}%`
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginBottom: '4px' } },
                                React.createElement('div', { style: { width: '12px', height: '12px', backgroundColor: '#ffff00', marginRight: '8px' } }),
                                `III类: ${environmentData.waterQuality.class3}%`
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center' } },
                                React.createElement('div', { style: { width: '12px', height: '12px', backgroundColor: '#ff6b6b', marginRight: '8px' } }),
                                `IV类及以下: ${environmentData.waterQuality.class4}%`
                            )
                        )
                    )
                ),

                // 土壤健康度仪表盘
                React.createElement('div', { className: 'card' },
                    React.createElement('div', { className: 'card-header' }, '🌱 土壤健康度指标'),
                    React.createElement('div', { style: { padding: '1rem', textAlign: 'center' } },
                        React.createElement('div', { style: { marginBottom: '1rem' } },
                            React.createElement('div', {
                                style: {
                                    width: '160px',
                                    height: '80px',
                                    margin: '0 auto',
                                    background: 'linear-gradient(90deg, #ff6b35 0%, #f7931e 25%, #ffd23f 50%, #a8e6cf 75%, #4ecdc4 100%)',
                                    borderRadius: '80px 80px 0 0',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                }
                            },
                                React.createElement('div', {
                                    style: {
                                        position: 'absolute',
                                        bottom: '0',
                                        left: '50%',
                                        width: '3px',
                                        height: '70px',
                                        backgroundColor: '#2c3e50',
                                        transformOrigin: 'bottom',
                                        transform: `translateX(-50%) rotate(${Math.min(Math.max((environmentData.soilHealth.avgPH - 4) * 22.5 - 90, -90), 90)}deg)`,
                                        borderRadius: '2px 2px 0 0',
                                        boxShadow: '0 0 4px rgba(0,0,0,0.3)'
                                    }
                                }),
                                React.createElement('div', {
                                    style: {
                                        position: 'absolute',
                                        bottom: '-2px',
                                        left: '50%',
                                        width: '8px',
                                        height: '8px',
                                        backgroundColor: '#2c3e50',
                                        borderRadius: '50%',
                                        transform: 'translateX(-50%)',
                                        boxShadow: '0 0 4px rgba(0,0,0,0.3)'
                                    }
                                })
                            )
                        ),
                        React.createElement('div', { style: { fontSize: '16px', marginBottom: '8px', fontWeight: '500' } },
                            `平均pH值: ${environmentData.soilHealth.avgPH}`
                        ),
                        React.createElement('div', { style: { fontSize: '16px', marginBottom: '12px', fontWeight: '500' } },
                            `有机质含量: ${environmentData.soilHealth.avgOrganicMatter}%`
                        ),
                        React.createElement('div', {
                            style: {
                                fontSize: '14px',
                                padding: '6px 16px',
                                borderRadius: '20px',
                                backgroundColor: environmentData.soilHealth.healthLevel === 'good' ? '#4ecdc4' :
                                    environmentData.soilHealth.healthLevel === 'normal' ? '#f7931e' : '#ff6b35',
                                color: 'white',
                                display: 'inline-block',
                                fontWeight: '600',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }
                        },
                            environmentData.soilHealth.healthLevel === 'good' ? '健康' :
                                environmentData.soilHealth.healthLevel === 'normal' ? '一般' : '较差'
                        )
                    )
                ),

                // 生物多样性快照
                React.createElement('div', { className: 'card' },
                    React.createElement('div', { className: 'card-header' }, '🦋 生物多样性快照'),
                    React.createElement('div', { style: { padding: '1rem' } },
                        React.createElement('div', { style: { textAlign: 'center', marginBottom: '1rem' } },
                            React.createElement('div', { style: { fontSize: '24px', fontWeight: 'bold', color: '#27ae60' } },
                                environmentData.biodiversity.totalSpecies
                            ),
                            React.createElement('div', { style: { fontSize: '12px', color: '#666' } }, '记录物种总数')
                        ),
                        React.createElement('div', { style: { marginBottom: '1rem' } },
                            React.createElement('div', { style: { fontSize: '14px', marginBottom: '4px', textAlign: 'center' } },
                                `香农指数: ${environmentData.biodiversity.shannonIndex}`
                            ),
                            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' } },
                                React.createElement('span', null, '较上期变化: '),
                                React.createElement('span', {
                                    style: {
                                        color: environmentData.biodiversity.trend === 'up' ? '#27ae60' :
                                            environmentData.biodiversity.trend === 'down' ? '#e74c3c' : '#666',
                                        marginLeft: '4px'
                                    }
                                },
                                    environmentData.biodiversity.trend === 'up' ? '↗' :
                                        environmentData.biodiversity.trend === 'down' ? '↘' : '→',
                                    ` ${environmentData.biodiversity.changePercent}%`
                                )
                            )
                        )
                    )
                )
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

// Export Dashboard as global variable
window.Dashboard = Dashboard;
console.log('Dashboard component loaded:', typeof window.Dashboard);