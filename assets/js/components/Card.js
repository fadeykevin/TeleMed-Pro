// Card component mejorado
function createCard(options) {
    const {
        title = '',
        icon = '',
        content = '',
        footer = '',
        onClick = '',
        badge = '',
        color = ''
    } = options;
    
    const colorStyles = color ? `border-left: 4px solid ${color};` : '';
    
    return `
        <div class="card" onclick="${onClick}" style="${colorStyles}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <div style="flex: 1;">
                    <h3 style="color: #1e293b; font-size: 18px; font-weight: 700; margin-bottom: 4px;">
                        ${title}
                    </h3>
                    ${badge ? `<div style="margin-top: 8px;">${badge}</div>` : ''}
                </div>
                ${icon ? `<span style="font-size: 28px; flex-shrink: 0;">${icon}</span>` : ''}
            </div>
            <div style="color: #64748b; line-height: 1.6; font-size: 15px;">
                ${content}
            </div>
            ${footer ? `
                <div style="
                    margin-top: 16px;
                    padding-top: 16px;
                    border-top: 2px solid #f1f5f9;">
                    ${footer}
                </div>
            ` : ''}
        </div>
    `;
}

// Card de accion rapida
function createActionCard(icon, title, action) {
    return `
        <div class="card" onclick="${action}" style="
            padding: 20px;
            text-align: center;
            cursor: pointer;
            min-height: 120px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;">
            <div style="font-size: 48px; margin-bottom: 12px;">${icon}</div>
            <div style="font-weight: 700; color: #1e293b; font-size: 16px;">${title}</div>
        </div>
    `;
}
