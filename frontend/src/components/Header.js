import React from 'react';

const Header = ({ user, onLogout }) => {
    const handleLogout = async () => {
        if (await customConfirm('确定要退出登录吗？', '确认退出')) {
            onLogout();
            await customAlert('已成功退出登录', '提示');
        }
    };

    return React.createElement('header', { className: 'header' },
        React.createElement('h1', null, '🍃 生态环境监测系统'),
        React.createElement('div', { className: 'header-user' },
            React.createElement('span', null, `欢迎, ${user.realName || user.username}`),
            React.createElement('button', { 
                className: 'btn btn-warning',
                onClick: handleLogout
            }, '退出登录')
        )
    );
};

export default Header;