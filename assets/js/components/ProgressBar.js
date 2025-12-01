function createProgressBar(progress, color = '') {
    const gradientColor = color || 'linear-gradient(90deg, #667eea, #764ba2)';
    return `
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%; background: ${gradientColor};"></div>
        </div>
    `;
}
