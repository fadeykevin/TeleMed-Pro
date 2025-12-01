function renderProfileScreen() {
    const patient = mockData.patient;
    const location = patient.location;
    const emergencyContacts = patient.emergencyContacts;
    
    return `
        <div class="screen-content">
            <div class="screen-header">
                <h1>Mi Perfil 👤</h1>
                <p class="subtitle">Información personal y contactos de emergencia</p>
            </div>

            <div style="text-align: center; margin-bottom: 30px;">
                <div style="
                    width: 100px; 
                    height: 100px; 
                    background: linear-gradient(135deg, #667eea, #764ba2); 
                    border-radius: 50%; 
                    margin: 0 auto 15px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    font-size: 48px; 
                    color: white; 
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
                    position: relative;">
                    👤
                    <div style="
                        position: absolute;
                        bottom: -5px;
                        right: -5px;
                        width: 30px;
                        height: 30px;
                        background: #10b981;
                        border-radius: 50%;
                        border: 3px solid white;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 14px;">
                        ✓
                    </div>
                </div>
                <h2 style="font-size: 24px; font-weight: 700; color: #1e293b; margin-bottom: 5px;">${patient.name}</h2>
                <p style="color: #64748b; font-size: 14px;">ID: ${patient.id}</p>
            </div>

            ${createCard({
                title: 'Contactos de Emergencia',
                icon: '🚨',
                content: `
                    <div style="display: grid; gap: 15px;">
                        ${emergencyContacts.map(contact => `
                            <div style="
                                padding: 16px;
                                background: linear-gradient(135deg, ${contact.isPrimary ? '#fef3c7' : '#f8fafc'}, ${contact.isPrimary ? '#fde68a' : '#f1f5f9'});
                                border-radius: 16px;
                                border: 2px solid ${contact.isPrimary ? '#f59e0b' : '#e2e8f0'};
                                position: relative;">
                                ${contact.isPrimary ? '<div style="position: absolute; top: 12px; right: 12px; background: #f59e0b; color: white; padding: 4px 10px; border-radius: 8px; font-size: 10px; font-weight: 700;">PRIMARIO</div>' : ''}
                                
                                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                                    <div style="width: 50px; height: 50px; background: ${contact.isPrimary ? '#f59e0b' : '#667eea'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; color: white;">
                                        ${contact.relationship === 'Cuidadora' ? '👩‍⚕️' : '👧'}
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-weight: 700; font-size: 16px; color: #1e293b; margin-bottom: 2px;">
                                            ${contact.name}
                                        </div>
                                        <div style="font-size: 12px; color: #64748b; font-weight: 600;">
                                            ${contact.relationship}
                                        </div>
                                    </div>
                                </div>
                                
                                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding: 10px; background: white; border-radius: 10px;">
                                    <span style="font-size: 20px;">📞</span>
                                    <div style="font-weight: 700; color: #667eea; font-size: 16px;">
                                        ${contact.phone}
                                    </div>
                                </div>
                                
                                ${contact.available24h ? '<div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #10b981; font-weight: 700;"><span>✓</span> Disponible 24/7</div>' : ''}
                                
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px;">
                                    <button onclick="simulateCall('${contact.phone}', '${contact.name}', '${contact.relationship}')" 
                                            style="padding: 10px; background: linear-gradient(135deg, #10b981, #059669); color: white; border: none; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 13px;">
                                        📞 Llamar
                                    </button>
                                    <button onclick="simulateMessage('${contact.phone}', '${contact.name}', '${contact.relationship}')" 
                                            style="padding: 10px; background: white; color: #667eea; border: 2px solid #667eea; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 13px;">
                                        💬 Mensaje
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <button onclick="showAddContactModal()" 
                            style="width: 100%; padding: 14px; background: white; color: #667eea; border: 2px dashed #667eea; border-radius: 16px; font-weight: 700; cursor: pointer; margin-top: 15px;">
                        ➕ Agregar Contacto de Emergencia
                    </button>
                `
            })}

            ${createCard({
                title: 'Información Personal',
                icon: '📋',
                content: `
                    <div style="display: grid; gap: 14px;">
                        <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #f8fafc; border-radius: 12px;">
                            <span style="font-size: 20px;">📧</span>
                            <div style="flex: 1;">
                                <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Email</div>
                                <div style="font-weight: 600; color: #1e293b;">${patient.email}</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #f8fafc; border-radius: 12px;">
                            <span style="font-size: 20px;">📱</span>
                            <div style="flex: 1;">
                                <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Teléfono</div>
                                <div style="font-weight: 600; color: #1e293b;">${patient.phone}</div>
                            </div>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                            <div style="padding: 12px; background: #f8fafc; border-radius: 12px; text-align: center;">
                                <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Edad</div>
                                <div style="font-size: 20px; font-weight: 800; color: #667eea;">${patient.age}</div>
                            </div>
                            <div style="padding: 12px; background: #f8fafc; border-radius: 12px; text-align: center;">
                                <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Tipo Sangre</div>
                                <div style="font-size: 20px; font-weight: 800; color: #ef4444;">${patient.bloodType}</div>
                            </div>
                        </div>
                    </div>
                `
            })}

            ${createTabNavigator('profile')}
        </div>
    `;
}

// ============================================================================
// 📝 MODAL PARA AGREGAR CONTACTO (FUNCIONAL)
// ============================================================================

function showAddContactModal() {
    const modal = document.createElement('div');
    modal.id = 'add-contact-modal';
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
                    ➕ Agregar Contacto
                </h2>
                <button onclick="closeAddContactModal()" 
                        style="
                            background: none;
                            border: none;
                            font-size: 28px;
                            cursor: pointer;
                            color: #94a3b8;
                            padding: 0;
                            line-height: 1;">
                    ✕
                </button>
            </div>
            
            <form id="add-contact-form" style="padding: 24px;">
                <div class="form-group">
                    <label>Nombre Completo *</label>
                    <input type="text" id="contact-name" placeholder="Ej: Juan Pérez" required>
                </div>

                <div class="form-group">
                    <label>Relación *</label>
                    <select id="contact-relationship" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;">
                        <option value="">Seleccionar...</option>
                        <option value="Familiar">Familiar</option>
                        <option value="Cuidadora">Cuidadora</option>
                        <option value="Hijo/a">Hijo/a</option>
                        <option value="Hermano/a">Hermano/a</option>
                        <option value="Amigo/a">Amigo/a</option>
                        <option value="Vecino/a">Vecino/a</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Teléfono *</label>
                    <input type="tel" id="contact-phone" placeholder="+56 9 1234 5678" required>
                </div>

                <div class="form-group" style="display: flex; align-items: center; gap: 12px;">
                    <input type="checkbox" id="contact-24h" style="width: 24px; height: 24px; cursor: pointer;">
                    <label for="contact-24h" style="margin: 0; cursor: pointer;">Disponible 24/7</label>
                </div>

                <div class="form-group" style="display: flex; align-items: center; gap: 12px;">
                    <input type="checkbox" id="contact-primary" style="width: 24px; height: 24px; cursor: pointer;">
                    <label for="contact-primary" style="margin: 0; cursor: pointer;">Marcar como contacto primario</label>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px;">
                    <button type="button" onclick="closeAddContactModal()" class="btn-secondary">
                        Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        ✓ Guardar Contacto
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Manejar el submit del formulario
    document.getElementById('add-contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewContact();
    });
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeAddContactModal();
        }
    });
}

function closeAddContactModal() {
    const modal = document.getElementById('add-contact-modal');
    if (modal) modal.remove();
}

function addNewContact() {
    const name = document.getElementById('contact-name').value.trim();
    const relationship = document.getElementById('contact-relationship').value;
    const phone = document.getElementById('contact-phone').value.trim();
    const available24h = document.getElementById('contact-24h').checked;
    const isPrimary = document.getElementById('contact-primary').checked;
    
    if (!name || !relationship || !phone) {
        showToast('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    // Crear nuevo contacto
    const newContact = {
        id: 'EC' + Date.now(),
        name: name,
        relationship: relationship,
        phone: phone,
        available24h: available24h,
        isPrimary: isPrimary
    };
    
    // Agregar al array de contactos
    mockData.patient.emergencyContacts.push(newContact);
    
    // Cerrar modal
    closeAddContactModal();
    
    // Mostrar confirmación
    showToast(`✓ Contacto "${name}" agregado exitosamente`, 'success');
    
    // Recargar la pantalla
    setTimeout(() => {
        navigateTo('profile');
    }, 500);
}

// ============================================================================
// 📞 SIMULACIÓN DE LLAMADA Y MENSAJES (conservar funciones anteriores)
// ============================================================================

let callAudioContext = null;
let callOscillators = [];

function simulateCall(phone, name, relationship) {
    const callModal = document.createElement('div');
    callModal.id = 'call-modal';
    callModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: linear-gradient(135deg, #10b981, #059669);
        z-index: 10000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px;
    `;
    
    callModal.innerHTML = `
        <div style="text-align: center;">
            <div style="width: 120px; height: 120px; background: white; border-radius: 50%; margin: 0 auto 30px; display: flex; align-items: center; justify-content: center; font-size: 60px; animation: pulse 2s ease infinite;">
                ${relationship === 'Cuidadora' ? '👩‍⚕️' : '👧'}
            </div>
            
            <h2 style="color: white; font-size: 28px; font-weight: 800; margin-bottom: 10px; text-shadow: 0 4px 10px rgba(0,0,0,0.2);">
                ${name}
            </h2>
            
            <p style="color: rgba(255,255,255,0.9); font-size: 16px; margin-bottom: 8px;">
                ${relationship}
            </p>
            
            <p style="color: white; font-size: 20px; font-weight: 700; margin-bottom: 40px;">
                📞 ${phone}
            </p>
            
            <div id="call-timer" style="color: white; font-size: 48px; font-weight: 800; margin-bottom: 40px; font-family: monospace;">
                00:00
            </div>
            
            <div style="display: flex; gap: 20px; justify-content: center;">
                <button onclick="endCall()" style="width: 70px; height: 70px; background: #ef4444; border: none; border-radius: 50%; font-size: 32px; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,0.3);">
                    📞
                </button>
            </div>
        </div>
        
        <style>
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
        </style>
    `;
    
    document.body.appendChild(callModal);
    
    playCallRingTone();
    
    let seconds = 0;
    window.callTimer = setInterval(() => {
        seconds++;
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        const timer = document.getElementById('call-timer');
        if (timer) timer.textContent = `${m}:${s}`;
    }, 1000);
    
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
}

