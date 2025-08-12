import React, { useState, useEffect } from 'react';
import api from '../services/api.js'; 

const Biodiversity = ({ isActive }) => {
    const [biodiversityData, setBiodiversityData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingData, setEditingData] = useState(null);

    const initialFormData = {
        surveyName: '',
        location: { latitude: '', longitude: '', address: '' },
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
    };

    const [formData, setFormData] = useState(initialFormData);

    useEffect(() => {
        if (isActive) {
            loadBiodiversityData();
        }
    }, [isActive]);

    const loadBiodiversityData = async () => {
        setLoading(true);
        try {
            const data = await api.biodiversity.getAll();
            setBiodiversityData(data);
        } catch (error) {
            console.error('Error loading biodiversity data:', error);
        }
        setLoading(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, location: { ...prev.location, [name]: value } }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const submitData = {
            ...formData,
            surveyDate: new Date().toISOString(),
            surveyArea: parseFloat(formData.surveyArea) || 0,
            totalPlantSpecies: parseInt(formData.totalPlantSpecies) || 0,
            totalAnimalSpecies: parseInt(formData.totalAnimalSpecies) || 0,
            mammalsSpecies: parseInt(formData.mammalsSpecies) || 0,
            birdsSpecies: parseInt(formData.birdsSpecies) || 0,
            shannonIndex: parseFloat(formData.shannonIndex) || 0,
            simpsonIndex: parseFloat(formData.simpsonIndex) || 0,
            vegetationCoverage: parseFloat(formData.vegetationCoverage) || 0,
            location: {
                latitude: parseFloat(formData.location.latitude) || 0,
                longitude: parseFloat(formData.location.longitude) || 0,
                address: formData.location.address
            },
        };

        try {
            if (editingData) {
                await api.biodiversity.update(editingData.id, submitData);
            } else {
                await api.biodiversity.create(submitData);
            }
            loadBiodiversityData();
            setShowModal(false);
        } catch (error) {
            console.error('Error saving biodiversity data:', error);
            // Here you might want to show an error to the user in the modal
        }
    };

    const handleAddNew = () => {
        setEditingData(null);
        setFormData(initialFormData);
        setShowModal(true);
    };

    const handleEdit = (data) => {
        setEditingData(data);
        setFormData({
            ...data,
            location: { ...data.location }
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        // Assuming customConfirm is a global or imported function that returns a promise
        if (window.confirm('确定要删除这条生物多样性调查数据吗？')) {
            try {
                await api.biodiversity.delete(id);
                loadBiodiversityData();
            } catch (error) {
                console.error('Error deleting biodiversity data:', error);
            }
        }
    };

    const getHealthColor = (level) => {
        const colors = { '健康': '#27ae60', '亚健康': '#f39c12', '不健康': '#e74c3c', '严重退化': '#c0392b', '一般': '#3498db', '脆弱': '#9b59b6' };
        return colors[level] || '#bdc3c7';
    };

    if (!isActive) return null;

    return (
        <div className="page-content active">
            <h2 className="page-title">🦋 生物多样性监测</h2>
            
            <div className="button-container">
                <button className="btn btn-primary" onClick={handleAddNew}>添加调查数据</button>
            </div>

            {loading ? (
                <div>正在加载...</div>
            ) : (
                <div className="data-table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>调查名称</th>
                                <th>生态系统类型</th>
                                <th>调查面积 (km²)</th>
                                <th>植物/动物种数</th>
                                <th>多样性指数</th>
                                <th>健康状况</th>
                                <th>调查日期</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {biodiversityData.map(data => (
                                <tr key={data.id}>
                                    <td>{data.surveyName}</td>
                                    <td>{data.ecosystemType}</td>
                                    <td>{data.surveyArea}</td>
                                    <td>{data.totalPlantSpecies} / {data.totalAnimalSpecies}</td>
                                    <td>{data.shannonIndex ? data.shannonIndex.toFixed(2) : '-'}</td>
                                    <td>
                                        <span style={{ 
                                            backgroundColor: getHealthColor(data.ecosystemHealthLevel), 
                                            color: 'white', 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            fontSize: '12px' 
                                        }}>
                                            {data.ecosystemHealthLevel}
                                        </span>
                                    </td>
                                    <td>{new Date(data.surveyDate).toLocaleDateString()}</td>
                                    <td className="action-cell">
                                        <button className="btn btn-success" onClick={() => handleEdit(data)}>编辑</button>
                                        <button className="btn btn-danger" onClick={() => handleDelete(data.id)}>删除</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className="modal active"> {/* Changed from modal-overlay to modal active */}
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">{editingData ? '编辑生物多样性调查' : '添加生物多样性调查'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>调查名称</label>
                                    <input type="text" name="surveyName" value={formData.surveyName} onChange={handleInputChange} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>生态系统类型</label>
                                    <select name="ecosystemType" value={formData.ecosystemType} onChange={handleInputChange} className="form-control">
                                        <option value="森林生态系统">森林生态系统</option>
                                        <option value="草原生态系统">草原生态系统</option>
                                        <option value="湿地生态系统">湿地生态系统</option>
                                        <option value="海洋生态系统">海洋生态系统</option>
                                        <option value="淡水生态系统">淡水生态系统</option>
                                        <option value="城市生态系统">城市生态系统</option>
                                        <option value="农田生态系统">农田生态系统</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>调查面积 (km²)</label>
                                    <input type="number" name="surveyArea" step="0.01" value={formData.surveyArea} onChange={handleInputChange} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>调查人员</label>
                                    <input type="text" name="surveyPerson" value={formData.surveyPerson} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>地址</label>
                                    <input type="text" name="address" value={formData.location.address} onChange={handleLocationChange} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>植物种数</label>
                                    <input type="number" name="totalPlantSpecies" value={formData.totalPlantSpecies} onChange={handleInputChange} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>动物种数</label>
                                    <input type="number" name="totalAnimalSpecies" value={formData.totalAnimalSpecies} onChange={handleInputChange} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>香农多样性指数</label>
                                    <input type="number" name="shannonIndex" step="0.01" value={formData.shannonIndex} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>生态系统健康状况</label>
                                    <select name="ecosystemHealthLevel" value={formData.ecosystemHealthLevel} onChange={handleInputChange} className="form-control">
                                        <option value="非常健康">非常健康</option>
                                        <option value="健康">健康</option>
                                        <option value="亚健康">亚健康</option>
                                        <option value="一般">一般</option>
                                        <option value="脆弱">脆弱</option>
                                        <option value="不健康">不健康</option>
                                        <option value="严重退化">严重退化</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn" onClick={() => setShowModal(false)}>取消</button>
                                <button type="submit" className="btn btn-primary">{editingData ? '更新' : '添加'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Biodiversity;
