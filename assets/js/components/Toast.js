// ============================================================================
// SISTEMA DE NOTIFICACIONES (TOAST)
// ============================================================================

function showToast(message, type = 'info') {
    // Remover toast anterior si existe
    const existingToast = document.getElementById('toast-notification');
    if (existingToast) existingToast.remove();
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    const toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: white;
        padding: 16px 24px;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 280px;
        max-width: 90%;
        animation: slideDown 0.3s ease;
        border-left: 4px solid ${colors[type]};
    `;
    
    toast.innerHTML = `
        <div style="font-size: 24px;">${icons[type]}</div>
        <div style="flex: 1; font-weight: 600; color: #1e293b; font-size: 14px;">
            ${message}
        </div>
        <button onclick="this.closest('#toast-notification').remove()" 
                style="background: none; border: none; font-size: 20px; cursor: pointer; color: #94a3b8; padding: 0; line-height: 1;">
            ✕
        </button>
        
        <style>
            @keyframes slideDown {
                from { opacity: 0; transform: translate(-50%, -20px); }
                to { opacity: 1; transform: translate(-50%, 0); }
            }
        </style>
    `;
    
    document.body.appendChild(toast);
    
    // Auto-remover después de 4 segundos
    setTimeout(() => {
        if (toast && toast.parentElement) {
            toast.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

// ============================================================================
// SISTEMA DE MODALES
// ============================================================================

function showModal(title, content) {
    // Remover modal anterior si existe
    const existingModal = document.getElementById('custom-modal');
    if (existingModal) existingModal.remove();
    
    const modal = document.createElement('div');
    modal.id = 'custom-modal';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(8px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 24px;
            max-width: 500px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);">
            
            <div style="
                padding: 24px;
                border-bottom: 2px solid #f1f5f9;
                display: flex;
                justify-content: space-between;
                align-items: center;">
                <h2 style="
                    margin: 0;
                    font-size: 22px;
                    font-weight: 800;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;">
                    ${title}
                </h2>
                <button onclick="document.getElementById('custom-modal').remove()" 
                        style="
                            background: none;
                            border: none;
                            font-size: 28px;
                            cursor: pointer;
                            color: #94a3b8;
                            padding: 0;
                            line-height: 1;
                            transition: color 0.3s ease;">
                    ✕
                </button>
            </div>
            
            <div style="padding: 24px;">
                ${content}
            </div>
            
            <div style="padding: 20px 24px; border-top: 2px solid #f1f5f9;">
                <button onclick="document.getElementById('custom-modal').remove()" 
                        class="btn-primary">
                    Cerrar
                </button>
            </div>
        </div>
        
        <style>
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }
        </style>
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ============================================================================
// CONFIRMACIÓN
// ============================================================================

function showConfirm(title, message, onConfirm) {
    const modal = document.createElement('div');
    modal.id = 'confirm-modal';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(8px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 24px;
            max-width: 400px;
            width: 100%;
            padding: 30px;
            text-align: center;
            animation: slideUp 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);">
            
            <div style="font-size: 60px; margin-bottom: 20px;">❓</div>
            
            <h2 style="
                margin: 0 0 15px 0;
                font-size: 22px;
                font-weight: 800;
                color: #1e293b;">
                ${title}
            </h2>
            
            <p style="
                color: #64748b;
                line-height: 1.6;
                margin-bottom: 30px;">
                ${message}
            </p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <button onclick="document.getElementById('confirm-modal').remove()" 
                        class="btn-secondary">
                    Cancelar
                </button>
                <button onclick="confirmAction()" 
                        class="btn-primary">
                    Confirmar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    window.confirmAction = () => {
        modal.remove();
        if (onConfirm) onConfirm();
    };
}
