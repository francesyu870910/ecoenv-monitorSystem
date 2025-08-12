import React from 'react';
import api from '../services/api.js';

const SoilQuality = ({ isActive }) => {
    const [soilData, setSoilData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [showModal, setShowModal] = React.useState(false);
    const [editingData, setEditingData] = React.useState(null);
    const [formData, setFormData] = React.useState({
        siteName: '',
        location: {
            latitude: '',
            longitude: '',
            address: ''
        },
        soilType: '',
        ph: '',
        organicMatter: '',
        totalNitrogen: '',
        availablePhosphorus: '',
        availablePotassium: '',
        heavyMetals: {
            lead: '',
            cadmium: '',
            mercury: '',
            arsenic: '',
            chromium: ''
        },
        soilMoisture: '',
        soilTemperature: '',
        conductivity: '',
        qualityLevel: '优',
        sampleDepth: '0-20cm'
    });

    React.useEffect(() => {
        if (isActive) {
            loadSoilData();
        }
    }, [isActive]);

    const loadSoilData = async () => {
        setLoading(true);
        try {
            const data = await api.soilQuality.getAll();
            setSoilData(data);
        } catch (error) {
            await customAlert('加载土壤质量数据失败: ' + error.message, '错误');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                ph: parseFloat(formData.ph),
                organicMatter: parseFloat(formData.organicMatter),
                totalNitrogen: parseFloat(formData.totalNitrogen),
                availablePhosphorus: parseFloat(formData.availablePhosphorus),
                availablePotassium: parseFloat(formData.availablePotassium),
                heavyMetals: {
                    lead: parseFloat(formData.heavyMetals.lead),
                    cadmium: parseFloat(formData.heavyMetals.cadmium),
                    mercury: parseFloat(formData.heavyMetals.mercury),
                    arsenic: parseFloat(formData.heavyMetals.arsenic),
                    chromium: parseFloat(formData.heavyMetals.chromium)
                },
                soilMoisture: parseFloat(formData.soilMoisture),
                soilTemperature: parseFloat(formData.soilTemperature),
                conductivity: parseFloat(formData.conductivity),
                location: {
                    ...formData.location,
                    latitude: parseFloat(formData.location.latitude),
                    longitude: parseFloat(formData.location.longitude)
                }
            };

            if (editingData) {
                await api.soilQuality.update(editingData.id, submitData);
                await customAlert('土壤质量数据更新成功', '成功');
            } else {
                await api.soilQuality.create(submitData);
                await customAlert('土壤质量数据创建成功', '成功');
            }
            setShowModal(false);
            loadSoilData();
            resetForm();
        } catch (error) {
            await customAlert('操作失败: ' + error.message, '错误');
        }
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            siteName: data.siteName,
            location: data.location,
            soilType: data.soilType,
            ph: data.ph.toString(),
            organicMatter: data.organicMatter.toString(),
            totalNitrogen: data.totalNitrogen.toString(),
            availablePhosphorus: data.availablePhosphorus.toString(),
            availablePotassium: data.availablePotassium.toString(),
            heavyMetals: {
                lead: data.heavyMetals.lead.toString(),
                cadmium: data.heavyMetals.cadmium.toString(),
                mercury: data.heavyMetals.mercury.toString(),
                arsenic: data.heavyMetals.arsenic.toString(),
                chromium: data.heavyMetals.chromium.toString()
            },
            soilMoisture: data.soilMoisture.toString(),
            soilTemperature: data.soilTemperature.toString(),
            conductivity: data.conductivity.toString(),
            qualityLevel: data.qualityLevel,
            sampleDepth: data.sampleDepth
        });
        setShowModal(true);
    };

    const handleDelete = async (data) => {
        if (await customConfirm(`确定要删除监测点 "${data.siteName}" 的数据吗？`, '确认删除')) {
            try {
                await api.soilQuality.delete(data.id);
                await customAlert('数据删除成功', '成功');
                loadSoilData();
            } catch (error) {
                await customAlert('删除失败: ' + error.message, '错误');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            siteName: '',
            location: {
                latitude: '',
                longitude: '',
                address: ''
            },
            soilType: '',
            ph: '',
            organicMatter: '',
            totalNitrogen: '',
            availablePhosphorus: '',
            availablePotassium: '',
            heavyMetals: {
                lead: '',
                cadmium: '',
                mercury: '',
                arsenic: '',
                chromium: ''
            },
            soilMoisture: '',
            soilTemperature: '',
            conductivity: '',
            qualityLevel: '优',
            sampleDepth: '0-20cm'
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
        } else if (name.includes('heavyMetals.')) {
            const metalField = name.split('.')[1];
            setFormData({
                ...formData,
                heavyMetals: {
                    ...formData.heavyMetals,
                    [metalField]: value
                }
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const getQualityColor = (level) => {
        switch (level) {
            case '优': return '#00e400';
            case '良': return '#ffff00';
            case '中等': return '#ff7e00';
            case '差': return '#ff0000';
            case '极差': return '#8f3f97';
            default: return '#cccccc';
        }
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'page-content active' },
        React.createElement('h2', { className: 'page-title' }, '土壤质量监测'),
        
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
                        React.createElement('th', null, '监测点名称'),
                        React.createElement('th', null, '地址'),
                        React.createElement('th', null, '土壤类型'),
                        React.createElement('th', null, 'pH值'),
                        React.createElement('th', null, '有机质(%)'),
                        React.createElement('th', null, '全氮(%)'),
                        React.createElement('th', null, '有效磷(mg/kg)'),
                        React.createElement('th', null, '有效钾(mg/kg)'),
                        React.createElement('th', null, '质量等级'),
                        React.createElement('th', null, '测量时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    soilData.map(data =>
                        React.createElement('tr', { key: data.id },
                            React.createElement('td', null, data.siteName),
                            React.createElement('td', null, data.location.address),
                            React.createElement('td', null, data.soilType),
                            React.createElement('td', null, data.ph.toFixed(1)),
                            React.createElement('td', null, data.organicMatter.toFixed(1)),
                            React.createElement('td', null, data.totalNitrogen.toFixed(2)),
                            React.createElement('td', null, data.availablePhosphorus.toFixed(1)),
                            React.createElement('td', null, data.availablePotassium.toFixed(1)),
                            React.createElement('td', null,
                                React.createElement('span', {
                                    style: {
                                        backgroundColor: getQualityColor(data.qualityLevel),
                                        color: 'white',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontWeight: 'bold'
                                    }
                                }, data.qualityLevel)
                            ),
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
            React.createElement('div', { className: 'modal-content', style: { maxWidth: '800px' } },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h3', { className: 'modal-title' }, 
                        editingData ? '编辑土壤质量数据' : '添加土壤质量数据'
                    ),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: () => setShowModal(false)
                    }, '×')
                ),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' } },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测点名称'),
                            React.createElement('input', {
                                type: 'text',
                                name: 'siteName',
                                className: 'form-control',
                                value: formData.siteName,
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
                            React.createElement('label', null, '土壤类型'),
                            React.createElement('select', {
                                name: 'soilType',
                                className: 'form-control',
                                value: formData.soilType,
                                onChange: handleInputChange,
                                required: true
                            },
                                React.createElement('option', { value: '' }, '请选择'),
                                React.createElement('option', { value: '壤土' }, '壤土'),
                                React.createElement('option', { value: '砂土' }, '砂土'),
                                React.createElement('option', { value: '黏土' }, '黏土'),
                                React.createElement('option', { value: '水稻土' }, '水稻土'),
                                React.createElement('option', { value: '盐碱土' }, '盐碱土')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'pH值'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'ph',
                                className: 'form-control',
                                value: formData.ph,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '有机质含量(%)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'organicMatter',
                                className: 'form-control',
                                value: formData.organicMatter,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '全氮含量(%)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'totalNitrogen',
                                className: 'form-control',
                                value: formData.totalNitrogen,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '有效磷(mg/kg)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'availablePhosphorus',
                                className: 'form-control',
                                value: formData.availablePhosphorus,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '有效钾(mg/kg)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'availablePotassium',
                                className: 'form-control',
                                value: formData.availablePotassium,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '土壤含水量(%)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'soilMoisture',
                                className: 'form-control',
                                value: formData.soilMoisture,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '土壤温度(°C)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                name: 'soilTemperature',
                                className: 'form-control',
                                value: formData.soilTemperature,
                                onChange: handleInputChange,
                                required: true
                            })
                        )
                    ),
                    
                    React.createElement('h4', { style: { marginTop: '1.5rem', marginBottom: '1rem' } }, '重金属含量 (mg/kg)'),
                    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' } },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '铅'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'heavyMetals.lead',
                                className: 'form-control',
                                value: formData.heavyMetals.lead,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '镉'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'heavyMetals.cadmium',
                                className: 'form-control',
                                value: formData.heavyMetals.cadmium,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '汞'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'heavyMetals.mercury',
                                className: 'form-control',
                                value: formData.heavyMetals.mercury,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '砷'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'heavyMetals.arsenic',
                                className: 'form-control',
                                value: formData.heavyMetals.arsenic,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '铬'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'heavyMetals.chromium',
                                className: 'form-control',
                                value: formData.heavyMetals.chromium,
                                onChange: handleInputChange,
                                required: true
                            })
                        )
                    ),
                    
                    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' } },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '电导率(mS/cm)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                name: 'conductivity',
                                className: 'form-control',
                                value: formData.conductivity,
                                onChange: handleInputChange,
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '质量等级'),
                            React.createElement('select', {
                                name: 'qualityLevel',
                                className: 'form-control',
                                value: formData.qualityLevel,
                                onChange: handleInputChange,
                                required: true
                            },
                                React.createElement('option', { value: '优' }, '优'),
                                React.createElement('option', { value: '良' }, '良'),
                                React.createElement('option', { value: '中等' }, '中等'),
                                React.createElement('option', { value: '差' }, '差'),
                                React.createElement('option', { value: '极差' }, '极差')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '采样深度'),
                            React.createElement('select', {
                                name: 'sampleDepth',
                                className: 'form-control',
                                value: formData.sampleDepth,
                                onChange: handleInputChange,
                                required: true
                            },
                                React.createElement('option', { value: '0-20cm' }, '0-20cm'),
                                React.createElement('option', { value: '20-40cm' }, '20-40cm'),
                                React.createElement('option', { value: '40-60cm' }, '40-60cm'),
                                React.createElement('option', { value: '60-80cm' }, '60-80cm')
                            )
                        )
                    ),
                    
                    React.createElement('div', { style: { textAlign: 'right', marginTop: '2rem' } },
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

export default SoilQuality;