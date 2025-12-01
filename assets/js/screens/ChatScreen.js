function renderChatScreen() {
    return `
        <div class="screen-content" style="padding: 0; display: flex; flex-direction: column; height: 100%;">
            
            <!-- HEADER DEL CHAT -->
            <div class="chat-header">
                <button onclick="navigateTo('home')" class="back-button">
                    ←
                </button>
                <div class="chat-header-doctor">
                    <div class="doctor-avatar">
                        👨‍⚕️
                    </div>
                    <div class="doctor-info">
                        <div class="doctor-name">Dr. Carlos Ramírez</div>
                        <div class="doctor-status">
                            <span class="status-dot"></span>
                            En línea
                        </div>
                    </div>
                </div>
                <div class="chat-header-actions">
                    <button class="header-icon-btn" onclick="startVideoCall()">
                        📹
                    </button>
                    <button class="header-icon-btn" onclick="showModal('Opciones', 'Configuración del chat')">
                        ⋮
                    </button>
                </div>
            </div>

            <!-- MENSAJES DEL CHAT -->
            <div class="chat-messages" id="chat-messages">
                
                <!-- Fecha -->
                <div class="chat-date-divider">
                    <span>Hoy, ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</span>
                </div>

                <!-- Mensaje recibido 1 -->
                <div class="chat-message received">
                    <div class="message-avatar">👨‍⚕️</div>
                    <div class="message-content">
                        <div class="message-bubble">
                            ¡Hola! ¿En qué puedo ayudarte hoy?
                        </div>
                        <div class="message-time">10:30</div>
                    </div>
                </div>

                <!-- Mensaje enviado 1 -->
                <div class="chat-message sent">
                    <div class="message-content">
                        <div class="message-bubble">
                            Hola doctor, tengo algunas dudas sobre mi medicación
                        </div>
                        <div class="message-time">10:31</div>
                    </div>
                </div>

                <!-- Mensaje recibido 2 -->
                <div class="chat-message received">
                    <div class="message-avatar">👨‍⚕️</div>
                    <div class="message-content">
                        <div class="message-bubble">
                            Claro, cuéntame qué necesitas saber
                        </div>
                        <div class="message-time">10:32</div>
                    </div>
                </div>

                <!-- Mensaje con typing indicator -->
                <div class="chat-message received typing-indicator" id="typing-indicator" style="display: none;">
                    <div class="message-avatar">👨‍⚕️</div>
                    <div class="message-content">
                        <div class="message-bubble typing">
                            <div class="typing-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- INPUT DE MENSAJE -->
            <div class="chat-input-container">
                <button class="chat-attach-btn" onclick="showModal('Adjuntar', 'Selecciona un archivo o imagen')">
                    📎
                </button>
                <input 
                    type="text" 
                    class="chat-input" 
                    id="chat-input"
                    placeholder="Escribe un mensaje..."
                    onkeypress="if(event.key==='Enter') sendChatMessage()"
                />
                <button class="chat-send-btn" onclick="sendChatMessage()">
                    ➤
                </button>
            </div>

            ${createTabNavigator('chat')}
        </div>

        <style>
            /* ============== CHAT HEADER ============== */
            .chat-header {
                background: linear-gradient(135deg, #667eea, #764ba2);
                padding: 60px 20px 20px;
                display: flex;
                align-items: center;
                gap: 12px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }

            .back-button {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .back-button:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: scale(1.1);
            }

            .chat-header-doctor {
                flex: 1;
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .doctor-avatar {
                width: 50px;
                height: 50px;
                background: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 28px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            }

            .doctor-info {
                color: white;
            }

            .doctor-name {
                font-size: 18px;
                font-weight: 700;
                margin-bottom: 4px;
            }

            .doctor-status {
                font-size: 13px;
                display: flex;
                align-items: center;
                gap: 6px;
                opacity: 0.95;
            }

            .status-dot {
                width: 8px;
                height: 8px;
                background: #10b981;
                border-radius: 50%;
                animation: pulse 2s ease infinite;
            }

            .chat-header-actions {
                display: flex;
                gap: 8px;
            }

            .header-icon-btn {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 18px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .header-icon-btn:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: scale(1.1);
            }

            /* ============== MENSAJES ============== */
            .chat-messages {
                flex: 1;
                overflow-y: auto;
                padding: 20px;
                background: #f8fafc;
                display: flex;
                flex-direction: column;
                gap: 16px;
            }

            .chat-date-divider {
                text-align: center;
                margin: 20px 0;
            }

            .chat-date-divider span {
                background: rgba(100, 116, 139, 0.1);
                color: #64748b;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
            }

            .chat-message {
                display: flex;
                gap: 10px;
                animation: slideUp 0.3s ease;
            }

            .chat-message.received {
                align-self: flex-start;
            }

            .chat-message.sent {
                align-self: flex-end;
                flex-direction: row-reverse;
            }

            .message-avatar {
                width: 36px;
                height: 36px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                flex-shrink: 0;
                box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
            }

            .message-content {
                display: flex;
                flex-direction: column;
                gap: 4px;
                max-width: 75%;
            }

            .message-bubble {
                padding: 12px 16px;
                border-radius: 18px;
                font-size: 15px;
                line-height: 1.5;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                word-wrap: break-word;
            }

            .chat-message.received .message-bubble {
                background: white;
                color: #1e293b;
                border-bottom-left-radius: 4px;
            }

            .chat-message.sent .message-bubble {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border-bottom-right-radius: 4px;
            }

            .message-time {
                font-size: 11px;
                color: #94a3b8;
                padding: 0 4px;
            }

            .chat-message.sent .message-time {
                text-align: right;
            }

            /* ============== TYPING INDICATOR ============== */
            .typing-indicator .message-bubble {
                padding: 16px 20px;
            }

            .typing-dots {
                display: flex;
                gap: 6px;
            }

            .typing-dots span {
                width: 8px;
                height: 8px;
                background: #94a3b8;
                border-radius: 50%;
                animation: typing 1.4s infinite;
            }

            .typing-dots span:nth-child(2) {
                animation-delay: 0.2s;
            }

            .typing-dots span:nth-child(3) {
                animation-delay: 0.4s;
            }

            @keyframes typing {
                0%, 60%, 100% { transform: translateY(0); }
                30% { transform: translateY(-10px); }
            }

            /* ============== INPUT ============== */
            .chat-input-container {
                padding: 16px 20px;
                background: white;
                border-top: 1px solid #e2e8f0;
                display: flex;
                gap: 12px;
                align-items: center;
                box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
            }

            .chat-attach-btn {
                width: 42px;
                height: 42px;
                background: #f8fafc;
                border: none;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .chat-attach-btn:hover {
                background: #f1f5f9;
                transform: scale(1.1);
            }

            .chat-input {
                flex: 1;
                padding: 12px 18px;
                border: 2px solid #e2e8f0;
                border-radius: 24px;
                font-size: 15px;
                background: #f8fafc;
                transition: all 0.3s ease;
            }

            .chat-input:focus {
                outline: none;
                border-color: #667eea;
                background: white;
                box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
            }

            .chat-send-btn {
                width: 42px;
                height: 42px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                border: none;
                border-radius: 50%;
                color: white;
                font-size: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            }

            .chat-send-btn:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5);
            }

            .chat-send-btn:active {
                transform: scale(0.95);
            }

            /* ============== SCROLLBAR ============== */
            .chat-messages::-webkit-scrollbar {
                width: 6px;
            }

            .chat-messages::-webkit-scrollbar-track {
                background: transparent;
            }

            .chat-messages::-webkit-scrollbar-thumb {
                background: rgba(102, 126, 234, 0.3);
                border-radius: 10px;
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
        </style>
    `;
}

