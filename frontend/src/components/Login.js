import React, { useState } from 'react';
import api from '../services/api';
import '../styles/app.css';

const Login = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin123');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!username || !password) {
            setError('用户名和密码不能为空');
            return;
        }

        try {
            const user = await api.login({ username, password });
            if (user) {
                onLoginSuccess(user);
            } else {
                setError('用户名或密码无效');
            }
        } catch (err) {
            if (err.message === 'Unauthorized') {
                setError('用户名或密码无效');
            } else {
                setError('登录时发生错误，请稍后再试。');
            }
            console.error(err);
        }
    };

    const handleForgotPassword = () => {
        alert('密码找回功能正在开发中。在当前版本中，请联系管理员重置密码。');
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>🍃 生态环境监测系统</h1>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="username">用户名</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="请输入用户名"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">密码</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="请输入密码"
                        />
                    </div>
                    {error && <p className="login-error">{error}</p>}
                    <button type="submit" className="btn btn-primary btn-block">登录</button>
                    <div className="login-footer">
                        <a href="#" onClick={handleForgotPassword}>忘记密码?</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;