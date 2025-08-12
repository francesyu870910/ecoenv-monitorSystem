const WaterQuality = ({ isActive }) => {
    const [waterData, setWaterData] = React.useState([]);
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
        dissolvedOxygen: '',
        cod: '',
        totalNitrogen: '',
        totalPhosphorus: '',
        ammoniaNitrogen: '',
        ph: '',
        turbidity: '',
        permanganateIndex: '',
        lead: '',
        mercury: '',
        cadmium: '',
        chromium: '',
        totalColiform: '',
        fecalColiform: '',
        waterQualityLevel: 'I类',
        qualityDescription: '',
        suitableUse: '',
        monitorPerson: '',
        weatherCondition: '',
        waterTemperature: ''
    });

    React.useEffect(() => {
        if (isActive) {
            loadWaterData();
        }
    }, [isActive]);

    const loadWaterData = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/water-quality');
            if (response.ok) {
                const data = await response.json();
                setWaterData(data);
            } else {
                console.error('Failed to load water quality data');
            }
        } catch (error) {
            console.error('Error loading water quality data:', error);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const submitData = {
            ...formData,
            monitorTime: new Date().toISOString(),
            dissolvedOxygen: parseFloat(formData.dissolvedOxygen),
            cod: parseFloat(formData.cod),
            totalNitrogen: parseFloat(formData.totalNitrogen),
            totalPhosphorus: parseFloat(formData.totalPhosphorus),
            ammoniaNitrogen: parseFloat(formData.ammoniaNitrogen),
            ph: parseFloat(formData.ph),
            turbidity: parseFloat(formData.turbidity),
            permanganateIndex: parseFloat(formData.permanganateIndex),
            lead: parseFloat(formData.lead),
            mercury: parseFloat(formData.mercury),
            cadmium: parseFloat(formData.cadmium),
            chromium: parseFloat(formData.chromium),
            totalColiform: parseInt(formData.totalColiform),
            fecalColiform: parseInt(formData.fecalColiform),
            waterTemperature: parseFloat(formData.waterTemperature),
            location: {
                latitude: parseFloat(formData.location.latitude),
                longitude: parseFloat(formData.location.longitude),
                address: formData.location.address
            }
        };

        try {
            const url = editingData ? `/api/water-quality/${editingData.id}` : '/api/water-quality';
            const method = editingData ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData)
            });

            if (response.ok) {
                loadWaterData();
                setShowModal(false);
                resetForm();
            } else {
                console.error('Failed to save water quality data');
            }
        } catch (error) {
            console.error('Error saving water quality data:', error);
        }
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            stationName: data.stationName,
            location: {
                latitude: data.location.latitude.toString(),
                longitude: data.location.longitude.toString(),
                address: data.location.address
            },
            dissolvedOxygen: data.dissolvedOxygen.toString(),
            cod: data.cod.toString(),
            totalNitrogen: data.totalNitrogen.toString(),
            totalPhosphorus: data.totalPhosphorus.toString(),
            ammoniaNitrogen: data.ammoniaNitrogen.toString(),
            ph: data.ph.toString(),
            turbidity: data.turbidity.toString(),
            permanganateIndex: data.permanganateIndex.toString(),
            lead: data.lead.toString(),
            mercury: data.mercury.toString(),
            cadmium: data.cadmium.toString(),
            chromium: data.chromium.toString(),
            totalColiform: data.totalColiform.toString(),
            fecalColiform: data.fecalColiform.toString(),
            waterQualityLevel: data.waterQualityLevel,
            qualityDescription: data.qualityDescription,
            suitableUse: data.suitableUse,
            monitorPerson: data.monitorPerson,
            weatherCondition: data.weatherCondition,
            waterTemperature: data.waterTemperature.toString()
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (await customConfirm('确定要删除这条水质监测数据吗？', '确认删除')) {
            try {
                const response = await fetch(`/api/water-quality/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    loadWaterData();
                }
            } catch (error) {
                console.error('Error deleting water quality data:', error);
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
            dissolvedOxygen: '',
            cod: '',
            totalNitrogen: '',
            totalPhosphorus: '',
            ammoniaNitrogen: '',
            ph: '',
            turbidity: '',
            permanganateIndex: '',
            lead: '',
            mercury: '',
            cadmium: '',
            chromium: '',
            totalColiform: '',
            fecalColiform: '',
            waterQualityLevel: 'I类',
            qualityDescription: '',
            suitableUse: '',
            monitorPerson: '',
            weatherCondition: '',
            waterTemperature: ''
        });
        setEditingData(null);
    };

    const getQualityColor = (level) => {
        const colors = {
            'I类': '#00ff00',
            'II类': '#00bfff', 
            'III类': '#ffff00',
            'IV类': '#ffa500',
            'V类': '#ff0000',
            '劣V类': '#8b0000'
        };
        return colors[level] || '#ccc';
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'water-quality-container' },
        React.createElement('div', { className: 'page-header' },
            React.createElement('h2', null, '💧 水质监测'),
            React.createElement('button', {
                className: 'btn btn-primary',
                onClick: () => {
                    resetForm();
                    setShowModal(true);
                }
            }, '添加监测数据')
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
                            React.createElement('td', null,
                                React.createElement('span', {
                                    className: 'quality-badge',
                                    style: { backgroundColor: getQualityColor(data.waterQualityLevel) }
                                }, data.waterQualityLevel)
                            ),
                            React.createElement('td', null, new Date(data.monitorTime).toLocaleString()),
                            React.createElement('td', null,
                                React.createElement('button', {
                                    className: 'btn btn-sm btn-outline',
                                    onClick: () => handleEdit(data)
                                }, '编辑'),
                                ' ',
                                React.createElement('button', {
                                    className: 'btn btn-sm btn-danger',
                                    onClick: () => handleDelete(data.id)
                                }, '删除')
                            )
                        )
                    )
                )
            )
        ),

        showModal && React.createElement('div', { className: 'modal-overlay' },
            React.createElement('div', { className: 'modal-content water-modal' },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h3', null, editingData ? '编辑水质监测数据' : '添加水质监测数据'),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: () => setShowModal(false)
                    }, '×')
                ),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { className: 'form-grid' },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测站点名称'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.stationName,
                                onChange: (e) => setFormData({...formData, stationName: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测人员'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.monitorPerson,
                                onChange: (e) => setFormData({...formData, monitorPerson: e.target.value})
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '地址'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.location.address,
                                onChange: (e) => setFormData({...formData, location: {...formData.location, address: e.target.value}})
                            })
                        )
                    ),
                    
                    React.createElement('h4', null, '基本理化指标'),
                    React.createElement('div', { className: 'form-grid' },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '溶解氧 (mg/L)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.dissolvedOxygen,
                                onChange: (e) => setFormData({...formData, dissolvedOxygen: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'COD (mg/L)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.cod,
                                onChange: (e) => setFormData({...formData, cod: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '总氮 (mg/L)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.totalNitrogen,
                                onChange: (e) => setFormData({...formData, totalNitrogen: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '总磷 (mg/L)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.totalPhosphorus,
                                onChange: (e) => setFormData({...formData, totalPhosphorus: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'pH值'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                min: '0',
                                max: '14',
                                value: formData.ph,
                                onChange: (e) => setFormData({...formData, ph: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '水质等级'),
                            React.createElement('select', {
                                value: formData.waterQualityLevel,
                                onChange: (e) => setFormData({...formData, waterQualityLevel: e.target.value})
                            },
                                React.createElement('option', { value: 'I类' }, 'I类'),
                                React.createElement('option', { value: 'II类' }, 'II类'),
                                React.createElement('option', { value: 'III类' }, 'III类'),
                                React.createElement('option', { value: 'IV类' }, 'IV类'),
                                React.createElement('option', { value: 'V类' }, 'V类'),
                                React.createElement('option', { value: '劣V类' }, '劣V类')
                            )
                        )
                    ),

                    React.createElement('div', { className: 'modal-actions' },
                        React.createElement('button', {
                            type: 'button',
                            className: 'btn btn-secondary',
                            onClick: () => setShowModal(false)
                        }, '取消'),
                        React.createElement('button', {
                            type: 'submit',
                            className: 'btn btn-primary'
                        }, editingData ? '更新' : '添加')
                    )
                )
            )
        )
    );
};