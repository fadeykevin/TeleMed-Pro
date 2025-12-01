function createBadge(text, type = 'success', icon = '') {
    const colors = {
        success: 'background: linear-gradient(135deg, #dcfce7, #bbf7d0); color: #166534;',
        warning: 'background: linear-gradient(135deg, #fef3c7, #fde68a); color: #92400e;',
        error: 'background: linear-gradient(135deg, #fee2e2, #fecaca); color: #991b1b;',
        info: 'background: linear-gradient(135deg, #dbeafe, #bfdbfe); color: #1e40af;'
    };
    
    return `<span class="badge" style="${colors[type]}">
        ${icon ? `<span>${icon}</span>` : ''}${text}
    </span>`;
}
