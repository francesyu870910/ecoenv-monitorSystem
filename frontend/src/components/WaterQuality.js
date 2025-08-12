import React from 'react';
import api from '../services/api.js';

const WaterQuality = ({ isActive }) => {
    const [waterData, setWaterData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        if (isActive) {
            loadWaterData();
        }
    }, [isActive]);

    const loadWaterData = async () => {
        setLoading(true);
        try {
            const data = await api.waterQuality.getAll();
            setWaterData(data);
        } catch (error) {
            console.error('Error loading water quality data:', error);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (await customConfirm('确定要删除这条水质监测数据吗？', '确认删除')) {
            try {
                await api.waterQuality.delete(id);
                loadWaterData();
            } catch (error) {
                console.error('Error deleting water quality data:', error);
            }
        }
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'water-quality-container' },
        React.createElement('div', { className: 'page-header' },
            React.createElement('h2', null, '💧 水质监测')
        ),

        loading ? React.createElement('div', { className: 'loading' }, '正在加载...') :
        React.createElement('div', { className: 'data-table-container' },
            React.createElement('table', { className: 'data-table' },
                React.createElement('thead', null,
                    React.createElement('tr', null,
                        React.createElement('th', null, '监测站点'),
                        React.createElement('th', null, '位置'),
                        React.createElement('th', null, '溶解氧'),
                        React.createElement('th', null, 'COD'),
                        React.createElement('th', null, '总氮'),
                        React.createElement('th', null, '总磷'),
                        React.createElement('th', null, 'pH值'),
                        React.createElement('th', null, '水质等级'),
                        React.createElement('th', null, '监测时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    waterData.map(data =>
                        React.createElement('tr', { key: data.id },
                            React.createElement('td', null, data.stationName),
                            React.createElement('td', null, data.location ? data.location.address : '-'),
                            React.createElement('td', null, `${data.dissolvedOxygen} mg/L`),
                            React.createElement('td', null, `${data.cod} mg/L`),
                            React.createElement('td', null, `${data.totalNitrogen} mg/L`),
                            React.createElement('td', null, `${data.totalPhosphorus} mg/L`),
                            React.createElement('td', null, data.ph),
                            React.createElement('td', null, data.waterQualityLevel),
                            React.createElement('td', null, new Date(data.monitorTime).toLocaleString()),
                            React.createElement('td', null,
                                React.createElement('button', {
                                    className: 'btn btn-sm btn-danger',
                                    onClick: () => handleDelete(data.id)
                                }, '删除')
                            )
                        )
                    )
                )
            )
        )
    );
};

export default WaterQuality;