function renderHomeScreen() {
    const patient = mockData.patient;
    const nextAppointment = mockData.appointments[0];
    const vitals = mockData.vitals;
    
    setTimeout(() => {
        if (typeof showNotification === 'function') {
            showNotification(
                '¡Bienvenido!',
                'Tienes 1 cita pendiente y 2 medicamentos para hoy',
                '👋'
            );
        }
    }, 1000);
    
    return `
        <div class="screen-content">
            <div class="screen-header">
                <h1>Hola, ${patient.name.split(' ')[0]} 👋</h1>
                <p class="subtitle">¿Cómo te sientes hoy?</p>
            </div>

            <!-- Botón de Emergencia DESTACADO -->
            <div class="card" onclick="showEmergencyCall()" style="
                padding: 24px; 
                text-align: center; 
                cursor: pointer; 
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                color: white;
                border: none;
                margin-bottom: 20px;
                box-shadow: 0 8px 30px rgba(239, 68, 68, 0.4);">
                <div style="font-size: 48px; margin-bottom: 12px; animation: emergencyBounce 2s ease-in-out infinite;">🚨</div>
                <div style="font-weight: 800; font-size: 20px; margin-bottom: 8px;">EMERGENCIA</div>
                <div style="font-size: 14px; opacity: 0.9;">Llamar ambulancia inmediatamente</div>
            </div>
            
            <style>
                @keyframes emergencyBounce {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
            </style>

            <!-- Acciones Rápidas -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 25px;">
                <div class="card" onclick="navigateTo('appointments')" style="
                    padding: 24px; 
                    text-align: center; 
                    cursor: pointer; 
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;">
                    <div style="font-size: 40px; margin-bottom: 12px;">📞</div>
                    <div style="font-weight: 700; font-size: 15px;">Consulta</div>
                </div>
                <div class="card" onclick="navigateTo('chat')" style="
                    padding: 24px; 
                    text-align: center; 
                    cursor: pointer;
                    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                    color: white;
                    border: none;">
                    <div style="font-size: 40px; margin-bottom: 12px;">💬</div>
                    <div style="font-weight: 700; font-size: 15px;">Chat</div>
                </div>
            </div>

            <!-- Próxima Cita -->
            ${createCard({
                title: 'Próxima Cita',
                icon: '📅',
                color: '#667eea',
                badge: createBadge(nextAppointment.status === 'confirmed' ? 'Confirmada' : 'Pendiente', nextAppointment.status === 'confirmed' ? 'success' : 'warning', '✓'),
                content: `
                    <div style="margin-bottom: 16px;">
                        <strong style="font-size: 18px; color: #1e293b;">${nextAppointment.doctor}</strong><br>
                        <span style="color: #667eea; font-weight: 600;">${nextAppointment.specialty}</span>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                        <div style="padding: 12px; background: #f8fafc; border-radius: 12px; text-align: center;">
                            <div style="font-size: 20px; margin-bottom: 4px;">📅</div>
                            <div style="font-size: 14px; font-weight: 600; color: #1e293b;">${nextAppointment.date}</div>
                        </div>
                        <div style="padding: 12px; background: #f8fafc; border-radius: 12px; text-align: center;">
                            <div style="font-size: 20px; margin-bottom: 4px;">⏰</div>
                            <div style="font-size: 14px; font-weight: 600; color: #1e293b;">${nextAppointment.time}</div>
                        </div>
                    </div>
                    ${createBadge(nextAppointment.type === 'virtual' ? '🎥 Virtual' : '🏥 Presencial', 'info')}
                `,
                footer: `
                    <button onclick="startVideoCall('${nextAppointment.doctor}', '${nextAppointment.specialty}')" 
                            class="btn-primary" style="margin-bottom: 10px;">
                        🎥 Iniciar Videollamada
                    </button>
                    <button onclick="navigateTo('appointments')" class="btn-secondary">
                        Ver Detalles
                    </button>
                `
            })}

            <!-- Signos Vitales -->
            ${createCard({
                title: 'Signos Vitales',
                icon: '❤️',
                content: `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
                        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 16px; border: 2px solid #e2e8f0;">
                            <div style="font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;">${vitals.bloodPressure}</div>
                            <div style="font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Presión Arterial</div>
                        </div>
                        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 16px; border: 2px solid #e2e8f0;">
                            <div style="font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;">${vitals.weight}</div>
                            <div style="font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Peso</div>
                        </div>
                        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 16px; border: 2px solid #e2e8f0;">
                            <div style="font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;">${vitals.glucose}</div>
                            <div style="font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Glucosa</div>
                        </div>
                        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 16px; border: 2px solid #e2e8f0;">
                            <div style="font-size: 16px; font-weight: 700; color: #64748b; margin-bottom: 8px;">${vitals.lastUpdate}</div>
                            <div style="font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Última Act.</div>
                        </div>
                    </div>
                `
            })}

            <!-- Medicamentos -->
            ${createCard({
                title: 'Medicamentos Activos',
                icon: '💊',
                content: `
                    <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                        <div style="font-size: 48px; font-weight: 800; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${mockData.medications.length}</div>
                        <div style="flex: 1;">
                            <div style="font-size: 16px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">Medicamentos activos</div>
                            <div style="font-size: 14px; color: #64748b;">en tratamiento</div>
                        </div>
                    </div>
                    <div style="margin-top: 16px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span style="font-size: 12px; font-weight: 700; color: #64748b;">ADHERENCIA AL TRATAMIENTO</span>
                            <span style="font-size: 14px; font-weight: 800; color: #10b981;">75%</span>
                        </div>
                        ${createProgressBar(75, 'linear-gradient(90deg, #10b981, #059669)')}
                    </div>
                `,
                onClick: "navigateTo('prescriptions')"
            })}

            ${createTabNavigator('home')}
        </div>
    `;
}
