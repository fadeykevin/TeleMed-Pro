function createTabNavigator(activePage) {
    const tabs = [
        { id: 'home', icon: '🏠', label: 'Inicio' },
        { id: 'appointments', icon: '📅', label: 'Citas' },
        { id: 'chat', icon: '💬', label: 'Chat' },
        { id: 'prescriptions', icon: '💊', label: 'Recetas' },
        { id: 'profile', icon: '👤', label: 'Perfil' }
    ];
    
    return `
        <div class="tab-navigator">
            ${tabs.map(tab => `
                <button class="tab-item ${activePage === tab.id ? 'active' : ''}" 
                        onclick="navigateTo('${tab.id}')">
                    <div class="tab-icon">${tab.icon}</div>
                    <div class="tab-label">${tab.label}</div>
                </button>
            `).join('')}
        </div>
        
        <!-- BOTONES DE NAVEGACIÓN ANDROID -->
        <div class="android-nav-buttons">
            <button class="android-nav-btn nav-back" onclick="goBack()" title="Atrás"></button>
            <button class="android-nav-btn nav-home" onclick="navigateTo('home')" title="Inicio"></button>
            <button class="android-nav-btn nav-recent" onclick="showRecentApps()" title="Aplicaciones recientes"></button>
        </div>
    `;
}

// Función para botón atrás
function goBack() {
    const currentPage = getCurrentPage();
    
    // Lógica de navegación hacia atrás
    if (currentPage === 'home') {
        showToast('Ya estás en el inicio', 'info');
    } else {
        navigateTo('home');
    }
}

// Función para mostrar apps recientes
function showRecentApps() {
    showModal('Aplicaciones Recientes', `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 60px; margin-bottom: 20px;">📱</div>
            <h3 style="margin-bottom: 15px;">Apps Recientes</h3>
            <div style="display: grid; gap: 12px; margin-top: 20px;">
                <div style="padding: 16px; background: #f8fafc; border-radius: 12px; display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 32px;">🏥</div>
                    <div style="text-align: left;">
                        <div style="font-weight: 700; color: #1e293b;">TeleMed Pro</div>
                        <div style="font-size: 12px; color: #64748b;">Aplicación actual</div>
                    </div>
                </div>
                <div style="padding: 16px; background: #f8fafc; border-radius: 12px; display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 32px;">📧</div>
                    <div style="text-align: left;">
                        <div style="font-weight: 700; color: #1e293b;">Email</div>
                        <div style="font-size: 12px; color: #64748b;">Hace 5 minutos</div>
                    </div>
                </div>
                <div style="padding: 16px; background: #f8fafc; border-radius: 12px; display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 32px;">💬</div>
                    <div style="text-align: left;">
                        <div style="font-weight: 700; color: #1e293b;">Mensajes</div>
                        <div style="font-size: 12px; color: #64748b;">Hace 15 minutos</div>
                    </div>
                </div>
            </div>
        </div>
    `);
}

// Función auxiliar para obtener página actual
function getCurrentPage() {
    const activeTab = document.querySelector('.tab-item.active');
    return activeTab ? activeTab.getAttribute('onclick').match(/'([^']+)'/)[1] : 'home';
}
