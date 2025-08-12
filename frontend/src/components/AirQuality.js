import React from 'react';
import api from '../services/api.js';

const AirQuality = ({ isActive }) => {
    const [airData, setAirData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [showModal, setShowModal] = React.useState(false);
    const [editingData, setEditingData] = React.useState(null);
    const [formData, setFormData] = React.useState({
        stationName: '',
        location: {
            latitude: '',
            longitude: '',
            address: ''
        },
        pm25: '',
        pm10: '',
        so2: '',
        no2: '',
        co: '',
        o3: '',
        aqi: '',
        primaryPollutant: '',
        airQualityLevel: '优',
        temperature: '',
        humidity: '',
        windSpeed: '',
        windDirection: ''
    });

    React.useEffect(() => {
        if (isActive) {
            loadAirData();
        }
    }, [isActive]);

    const loadAirData = async () => {
        setLoading(true);
        try {
            const data = await api.airQuality.getAll();
            setAirData(data);
        } catch (error) {
            await customAlert('加载空气质量数据失败: ' + error.message, '错误');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                pm25: parseFloat(formData.pm25),
                pm10: parseFloat(formData.pm10),
                so2: parseFloat(formData.so2),
                no2: parseFloat(formData.no2),
                co: parseFloat(formData.co),
                o3: parseFloat(formData.o3),
                aqi: parseInt(formData.aqi),
                temperature: parseFloat(formData.temperature),
                humidity: parseFloat(formData.humidity),
                windSpeed: parseFloat(formData.windSpeed),
                location: {
                    ...formData.location,
                    latitude: parseFloat(formData.location.latitude),
                    longitude: parseFloat(formData.location.longitude)
                }
            };

            if (editingData) {
                await api.airQuality.update(editingData.id, submitData);
                await customAlert('空气质量数据更新成功', '成功');
            } else {
                await api.airQuality.create(submitData);
                await customAlert('空气质量数据创建成功', '成功');
            }
            setShowModal(false);
            loadAirData();
            resetForm();
        } catch (error) {
            await customAlert('操作失败: ' + error.message, '错误');
        }
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            stationName: data.stationName,
            location: data.location,
            pm25: data.pm25.toString(),
            pm10: data.pm10.toString(),
            so2: data.so2.toString(),
            no2: data.no2.toString(),
            co: data.co.toString(),
            o3: data.o3.toString(),
            aqi: data.aqi.toString(),
            primaryPollutant: data.primaryPollutant,
            airQualityLevel: data.airQualityLevel,
            temperature: data.temperature.toString(),
            humidity: data.humidity.toString(),
            windSpeed: data.windSpeed.toString(),
            windDirection: data.windDirection
        });
        setShowModal(true);
    };

    const handleDelete = async (data) => {
        if (await customConfirm(`确定要删除监测站 "${data.stationName}" 的数据吗？`, '确认删除')) {
            try {
                await api.airQuality.delete(data.id);
                await customAlert('数据删除成功', '成功');
                loadAirData();
            } catch (error) {
                await customAlert('删除失败: ' + error.message, '错误');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            stationName: '',
            location: {
                latitude: '',
                longitude: '',
                address: ''
            },
            pm25: '',
            pm10: '',
            so2: '',
            no2: '',
            co: '',
            o3: '',
            aqi: '',
            primaryPollutant: '',
            airQualityLevel: '优',
            temperature: '',
            humidity: '',
            windSpeed: '',
            windDirection: ''
        });
        setEditingData(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('location.')) {
            const locationField = name.split('.')[1];
            setFormData({
                ...formData,
                location: {
                    ...formData.location,
                    [locationField]: value
                }
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const getAQIColor = (aqi) => {
        if (aqi <= 50) return '#00e400';
        if (aqi <= 100) return '#ffff00';
        if (aqi <= 150) return '#ff7e00';
        if (aqi <= 200) return '#ff0000';
        if (aqi <= 300) return '#8f3f97';
        return '#7e0023';
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'page-content active' },
        React.createElement('h2', { className: 'page-title' }, '空气质量监测'),
        
        React.createElement('div', { className: 'button-container' },
            React.createElement('button', {
                className: 'btn btn-primary',
                onClick: () => {
                    resetForm();
                    setShowModal(true);
                }
            }, '添加监测数据')
        ),

        loading ? 
            React.createElement('div', null, '加载中...') :
            React.createElement('table', { className: 'data-table' },
                React.createElement('thead', null,
                    React.createElement('tr', null,
                        React.createElement('th', null, '监测站名称'),
                        React.createElement('th', null, '地址'),
                        React.createElement('th', null, 'PM2.5'),
                        React.createElement('th', null, 'PM10'),
                        React.createElement('th', null, 'AQI'),
                        React.createElement('th', null, '空气质量'),
                        React.createElement('th', null, '主要污染物'),
                        React.createElement('th', null, '温度(°C)'),
                        React.createElement('th', null, '湿度(%)'),
                        React.createElement('th', null, '测量时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    airData.map(data =>
                        React.createElement('tr', { key: data.id },
                            React.createElement('td', null, data.stationName),
                            React.createElement('td', null, data.location.address),
                            React.createElement('td', null, data.pm25 + ' μg/m³'),
                            React.createElement('td', null, data.pm10 + ' μg/m³'),
                            React.createElement('td', null,
                                React.createElement('span', {
                                    style: {
                                        backgroundColor: getAQIColor(data.aqi),
                                        color: 'white',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontWeight: 'bold'
                                    }
                                }, data.aqi)
                            ),
                            React.createElement('td', null, data.airQualityLevel),
                            React.createElement('td', null, data.primaryPollutant),
                            React.createElement('td', null, data.temperature),
                            React.createElement('td', null, data.humidity),
                            React.createElement('td', null, new Date(data.measureTime).toLocaleString()),
                            React.createElement('td', { className: 'action-cell' },
                                React.createElement('div', { style: { display: 'flex', gap: '8px' } },
                                    React.createElement('button', {
                                        className: 'btn btn-warning',
                                        onClick: () => handleEdit(data)
                                    }, '编辑'),
                                    React.createElement('button', {
                                        className: 'btn btn-danger',
                                        onClick: () => handleDelete(data)
                                    }, '删除')
                                )
                            )
                        )
                    )
                )
            ),

        // Modal
        React.createElement('div', { 
            className: `modal ${showModal ? 'active' : ''}`,
            onClick: (e) => {
                if (e.target.className.includes('modal')) {
                    setShowModal(false);
                }
            }
        },
            React.createElement('div', { className: 'modal-content', style: { maxWidth: '600px' } },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h3', { className: 'modal-title' }, 
                        editingData ? '编辑空气质量数据' : '添加空气质量数据'
                    ),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: () => setShowModal(false)
                    }, '×')
                ),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' } },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测站名称'),
                            React.createElement('input', {
                                type: 'text',
                                name: 'stationName',
                                className: 'form-control',
                                value: formData.stationName,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '地址'),
                            React.createElement('input', {
                                type: 'text',
                                name: 'location.address',
                                className: 'form-control',
                                value: formData.location.address,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '纬度'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'location.latitude',
                                className: 'form-control',
                                value: formData.location.latitude,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '经度'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'location.longitude',
                                className: 'form-control',
                                value: formData.location.longitude,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'PM2.5 (μg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'pm25',
                                className: 'form-control',
                                value: formData.pm25,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'PM10 (μg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'pm10',
                                className: 'form-control',
                                value: formData.pm10,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'SO2 (μg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'so2',
                                className: 'form-control',
                                value: formData.so2,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'NO2 (μg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'no2',
                                className: 'form-control',
                                value: formData.no2,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'CO (mg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'co',
                                className: 'form-control',
                                value: formData.co,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'O3 (μg/m³)'),
                            React.createElement('input', {
                                type: 'number',
                                step: 'any',
                                name: 'o3',
                                className: 'form-control',
                                value: formData.o3,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'AQI'),
                            React.createElement('input', {
                                type: 'number',
                                name: 'aqi',
                                className: 'form-control',
                                value: formData.aqi,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '空气质量等级'),
                            React.createElement('select', {
                                name: 'airQualityLevel',
                                className: 'form-control',
                                value: formData.airQualityLevel,
                                onChange: handleInputChange,
                                required: true
                            },
                                React.createElement('option', { value: '优' }, '优'),
                                React.createElement('option', { value: '良' }, '良'),
                                React.createElement('option', { value: '轻度污染' }, '轻度污染'),
                                React.createElement('option', { value: '中度污染' }, '中度污染'),
                                React.createElement('option', { value: '重度污染' }, '重度污染'),
                                React.createElement('option', { value: '严重污染' }, '严重污染')
                            )
                        )
                    ),
                    React.createElement('div', { style: { textAlign: 'right', marginTop: '1rem' } },
                        React.createElement('button', {
                            type: 'button',
                            className: 'btn',
                            onClick: () => setShowModal(false)
                        }, '取消'),
                        React.createElement('button', {
                            type: 'submit',
                            className: 'btn btn-primary'
                        }, editingData ? '更新' : '创建')
                    )
                )
            )
        )
    );
};

export default AirQuality;