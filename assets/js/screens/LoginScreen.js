function renderLoginScreen() {
    return `
        <div class="screen-content" style="display: flex; flex-direction: column; justify-content: center; min-height: 100%;">
            <div style="text-align: center; margin-bottom: 40px;">
                <div style="font-size: 80px; margin-bottom: 20px;">🏥</div>
                <h1 style="font-size: 32px; font-weight: 700; color: #1e293b; margin-bottom: 10px;">TeleMed Pro</h1>
                <p style="color: #64748b; font-size: 16px;">Tu salud, siempre conectada</p>
            </div>
            
            <form id="login-form" onsubmit="handleLogin(event)" style="background: white; padding: 30px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
                <div class="form-group">
                    <label>Correo Electrónico</label>
                    <input type="email" id="email" placeholder="tu@email.com" required value="demo@telemed.com">
                </div>
                
                <div class="form-group">
                    <label>Contraseña</label>
                    <input type="password" id="password" placeholder="••••••••" required value="demo123">
                </div>
                
                <button type="submit" class="btn-primary">Iniciar Sesión</button>
                
                <p style="text-align: center; margin-top: 20px; color: #64748b; font-size: 14px;">
                    Demo: demo@telemed.com / demo123
                </p>
            </form>
        </div>
    `;
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email === mockData.credentials.email && password === mockData.credentials.password) {
        // Login exitoso - sin showToast aún
        setTimeout(() => navigateTo('home'), 500);
    } else {
        alert('Credenciales incorrectas');
    }
}