// ============================================================================
// FUNCIONES DEL CHAT
// ============================================================================

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    const messagesContainer = document.getElementById('chat-messages');
    
    // Crear mensaje enviado
    const sentMessage = document.createElement('div');
    sentMessage.className = 'chat-message sent';
    sentMessage.innerHTML = `
        <div class="message-content">
            <div class="message-bubble">${message}</div>
            <div class="message-time">${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
    `;
    
    messagesContainer.appendChild(sentMessage);
    input.value = '';
    
    // Scroll al final
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Mostrar typing indicator
    const typingIndicator = document.getElementById('typing-indicator');
    typingIndicator.style.display = 'flex';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simular respuesta del doctor después de 2 segundos
    setTimeout(() => {
        typingIndicator.style.display = 'none';
        
        const receivedMessage = document.createElement('div');
        receivedMessage.className = 'chat-message received';
        receivedMessage.innerHTML = `
            <div class="message-avatar">👨‍⚕️</div>
            <div class="message-content">
                <div class="message-bubble">
                    Entiendo tu consulta. Déjame revisar tu historial médico y te respondo en un momento.
                </div>
                <div class="message-time">${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
        `;
        
        messagesContainer.appendChild(receivedMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Vibración y sonido
        if (navigator.vibrate) navigator.vibrate(100);
        
    }, 2000);
}

function startVideoCall() {
    showModal('Videollamada', `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 60px; margin-bottom: 20px;">📹</div>
            <h3 style="margin-bottom: 15px;">Iniciar videollamada</h3>
            <p style="color: #64748b; margin-bottom: 25px;">
                ¿Deseas iniciar una videollamada con el Dr. Carlos Ramírez?
            </p>
            <button onclick="document.getElementById('custom-modal').remove(); showDoctorVideoCall()" class="btn-primary">
                Iniciar Llamada
            </button>
        </div>
    `);
}
