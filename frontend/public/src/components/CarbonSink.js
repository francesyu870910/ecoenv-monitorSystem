const CarbonSink = ({ isActive }) => {
    const [carbonSinkData, setCarbonSinkData] = React.useState([]);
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
        ecosystemType: '森林生态系统',
        monitoringArea: '',
        monitorPerson: '',
        monitorMethod: '样地调查法',
        abovegroundBiomass: '',
        vegetationCarbonStock: '',
        soilCarbonStock: '',
        totalCarbonStock: '',
        annualCarbonSequestration: '',
        forestCoverage: '',
        averageTreeHeight: '',
        treeDensity: '',
        carbonSinkLevel: '高',
        co2EquivalentSequestration: ''
    });

    React.useEffect(() => {
        if (isActive) {
            loadCarbonSinkData();
        }
    }, [isActive]);

    const loadCarbonSinkData = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/carbon-sink');
            if (response.ok) {
                const data = await response.json();
                setCarbonSinkData(data);
            } else {
                console.error('Failed to load carbon sink data');
            }
        } catch (error) {
            console.error('Error loading carbon sink data:', error);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const submitData = {
            ...formData,
            monitorDate: new Date().toISOString(),
            monitoringArea: parseFloat(formData.monitoringArea),
            abovegroundBiomass: parseFloat(formData.abovegroundBiomass),
            vegetationCarbonStock: parseFloat(formData.vegetationCarbonStock),
            soilCarbonStock: parseFloat(formData.soilCarbonStock),
            totalCarbonStock: parseFloat(formData.totalCarbonStock),
            annualCarbonSequestration: parseFloat(formData.annualCarbonSequestration),
            forestCoverage: parseFloat(formData.forestCoverage),
            averageTreeHeight: parseFloat(formData.averageTreeHeight),
            treeDensity: parseInt(formData.treeDensity),
            co2EquivalentSequestration: parseFloat(formData.co2EquivalentSequestration),
            location: {
                latitude: parseFloat(formData.location.latitude),
                longitude: parseFloat(formData.location.longitude),
                address: formData.location.address
            },
            belowgroundBiomass: 0,
            deadWoodBiomass: 0,
            litterBiomass: 0,
            soilCarbonContent: 0,
            soilBulkDensity: 0,
            soilDepth: 0,
            carbonSequestrationRate: 0,
            averageDbh: 0,
            annualPrecipitation: 0,
            averageTemperature: 0,
            soilType: '',
            climateZone: '',
            carbonSinkDescription: ''
        };

        try {
            const url = editingData ? `/api/carbon-sink/${editingData.id}` : '/api/carbon-sink';
            const method = editingData ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData)
            });

            if (response.ok) {
                loadCarbonSinkData();
                setShowModal(false);
                resetForm();
            } else {
                console.error('Failed to save carbon sink data');
            }
        } catch (error) {
            console.error('Error saving carbon sink data:', error);
        }
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            siteName: data.siteName,
            location: {
                latitude: data.location.latitude.toString(),
                longitude: data.location.longitude.toString(),
                address: data.location.address
            },
            ecosystemType: data.ecosystemType,
            monitoringArea: data.monitoringArea.toString(),
            monitorPerson: data.monitorPerson,
            monitorMethod: data.monitorMethod,
            abovegroundBiomass: data.abovegroundBiomass.toString(),
            vegetationCarbonStock: data.vegetationCarbonStock.toString(),
            soilCarbonStock: data.soilCarbonStock.toString(),
            totalCarbonStock: data.totalCarbonStock.toString(),
            annualCarbonSequestration: data.annualCarbonSequestration.toString(),
            forestCoverage: data.forestCoverage.toString(),
            averageTreeHeight: data.averageTreeHeight.toString(),
            treeDensity: data.treeDensity.toString(),
            carbonSinkLevel: data.carbonSinkLevel,
            co2EquivalentSequestration: data.co2EquivalentSequestration.toString()
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (await customConfirm('确定要删除这条碳汇计量数据吗？', '确认删除')) {
            try {
                const response = await fetch(`/api/carbon-sink/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    loadCarbonSinkData();
                }
            } catch (error) {
                console.error('Error deleting carbon sink data:', error);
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
            ecosystemType: '森林生态系统',
            monitoringArea: '',
            monitorPerson: '',
            monitorMethod: '样地调查法',
            abovegroundBiomass: '',
            vegetationCarbonStock: '',
            soilCarbonStock: '',
            totalCarbonStock: '',
            annualCarbonSequestration: '',
            forestCoverage: '',
            averageTreeHeight: '',
            treeDensity: '',
            carbonSinkLevel: '高',
            co2EquivalentSequestration: ''
        });
        setEditingData(null);
    };

    const getCarbonSinkColor = (level) => {
        const colors = {
            '高': '#00ff00',
            '中': '#ffff00',
            '低': '#ffa500',
            '极低': '#ff0000'
        };
        return colors[level] || '#ccc';
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'carbon-sink-container' },
        React.createElement('h2', { className: 'page-title' }, '🌳 碳汇计量监测'),
        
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
                        React.createElement('th', null, '生态系统类型'),
                        React.createElement('th', null, '监测面积'),
                        React.createElement('th', null, '总碳储量'),
                        React.createElement('th', null, '年碳汇量'),
                        React.createElement('th', null, 'CO2固存量'),
                        React.createElement('th', null, '碳汇等级'),
                        React.createElement('th', null, '监测时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    carbonSinkData.map(data =>
                        React.createElement('tr', { key: data.id },
                            React.createElement('td', null, data.siteName),
                            React.createElement('td', null, data.ecosystemType),
                            React.createElement('td', null, `${data.monitoringArea} ha`),
                            React.createElement('td', null, `${data.totalCarbonStock} tC/ha`),
                            React.createElement('td', null, `${data.annualCarbonSequestration} tC/ha/year`),
                            React.createElement('td', null, `${data.co2EquivalentSequestration} tCO2/ha/year`),
                            React.createElement('td', null,
                                React.createElement('span', {
                                    className: 'carbon-badge',
                                    style: { backgroundColor: getCarbonSinkColor(data.carbonSinkLevel) }
                                }, data.carbonSinkLevel)
                            ),
                            React.createElement('td', null, new Date(data.monitorDate).toLocaleDateString()),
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
                    React.createElement('h3', null, editingData ? '编辑碳汇计量数据' : '添加碳汇计量数据'),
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
                                value: formData.siteName,
                                onChange: (e) => setFormData({...formData, siteName: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '生态系统类型'),
                            React.createElement('select', {
                                value: formData.ecosystemType,
                                onChange: (e) => setFormData({...formData, ecosystemType: e.target.value})
                            },
                                React.createElement('option', { value: '森林生态系统' }, '森林生态系统'),
                                React.createElement('option', { value: '草原生态系统' }, '草原生态系统'),
                                React.createElement('option', { value: '湿地生态系统' }, '湿地生态系统'),
                                React.createElement('option', { value: '农田生态系统' }, '农田生态系统')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '监测面积 (ha)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.monitoringArea,
                                onChange: (e) => setFormData({...formData, monitoringArea: e.target.value}),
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
                            React.createElement('label', null, '地上生物量 (t/ha)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.abovegroundBiomass,
                                onChange: (e) => setFormData({...formData, abovegroundBiomass: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '植被碳储量 (tC/ha)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.vegetationCarbonStock,
                                onChange: (e) => setFormData({...formData, vegetationCarbonStock: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '土壤碳储量 (tC/ha)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.soilCarbonStock,
                                onChange: (e) => setFormData({...formData, soilCarbonStock: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '总碳储量 (tC/ha)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.totalCarbonStock,
                                onChange: (e) => setFormData({...formData, totalCarbonStock: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '年碳汇量 (tC/ha/year)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.annualCarbonSequestration,
                                onChange: (e) => setFormData({...formData, annualCarbonSequestration: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, 'CO2当量固存量 (tCO2/ha/year)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.co2EquivalentSequestration,
                                onChange: (e) => setFormData({...formData, co2EquivalentSequestration: e.target.value}),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '碳汇等级'),
                            React.createElement('select', {
                                value: formData.carbonSinkLevel,
                                onChange: (e) => setFormData({...formData, carbonSinkLevel: e.target.value})
                            },
                                React.createElement('option', { value: '高' }, '高'),
                                React.createElement('option', { value: '中' }, '中'),
                                React.createElement('option', { value: '低' }, '低'),
                                React.createElement('option', { value: '极低' }, '极低')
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