const Header = () => {
    return React.createElement('header', { className: 'header' },
        React.createElement('h1', null, '生态环境监测系统'),
        React.createElement('div', { className: 'header-user' },
            React.createElement('span', null, '欢迎，管理员'),
            React.createElement('button', { 
                className: 'btn btn-warning',
                onClick: async () => {
                    if (await customConfirm('确定要退出登录吗？', '确认退出')) {
                        await customAlert('已退出登录', '提示');
                    }
                }
            }, '退出登录')
        )
    );
};