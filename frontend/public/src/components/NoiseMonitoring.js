const NoiseMonitoring = ({ isActive }) => {
    const [noiseData, setNoiseData] = React.useState([]);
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
        monitorType: '环境噪声',
        areaType: '居住区',
        measurePerson: '',
        weatherCondition: '晴',
        temperature: '',
        equivalentLevel: '',
        maxLevel: '',
        minLevel: '',
        dayTimeLevel: '',
        nightTimeLevel: '',
        noiseLevel: '较安静',
        exceedsStandard: false,
        standardLimit: '',
        primaryNoiseSource: '交通噪声'
    });

    React.useEffect(() => {
        if (isActive) {
            loadNoiseData();
        }
    }, [isActive]);

    const loadNoiseData = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/noise-monitoring');
            if (response.ok) {
                const data = await response.json();
                setNoiseData(data);
            } else {
                console.error('Failed to load noise data');
            }
        } catch (error) {
            console.error('Error loading noise data:', error);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const submitData = {
            ...formData,
            measureTime: new Date().toISOString(),
            temperature: parseFloat(formData.temperature),
            equivalentLevel: parseFloat(formData.equivalentLevel),
            maxLevel: parseFloat(formData.maxLevel),
            minLevel: parseFloat(formData.minLevel),
            dayTimeLevel: parseFloat(formData.dayTimeLevel),
            nightTimeLevel: parseFloat(formData.nightTimeLevel),
            standardLimit: parseFloat(formData.standardLimit),
            location: {
                latitude: parseFloat(formData.location.latitude),
                longitude: parseFloat(formData.location.longitude),
                address: formData.location.address
            },
            instantaneousLevel: 0,
            l10: 0,
            l50: 0,
            l90: 0,
            lowFrequency: 0,
            midFrequency: 0,
            highFrequency: 0,
            dayNightLevel: 0,
            noiseDescription: '',
            applicableStandard: 'GB 3096-2008',
            exceedValue: 0,
            noiseCharacteristics: '',
            impactAssessment: '',
            humidity: 0,
            windSpeed: 0
        };

        try {
            const url = editingData ? `/api/noise-monitoring/${editingData.id}` : '/api/noise-monitoring';
            const method = editingData ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData)
            });

            if (response.ok) {
                loadNoiseData();
                setShowModal(false);
                resetForm();
            } else {
                console.error('Failed to save noise data');
            }
        } catch (error) {
            console.error('Error saving noise data:', error);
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
            monitorType: data.monitorType,
            areaType: data.areaType,
            measurePerson: data.measurePerson,
            weatherCondition: data.weatherCondition,
            temperature: data.temperature.toString(),
            equivalentLevel: data.equivalentLevel.toString(),
            maxLevel: data.maxLevel.toString(),
            minLevel: data.minLevel.toString(),
            dayTimeLevel: data.dayTimeLevel.toString(),
            nightTimeLevel: data.nightTimeLevel.toString(),
            noiseLevel: data.noiseLevel,
            exceedsStandard: data.exceedsStandard,
            standardLimit: data.standardLimit.toString(),
            primaryNoiseSource: data.primaryNoiseSource
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (await customConfirm('确定要删除这条噪声监测数据吗？', '确认删除')) {
            try {
                const response = await fetch(`/api/noise-monitoring/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    loadNoiseData();
                }
            } catch (error) {
                console.error('Error deleting noise data:', error);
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
            monitorType: '环境噪声',
            areaType: '居住区',
            measurePerson: '',
            weatherCondition: '晴',
            temperature: '',
            equivalentLevel: '',
            maxLevel: '',
            minLevel: '',
            dayTimeLevel: '',
            nightTimeLevel: '',
            noiseLevel: '较安静',
            exceedsStandard: false,
            standardLimit: '',
            primaryNoiseSource: '交通噪声'
        });
        setEditingData(null);
    };

    const getNoiseColor = (level) => {
        const colors = {
            '安静': '#00ff00',
            '较安静': '#90ee90',
            '一般': '#ffff00',
            '较吵': '#ffa500',
            '吵闹': '#ff6347',
            '极吵': '#ff0000'
        };
        return colors[level] || '#ccc';
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'noise-monitoring-container' },
        React.createElement('h2', { className: 'page-title' }, '🔊 噪声监测'),
        
        React.createElement('div', { className: 'button-container' },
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
                        React.createElement('th', null, '区域类型'),
                        React.createElement('th', null, '等效声级'),
                        React.createElement('th', null, '昼间声级'),
                        React.createElement('th', null, '夜间声级'),
                        React.createElement('th', null, '噪声等级'),
                        React.createElement('th', null, '是否超标'),
                        React.createElement('th', null, '监测时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    noiseData.map(data =>
                        React.createElement('tr', { key: data.id },
                            React.createElement('td', null, data.stationName),
                            React.createElement('td', null, data.areaType),
                            React.createElement('td', null, `${data.equivalentLevel} dB`),
                            React.createElement('td', null, `${data.dayTimeLevel} dB`),
                            React.createElement('td', null, `${data.nightTimeLevel} dB`),
                            React.createElement('td', null,
                                React.createElement('span', {
                                    className: 'noise-badge',
                                    style: { backgroundColor: getNoiseColor(data.noiseLevel) }
                                }, data.noiseLevel)
                            ),
                            React.createElement('td', null,
                                React.createElement('span', {
                                    className: data.exceedsStandard ? 'exceed-yes' : 'exceed-no'
                                }, data.exceedsStandard ? '是' : '否')
                            ),
                            React.createElement('td', null, new Date(data.measureTime).toLocaleString()),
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

        showModal && React.createElement('div', { 
            className: 'modal-overlay',
            onClick: (e) => {
                if (e.target.className.includes('modal-overlay')) {
                    setShowModal(false);
                }
            }
        },
            React.createElement('div', { className: 'modal-content', style: { maxWidth: '800px' } },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h3', null, editingData ? '编辑噪声监测数据' : '添加噪声监测数据'),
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
                            React.createElement('label', null, '监测类型'),
                            React.createElement('select', {
                                value: formData.monitorType,
                                onChange: (e) => setFormData({...formData, monitorType: e.target.value})
                            },
                                React.createElement('option', { value: '环境噪声' }, '环境噪声'),
                                React.createElement('option', { value: '交通噪声' }, '交通噪声'),
                                React.createElement('option', { value: '工业噪声' }, '工业噪声'),
                                React.createElement('option', { value: '施工噪声' }, '施工噪声')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '区域类型'),
                            React.createElement('select', {
                                value: formData.areaType,
                                onChange: (e) => setFormData({...formData, areaType: e.target.value})
                            },
                                React.createElement('option', { value: '居住区' }, '居住区'),
                                React.createElement('option', { value: '商业区' }, '商业区'),
                                React.createElement('option', { value: '工业区' }, '工业区'),
                                React.createElement('option', { value: '交通干线' }, '交通干线')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测人员'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.measurePerson,
                                onChange: (e) => setFormData({...formData, measurePerson: e.target.value})
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '等效连续A声级 (dB)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                value: formData.equivalentLevel,
                                onChange: (e) => setFormData({...formData, equivalentLevel: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '最大声级 (dB)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                value: formData.maxLevel,
                                onChange: (e) => setFormData({...formData, maxLevel: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '昼间声级 (dB)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                value: formData.dayTimeLevel,
                                onChange: (e) => setFormData({...formData, dayTimeLevel: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '夜间声级 (dB)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                value: formData.nightTimeLevel,
                                onChange: (e) => setFormData({...formData, nightTimeLevel: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '噪声等级'),
                            React.createElement('select', {
                                value: formData.noiseLevel,
                                onChange: (e) => setFormData({...formData, noiseLevel: e.target.value})
                            },
                                React.createElement('option', { value: '安静' }, '安静'),
                                React.createElement('option', { value: '较安静' }, '较安静'),
                                React.createElement('option', { value: '一般' }, '一般'),
                                React.createElement('option', { value: '较吵' }, '较吵'),
                                React.createElement('option', { value: '吵闹' }, '吵闹'),
                                React.createElement('option', { value: '极吵' }, '极吵')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '标准限值 (dB)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.1',
                                value: formData.standardLimit,
                                onChange: (e) => setFormData({...formData, standardLimit: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '是否超标'),
                            React.createElement('select', {
                                value: formData.exceedsStandard.toString(),
                                onChange: (e) => setFormData({...formData, exceedsStandard: e.target.value === 'true'})
                            },
                                React.createElement('option', { value: 'false' }, '否'),
                                React.createElement('option', { value: 'true' }, '是')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '主要噪声源'),
                            React.createElement('select', {
                                value: formData.primaryNoiseSource,
                                onChange: (e) => setFormData({...formData, primaryNoiseSource: e.target.value})
                            },
                                React.createElement('option', { value: '交通噪声' }, '交通噪声'),
                                React.createElement('option', { value: '工业噪声' }, '工业噪声'),
                                React.createElement('option', { value: '施工噪声' }, '施工噪声'),
                                React.createElement('option', { value: '社会生活噪声' }, '社会生活噪声')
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