function playCallRingTone() {
    try {
        callAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        if (callAudioContext.state === 'suspended') callAudioContext.resume();
        
        const now = callAudioContext.currentTime;
        callOscillators = [];
        
        for (let i = 0; i < 3; i++) {
            const osc = callAudioContext.createOscillator();
            const gain = callAudioContext.createGain();
            
            osc.connect(gain);
            gain.connect(callAudioContext.destination);
            
            osc.frequency.value = 800;
            osc.type = 'sine';
            gain.gain.value = 0.3;
            
            osc.start(now + i * 1.5);
            osc.stop(now + i * 1.5 + 0.5);
            
            callOscillators.push(osc);
        }
    } catch (e) {
        console.error('Error al reproducir tono:', e);
    }
}

function stopCallSound() {
    try {
        callOscillators.forEach(osc => {
            try { osc.stop(); } catch (e) {}
        });
        
        if (callAudioContext) {
            callAudioContext.close();
            callAudioContext = null;
        }
        
        callOscillators = [];
    } catch (e) {
        console.error('Error al detener sonido:', e);
    }
}

function endCall() {
    stopCallSound();
    clearInterval(window.callTimer);
    
    const modal = document.getElementById('call-modal');
    if (modal) modal.remove();
    
    showToast('Llamada finalizada', 'success');
}

