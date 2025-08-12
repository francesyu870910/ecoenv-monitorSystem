import React from 'react';
import api from '../services/api.js';

const UserManagement = ({ isActive }) => {
    const [users, setUsers] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [showModal, setShowModal] = React.useState(false);
    const [editingUser, setEditingUser] = React.useState(null);
    const [formData, setFormData] = React.useState({
        username: '',
        realName: '',
        email: '',
        department: '',
        role: 'monitor',
        phone: ''
    });

    React.useEffect(() => {
        if (isActive) {
            loadUsers();
        }
    }, [isActive]);

    const loadUsers = async () => {
        setLoading(true);
        try {
            const data = await api.users.getAll();
            setUsers(data);
        } catch (error) {
            await customAlert('加载用户数据失败: ' + error.message, '错误');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingUser) {
                await api.users.update(editingUser.id, formData);
                await customAlert('用户更新成功', '成功');
            } else {
                await api.users.create(formData);
                await customAlert('用户创建成功', '成功');
            }
            setShowModal(false);
            loadUsers();
            resetForm();
        } catch (error) {
            await customAlert('操作失败: ' + error.message, '错误');
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            username: user.username,
            realName: user.realName,
            email: user.email,
            department: user.department,
            role: user.role,
            phone: user.phone
        });
        setShowModal(true);
    };

    const handleDelete = async (user) => {
        if (await customConfirm(`确定要删除用户 "${user.realName}" 吗？`, '确认删除')) {
            try {
                await api.users.delete(user.id);
                await customAlert('用户删除成功', '成功');
                loadUsers();
            } catch (error) {
                await customAlert('删除失败: ' + error.message, '错误');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            username: '',
            realName: '',
            email: '',
            department: '',
            role: 'monitor',
            phone: ''
        });
        setEditingUser(null);
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (!isActive) return null;

    return React.createElement('div', { className: 'page-content active' },
        React.createElement('h2', { className: 'page-title' }, '用户管理'),
        
        React.createElement('div', { className: 'button-container' },
            React.createElement('button', {
                className: 'btn btn-primary',
                onClick: () => {
                    resetForm();
                    setShowModal(true);
                }
            }, '添加用户')
        ),

        loading ? 
            React.createElement('div', null, '加载中...') :
            React.createElement('table', { className: 'data-table' },
                React.createElement('thead', null,
                    React.createElement('tr', null,
                        React.createElement('th', null, '用户名'),
                        React.createElement('th', null, '真实姓名'),
                        React.createElement('th', null, '邮箱'),
                        React.createElement('th', null, '部门'),
                        React.createElement('th', null, '角色'),
                        React.createElement('th', null, '电话'),
                        React.createElement('th', null, '状态'),
                        React.createElement('th', null, '创建时间'),
                        React.createElement('th', null, '操作')
                    )
                ),
                React.createElement('tbody', null,
                    users.map(user =>
                        React.createElement('tr', { key: user.id },
                            React.createElement('td', null, user.username),
                            React.createElement('td', null, user.realName),
                            React.createElement('td', null, user.email),
                            React.createElement('td', null, user.department),
                            React.createElement('td', null, user.role),
                            React.createElement('td', null, user.phone),
                            React.createElement('td', null, 
                                React.createElement('span', {
                                    style: {
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        backgroundColor: user.status === 'active' ? '#27ae60' : '#e74c3c',
                                        color: 'white',
                                        fontSize: '12px'
                                    }
                                }, user.status === 'active' ? '活跃' : '禁用')
                            ),
                            React.createElement('td', null, new Date(user.createdAt).toLocaleDateString()),
                            React.createElement('td', null,
                                React.createElement('div', { className: 'action-buttons' },
                                    React.createElement('button', {
                                        className: 'btn btn-warning',
                                        onClick: () => handleEdit(user)
                                    }, '编辑'),
                                    React.createElement('button', {
                                        className: 'btn btn-danger',
                                        onClick: () => handleDelete(user)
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
            React.createElement('div', { className: 'modal-content' },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h3', { className: 'modal-title' }, 
                        editingUser ? '编辑用户' : '添加用户'
                    ),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: () => setShowModal(false)
                    }, '×')
                ),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '用户名'),
                        React.createElement('input', {
                            type: 'text',
                            name: 'username',
                            className: 'form-control',
                            value: formData.username,
                            onChange: handleInputChange,
                            required: true
                        })
                    ),
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '真实姓名'),
                        React.createElement('input', {
                            type: 'text',
                            name: 'realName',
                            className: 'form-control',
                            value: formData.realName,
                            onChange: handleInputChange,
                            required: true
                        })
                    ),
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '邮箱'),
                        React.createElement('input', {
                            type: 'email',
                            name: 'email',
                            className: 'form-control',
                            value: formData.email,
                            onChange: handleInputChange,
                            required: true
                        })
                    ),
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '部门'),
                        React.createElement('input', {
                            type: 'text',
                            name: 'department',
                            className: 'form-control',
                            value: formData.department,
                            onChange: handleInputChange,
                            required: true
                        })
                    ),
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '角色'),
                        React.createElement('select', {
                            name: 'role',
                            className: 'form-control',
                            value: formData.role,
                            onChange: handleInputChange,
                            required: true
                        },
                            React.createElement('option', { value: 'admin' }, '管理员'),
                            React.createElement('option', { value: 'monitor' }, '监测员'),
                            React.createElement('option', { value: 'analyst' }, '分析员')
                        )
                    ),
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', null, '电话'),
                        React.createElement('input', {
                            type: 'tel',
                            name: 'phone',
                            className: 'form-control',
                            value: formData.phone,
                            onChange: handleInputChange
                        })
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
                        }, editingUser ? '更新' : '创建')
                    )
                )
            )
        )
    );
};

export default UserManagement;