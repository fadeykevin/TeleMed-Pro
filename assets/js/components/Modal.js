// Modal mejorado con más opciones
function showModal(title, content, buttons = []) {
    const modal = document.createElement('div');
    modal.style.cssText = \
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
        padding: 20px;
    \;
    
    const defaultButtons = buttons.length ? buttons : [
        { text: 'Cerrar', onClick: () => modal.remove(), style: 'primary' }
    ];
    
    const buttonsHtml = defaultButtons.map(btn => \
        <button 
            onclick="(\)()"
            class="btn-\"
            style="margin-top: 10px;">
            \
        </button>
    \).join('');
    
    modal.innerHTML = \
        <div style="
            background: white; 
            border-radius: 24px; 
            padding: 30px; 
            max-width: 400px; 
            width: 90%; 
            animation: slideUp 0.3s ease;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <h2 style="
                margin-bottom: 16px; 
                color: #1e293b;
                font-size: 24px;
                font-weight: 800;">\</h2>
            <div style="
                color: #64748b; 
                margin-bottom: 24px;
                line-height: 1.6;
                font-size: 15px;">\</div>
            <div style="display: flex; flex-direction: column; gap: 10px;">
                \
            </div>
        </div>
    \;
    
    document.body.appendChild(modal);
    modal.onclick = (e) => { 
        if (e.target === modal) modal.remove(); 
    };
    
    return modal;
}

// Confirmación
function showConfirm(title, message, onConfirm) {
    return showModal(title, message, [
        { 
            text: 'Cancelar', 
            onClick: function() { 
                document.querySelector('.notification')?.remove();
                this.closest('[style*="fixed"]').remove(); 
            }, 
            style: 'secondary' 
        },
        { 
            text: 'Confirmar', 
            onClick: function() { 
                onConfirm(); 
                this.closest('[style*="fixed"]').remove(); 
            }, 
            style: 'primary' 
        }
    ]);
}
