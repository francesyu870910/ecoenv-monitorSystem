// 对话框工具函数

window.customAlert = async (message, title = '提示') => {
    return new Promise((resolve) => {
        alert(`${title}: ${message}`);
        resolve();
    });
};

window.customConfirm = async (message, title = '确认') => {
    return new Promise((resolve) => {
        const result = window.confirm(`${title}: ${message}`);
        resolve(result);
    });
};

window.customPrompt = async (message, defaultValue = '', title = '输入') => {
    return new Promise((resolve) => {
        const result = window.prompt(`${title}: ${message}`, defaultValue);
        resolve(result);
    });
};