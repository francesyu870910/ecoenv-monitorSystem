// 自定义对话框工具函数，替代原生的 alert 和 confirm

let dialogContainer = null;

// 创建对话框容器
const createDialogContainer = () => {
    if (!dialogContainer) {
        dialogContainer = document.createElement('div');
        dialogContainer.id = 'custom-dialog-container';
        document.body.appendChild(dialogContainer);
    }
    return dialogContainer;
};

// 自定义 alert 函数
const customAlert = (message, title = '提示') => {
    return new Promise((resolve) => {
        const container = createDialogContainer();
        
        const dialogHTML = `
            <div class="custom-dialog-overlay">
                <div class="custom-dialog">
                    <div class="custom-dialog-header">
                        <h3>${title}</h3>
                    </div>
                    <div class="custom-dialog-body">
                        <p>${message}</p>
                    </div>
                    <div class="custom-dialog-footer">
                        <button class="btn btn-primary dialog-ok-btn">确定</button>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = dialogHTML;
        
        // 添加事件监听
        const okBtn = container.querySelector('.dialog-ok-btn');
        const overlay = container.querySelector('.custom-dialog-overlay');
        
        const cleanup = () => {
            container.innerHTML = '';
            resolve();
        };
        
        okBtn.addEventListener('click', cleanup);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cleanup();
            }
        });
        
        // ESC键关闭
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                document.removeEventListener('keydown', escHandler);
                cleanup();
            }
        };
        document.addEventListener('keydown', escHandler);
    });
};

// 自定义 confirm 函数
const customConfirm = (message, title = '确认') => {
    return new Promise((resolve) => {
        const container = createDialogContainer();
        
        const dialogHTML = `
            <div class="custom-dialog-overlay">
                <div class="custom-dialog">
                    <div class="custom-dialog-header">
                        <h3>${title}</h3>
                    </div>
                    <div class="custom-dialog-body">
                        <p>${message}</p>
                    </div>
                    <div class="custom-dialog-footer">
                        <button class="btn dialog-cancel-btn">取消</button>
                        <button class="btn btn-primary dialog-confirm-btn">确定</button>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = dialogHTML;
        
        // 添加事件监听
        const confirmBtn = container.querySelector('.dialog-confirm-btn');
        const cancelBtn = container.querySelector('.dialog-cancel-btn');
        const overlay = container.querySelector('.custom-dialog-overlay');
        
        const cleanup = (result) => {
            container.innerHTML = '';
            resolve(result);
        };
        
        confirmBtn.addEventListener('click', () => cleanup(true));
        cancelBtn.addEventListener('click', () => cleanup(false));
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cleanup(false);
            }
        });
        
        // ESC键取消
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                document.removeEventListener('keydown', escHandler);
                cleanup(false);
            }
        };
        document.addEventListener('keydown', escHandler);
    });
};

// 导出函数到全局作用域
window.customAlert = customAlert;
window.customConfirm = customConfirm;

// 添加调试信息
console.log('Custom dialog functions loaded successfully!');
console.log('customAlert:', typeof window.customAlert);
console.log('customConfirm:', typeof window.customConfirm);