function simulateMessage(phone, name, relationship) {
    const msgModal = document.createElement('div');
    msgModal.id = 'message-modal';
    msgModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: #f8fafc;
        z-index: 10000;
        display: flex;
        flex-direction: column;
    `;
    
    msgModal.innerHTML = `
        <div style="background: linear-gradient(135deg, #667eea, #764ba2); padding: 20px; padding-top: 60px; color: white;">
            <button onclick="closeMessage()" style="position: absolute; top: 60px; left: 20px; background: none; border: none; color: white; font-size: 24px; cursor: pointer;">
                ←
            </button>
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 50px; height: 50px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px;">
                    ${relationship === 'Cuidadora' ? '👩‍⚕️' : '👧'}
                </div>
                <div>
                    <h3 style="margin: 0; font-size: 18px; font-weight: 700;">${name}</h3>
                    <p style="margin: 0; font-size: 13px; opacity: 0.9;">${phone}</p>
                </div>
            </div>
        </div>
        
        <div id="messages-container" style="flex: 1; padding: 20px; overflow-y: auto; background: #f8fafc;">
            <div style="background: white; padding: 14px; border-radius: 18px 18px 18px 4px; max-width: 80%; margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                Hola, ¿todo bien? 😊
            </div>
        </div>
        
        <div style="padding: 16px; background: white; border-top: 1px solid #e2e8f0; display: flex; gap: 12px; align-items: center;">
            <input type="text" id="message-input" placeholder="Escribe un mensaje..." style="flex: 1; padding: 12px 18px; border: 2px solid #e2e8f0; border-radius: 24px; font-size: 15px;" onkeypress="if(event.key==='Enter') sendMessage('${name}')">
            <button onclick="sendMessage('${name}')" style="width: 45px; height: 45px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; border-radius: 50%; font-size: 20px; cursor: pointer;">
                ➤
            </button>
        </div>
    `;
    
    document.body.appendChild(msgModal);
}

function sendMessage(name) {
    const input = document.getElementById('message-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    const container = document.getElementById('messages-container');
    
    const sentMessage = document.createElement('div');
    sentMessage.style.cssText = `
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 14px;
        border-radius: 18px 18px 4px 18px;
        max-width: 80%;
        margin-left: auto;
        margin-bottom: 12px;
        box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    `;
    sentMessage.textContent = message;
    container.appendChild(sentMessage);
    
    input.value = '';
    container.scrollTop = container.scrollHeight;
    
    setTimeout(() => {
        const receivedMsg = document.createElement('div');
        receivedMsg.style.cssText = `
            background: white;
            padding: 14px;
            border-radius: 18px 18px 18px 4px;
            max-width: 80%;
            margin-bottom: 12px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        `;
        receivedMsg.textContent = '¡Gracias por contactarme! Te respondo en breve 👍';
        container.appendChild(receivedMsg);
        container.scrollTop = container.scrollHeight;
        
        if (navigator.vibrate) navigator.vibrate(100);
    }, 2000);
}

function closeMessage() {
    const modal = document.getElementById('message-modal');
    if (modal) modal.remove();
}
