const Biodiversity = ({ isActive }) => {
    const [biodiversityData, setBiodiversityData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [showModal, setShowModal] = React.useState(false);
    const [editingData, setEditingData] = React.useState(null);
    const [formData, setFormData] = React.useState({
        surveyName: '',
        location: {
            latitude: '',
            longitude: '',
            address: ''
        },
        ecosystemType: '森林生态系统',
        surveyArea: '',
        surveyPerson: '',
        surveyMethod: '样方调查法',
        totalPlantSpecies: '',
        totalAnimalSpecies: '',
        mammalsSpecies: '',
        birdsSpecies: '',
        shannonIndex: '',
        simpsonIndex: '',
        ecosystemHealthLevel: '健康',
        vegetationCoverage: '',
        threatLevel: '低'
    });

    React.useEffect(() => {
        if (isActive) {
            loadBiodiversityData();
        }
    }, [isActive]);

    const loadBiodiversityData = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/biodiversity');
            if (response.ok) {
                const data = await response.json();
                setBiodiversityData(data);
            } else {
                console.error('Failed to load biodiversity data');
            }
        } catch (error) {
            console.error('Error loading biodiversity data:', error);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const submitData = {
            ...formData,
            surveyDate: new Date().toISOString(),
            surveyArea: parseFloat(formData.surveyArea),
            totalPlantSpecies: parseInt(formData.totalPlantSpecies),
            totalAnimalSpecies: parseInt(formData.totalAnimalSpecies),
            mammalsSpecies: parseInt(formData.mammalsSpecies),
            birdsSpecies: parseInt(formData.birdsSpecies),
            shannonIndex: parseFloat(formData.shannonIndex),
            simpsonIndex: parseFloat(formData.simpsonIndex),
            vegetationCoverage: parseFloat(formData.vegetationCoverage),
            location: {
                latitude: parseFloat(formData.location.latitude),
                longitude: parseFloat(formData.location.longitude),
                address: formData.location.address
            },
            dominantPlantSpecies: [],
            keyProtectedSpecies: [],
            threatFactors: [],
            conservationMeasures: []
        };

        try {
            const url = editingData ? `/api/biodiversity/${editingData.id}` : '/api/biodiversity';
            const method = editingData ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData)
            });

            if (response.ok) {
                loadBiodiversityData();
                setShowModal(false);
                resetForm();
            } else {
                console.error('Failed to save biodiversity data');
            }
        } catch (error) {
            console.error('Error saving biodiversity data:', error);
        }
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            surveyName: data.surveyName,
            location: {
                latitude: data.location.latitude.toString(),
                longitude: data.location.longitude.toString(),
                address: data.location.address
            },
            ecosystemType: data.ecosystemType,
            surveyArea: data.surveyArea.toString(),
            surveyPerson: data.surveyPerson,
            surveyMethod: data.surveyMethod,
            totalPlantSpecies: data.totalPlantSpecies.toString(),
            totalAnimalSpecies: data.totalAnimalSpecies.toString(),
            mammalsSpecies: data.mammalsSpecies.toString(),
            birdsSpecies: data.birdsSpecies.toString(),
            shannonIndex: data.shannonIndex.toString(),
            simpsonIndex: data.simpsonIndex.toString(),
            ecosystemHealthLevel: data.ecosystemHealthLevel,
            vegetationCoverage: data.vegetationCoverage.toString(),
            threatLevel: data.threatLevel
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (await customConfirm('确定要删除这条生物多样性调查数据吗？', '确认删除')) {
            try {
                const response = await fetch(`/api/biodiversity/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    loadBiodiversityData();
                }
            } catch (error) {
                console.error('Error deleting biodiversity data:', error);
            }
        }
    };

    const resetForm = () => {
        setFormData({
            surveyName: '',
            location: {
                latitude: '',
                longitude: '',
                address: ''
            },
            ecosystemType: '森林生态系统',
            surveyArea: '',
            surveyPerson: '',
            surveyMethod: '样方调查法',
            totalPlantSpecies: '',
            totalAnimalSpecies: '',
            mammalsSpecies: '',
            birdsSpecies: '',
            shannonIndex: '',
            simpsonIndex: '',
            ecosystemHealthLevel: '健康',
            vegetationCoverage: '',
            threatLevel: '低'
        });
        setEditingData(null);
    };

    const getHealthColor = (level) => {
        const colors = {
            '健康': '#00ff00',
            '亚健康': '#ffff00',
            '不健康': '#ffa500',
            '严重退化': '#ff0000'
        };
        return colors[level] || '#ccc';
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'biodiversity-container' },
        React.createElement('h2', { className: 'page-title' }, '🦋 生物多样性监测'),

        React.createElement('div', { className: 'button-container' },
            React.createElement('button', {
                className: 'btn btn-primary',
                onClick: () => {
                    resetForm();
                    setShowModal(true);
                }
            }, '添加调查数据')
        ),

        loading ? React.createElement('div', { className: 'loading' }, '正在加载...') :
            React.createElement('div', { className: 'data-table-container' },
                React.createElement('table', { className: 'data-table' },
                    React.createElement('thead', null,
                        React.createElement('tr', null,
                            React.createElement('th', null, '调查名称'),
                            React.createElement('th', null, '生态系统类型'),
                            React.createElement('th', null, '调查面积'),
                            React.createElement('th', null, '植物种数'),
                            React.createElement('th', null, '动物种数'),
                            React.createElement('th', null, '多样性指数'),
                            React.createElement('th', null, '健康状况'),
                            React.createElement('th', null, '调查时间'),
                            React.createElement('th', null, '操作')
                        )
                    ),
                    React.createElement('tbody', null,
                        biodiversityData.map(data =>
                            React.createElement('tr', { key: data.id },
                                React.createElement('td', null, data.surveyName),
                                React.createElement('td', null, data.ecosystemType),
                                React.createElement('td', null, `${data.surveyArea} km²`),
                                React.createElement('td', null, data.totalPlantSpecies),
                                React.createElement('td', null, data.totalAnimalSpecies),
                                React.createElement('td', null, data.shannonIndex ? data.shannonIndex.toFixed(2) : '-'),
                                React.createElement('td', null,
                                    React.createElement('span', {
                                        className: 'health-badge',
                                        style: { backgroundColor: getHealthColor(data.ecosystemHealthLevel) }
                                    }, data.ecosystemHealthLevel)
                                ),
                                React.createElement('td', null, new Date(data.surveyDate).toLocaleDateString()),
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
                    React.createElement('h3', null, editingData ? '编辑生物多样性调查' : '添加生物多样性调查'),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: () => setShowModal(false)
                    }, '×')
                ),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { className: 'form-grid' },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '调查名称'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.surveyName,
                                onChange: (e) => setFormData({ ...formData, surveyName: e.target.value }),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '生态系统类型'),
                            React.createElement('select', {
                                value: formData.ecosystemType,
                                onChange: (e) => setFormData({ ...formData, ecosystemType: e.target.value })
                            },
                                React.createElement('option', { value: '森林生态系统' }, '森林生态系统'),
                                React.createElement('option', { value: '草原生态系统' }, '草原生态系统'),
                                React.createElement('option', { value: '湿地生态系统' }, '湿地生态系统'),
                                React.createElement('option', { value: '海洋生态系统' }, '海洋生态系统'),
                                React.createElement('option', { value: '淡水生态系统' }, '淡水生态系统'),
                                React.createElement('option', { value: '城市生态系统' }, '城市生态系统')
                            )
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '调查面积 (km²)'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.surveyArea,
                                onChange: (e) => setFormData({ ...formData, surveyArea: e.target.value }),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '调查人员'),
                            React.createElement('input', {
                                type: 'text',
                                value: formData.surveyPerson,
                                onChange: (e) => setFormData({ ...formData, surveyPerson: e.target.value })
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '植物种数'),
                            React.createElement('input', {
                                type: 'number',
                                value: formData.totalPlantSpecies,
                                onChange: (e) => setFormData({ ...formData, totalPlantSpecies: e.target.value }),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '动物种数'),
                            React.createElement('input', {
                                type: 'number',
                                value: formData.totalAnimalSpecies,
                                onChange: (e) => setFormData({ ...formData, totalAnimalSpecies: e.target.value }),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '香农多样性指数'),
                            React.createElement('input', {
                                type: 'number',
                                step: '0.01',
                                value: formData.shannonIndex,
                                onChange: (e) => setFormData({ ...formData, shannonIndex: e.target.value })
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', null, '生态系统健康状况'),
                            React.createElement('select', {
                                value: formData.ecosystemHealthLevel,
                                onChange: (e) => setFormData({ ...formData, ecosystemHealthLevel: e.target.value })
                            },
                                React.createElement('option', { value: '健康' }, '健康'),
                                React.createElement('option', { value: '亚健康' }, '亚健康'),
                                React.createElement('option', { value: '不健康' }, '不健康'),
                                React.createElement('option', { value: '严重退化' }, '严重退化')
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