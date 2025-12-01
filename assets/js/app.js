// =============================================================================
// TELEMED PRO - APLICACIÓN PRINCIPAL COMPLETA
// =============================================================================

const appState = {
    currentPage: 'login',
    isAuthenticated: false,
    user: null
};

function navigateTo(page) {
    appState.currentPage = page;
    render();
}

function render() {
    const appContent = document.getElementById('app-content');
    
    let content = '';
    
    switch (appState.currentPage) {
        case 'login':
            content = renderLoginScreen();
            break;
        case 'home':
            content = renderHomeScreen();
            break;
        case 'appointments':
            content = renderAppointmentsScreen();
            break;
        case 'chat':
            content = renderChatScreen();
            break;
        case 'prescriptions':
            content = renderPrescriptionsScreen();
            break;
        case 'profile':
            content = renderProfileScreen();
            break;
        default:
            content = renderLoginScreen();
    }
    
    appContent.innerHTML = content;
}

function initApp() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            render();
        }, 500);
    }, 2000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

document.body.style.overflow = 'hidden';

console.log('%c🏥 TeleMed Pro Iniciado', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cVersión: 2.0.0 - Edición Completa', 'color: #64748b; font-size: 14px;');
console.log('%c📝 Credenciales Demo:', 'color: #10b981; font-size: 14px; font-weight: bold;');
console.log('%c   Email: demo@telemed.com', 'color: #64748b; font-size: 12px;');
console.log('%c   Password: demo123', 'color: #64748b; font-size: 12px;');
