function renderAppointmentsScreen() {
    const appointments = mockData.appointments;
    
    return `
        <div class="screen-content">
            <div class="screen-header">
                <h1>Mis Citas 📅</h1>
                <p class="subtitle">Próximas consultas médicas</p>
            </div>

            <!-- BOTÓN AGENDAR NUEVA CITA -->
            <button onclick="showScheduleAppointmentModal()" 
                    style="width: 100%; padding: 16px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; border-radius: 16px; font-weight: 700; cursor: pointer; font-size: 16px; margin-bottom: 20px; display: flex; align-items: center; justify-content: center; gap: 10px; box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);">
                <span style="font-size: 24px;">➕</span>
                Agendar Nueva Cita
            </button>

            ${appointments.length === 0 ? `
                <div style="text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 20px; border: 2px dashed #e2e8f0;">
                    <div style="font-size: 80px; margin-bottom: 20px;">📅</div>
                    <h3 style="color: #64748b; margin-bottom: 10px;">No tienes citas programadas</h3>
                    <p style="color: #94a3b8; margin-bottom: 20px;">Agenda tu primera consulta médica</p>
                    <button onclick="showScheduleAppointmentModal()" class="btn-primary">
                        ➕ Agendar Cita
                    </button>
                </div>
            ` : appointments.map(apt => `
                ${createCard({
                    title: apt.doctor,
                    icon: '👨‍⚕️',
                    content: `
                        <div style="margin-bottom: 16px;">
                            <div style="display: grid; gap: 12px;">
                                <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: linear-gradient(135deg, #f0f9ff, #e0f2fe); border-radius: 12px; border-left: 4px solid #3b82f6;">
                                    <span style="font-size: 24px;">🏥</span>
                                    <div style="flex: 1;">
                                        <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase;">Especialidad</div>
                                        <div style="font-weight: 700; color: #1e293b; font-size: 15px;">${apt.specialty}</div>
                                    </div>
                                </div>
                                
                                <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: linear-gradient(135deg, #fef3c7, #fde68a); border-radius: 12px; border-left: 4px solid #f59e0b;">
                                    <span style="font-size: 24px;">📅</span>
                                    <div style="flex: 1;">
                                        <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase;">Fecha y Hora</div>
                                        <div style="font-weight: 700; color: #1e293b; font-size: 15px;">${apt.date} - ${apt.time}</div>
                                    </div>
                                </div>
                                
                                <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: linear-gradient(135deg, #dcfce7, #bbf7d0); border-radius: 12px; border-left: 4px solid #10b981;">
                                    <span style="font-size: 24px;">📍</span>
                                    <div style="flex: 1;">
                                        <div style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase;">Modalidad</div>
                                        <div style="font-weight: 700; color: #1e293b; font-size: 15px;">${apt.type === 'virtual' ? '💻 Virtual' : '🏥 Presencial'}</div>
                                    </div>
                                </div>

                                ${apt.status === 'confirmed' ? `
                                    <div style="padding: 12px; background: linear-gradient(135deg, #dcfce7, #bbf7d0); border-radius: 12px; text-align: center;">
                                        <div style="color: #166534; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px;">
                                            <span style="font-size: 20px;">✓</span>
                                            <span>CONFIRMADA</span>
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                        </div>

                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                            ${apt.type === 'virtual' ? `
                                <button onclick="showDoctorVideoCall()" class="btn-primary">
                                    📹 Iniciar Videollamada
                                </button>
                            ` : `
                                <button onclick="showToast('Dirección: Hospital Central', 'info')" class="btn-primary">
                                    📍 Ver Ubicación
                                </button>
                            `}
                            <button onclick="cancelAppointment('${apt.id}')" class="btn-secondary" style="color: #ef4444; border-color: #ef4444;">
                                ✕ Cancelar Cita
                            </button>
                        </div>
                    `
                })}
            `).join('')}

            ${createTabNavigator('appointments')}
        </div>
    `;
}

// ============================================================================
// 📅 MODAL PARA AGENDAR CITA (FUNCIONAL)
// ============================================================================

function showScheduleAppointmentModal() {
    const modal = document.createElement('div');
    modal.id = 'schedule-appointment-modal';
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
    
    // Generar opciones de fecha (próximos 30 días)
    const dateOptions = [];
    for (let i = 1; i <= 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];
        const dateFormatted = date.toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        dateOptions.push(`<option value="${dateStr}">${dateFormatted}</option>`);
    }
    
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
                    📅 Agendar Cita
                </h2>
                <button onclick="closeScheduleAppointmentModal()" 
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
            
            <form id="schedule-appointment-form" style="padding: 24px;">
                <div class="form-group">
                    <label>Especialidad *</label>
                    <select id="apt-specialty" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar especialidad...</option>
                        <option value="Cardiología">🫀 Cardiología</option>
                        <option value="Medicina General">🩺 Medicina General</option>
                        <option value="Pediatría">👶 Pediatría</option>
                        <option value="Dermatología">🧴 Dermatología</option>
                        <option value="Traumatología">🦴 Traumatología</option>
                        <option value="Neurología">🧠 Neurología</option>
                        <option value="Oftalmología">👁️ Oftalmología</option>
                        <option value="Psicología">🧘 Psicología</option>
                        <option value="Nutrición">🥗 Nutrición</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Fecha *</label>
                    <select id="apt-date" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar fecha...</option>
                        ${dateOptions.join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label>Hora *</label>
                    <select id="apt-time" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar hora...</option>
                        <option value="08:00">08:00 AM</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="17:00">05:00 PM</option>
                        <option value="18:00">06:00 PM</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Modalidad *</label>
                    <select id="apt-type" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar modalidad...</option>
                        <option value="virtual">💻 Consulta Virtual (Videollamada)</option>
                        <option value="presencial">🏥 Consulta Presencial</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Motivo de la consulta</label>
                    <textarea id="apt-reason" rows="3" placeholder="Describe brevemente el motivo de tu consulta..." style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px; font-family: inherit; resize: vertical;"></textarea>
                </div>

                <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 16px; border-radius: 12px; margin-bottom: 20px;">
                    <div style="display: flex; align-items: start; gap: 12px;">
                        <span style="font-size: 24px;">ℹ️</span>
                        <div style="flex: 1;">
                            <div style="font-weight: 700; color: #1e40af; margin-bottom: 4px;">Importante</div>
                            <div style="font-size: 13px; color: #1e40af; line-height: 1.5;">
                                Recibirás una confirmación por email. Para citas virtuales, el enlace de la videollamada se enviará 15 minutos antes.
                            </div>
                        </div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px;">
                    <button type="button" onclick="closeScheduleAppointmentModal()" class="btn-secondary">
                        Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        ✓ Confirmar Cita
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Manejar el submit del formulario
    document.getElementById('schedule-appointment-form').addEventListener('submit', function(e) {
        e.preventDefault();
        scheduleNewAppointment();
    });
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeScheduleAppointmentModal();
        }
    });
}

function closeScheduleAppointmentModal() {
    const modal = document.getElementById('schedule-appointment-modal');
    if (modal) modal.remove();
}

function scheduleNewAppointment() {
    const specialty = document.getElementById('apt-specialty').value;
    const date = document.getElementById('apt-date').value;
    const time = document.getElementById('apt-time').value;
    const type = document.getElementById('apt-type').value;
    const reason = document.getElementById('apt-reason').value.trim();
    
    if (!specialty || !date || !time || !type) {
        showToast('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    // Formatear fecha
    const dateObj = new Date(date + 'T00:00:00');
    const dateFormatted = dateObj.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Asignar doctor según especialidad
    const doctors = {
        'Cardiología': 'Dr. Carlos Ramírez',
        'Medicina General': 'Dra. Ana García',
        'Pediatría': 'Dr. Luis Martínez',
        'Dermatología': 'Dra. Patricia López',
        'Traumatología': 'Dr. Roberto Sánchez',
        'Neurología': 'Dra. María Fernández',
        'Oftalmología': 'Dr. Jorge González',
        'Psicología': 'Dra. Laura Torres',
        'Nutrición': 'Dra. Carmen Ruiz'
    };
    
    // Crear nueva cita
    const newAppointment = {
        id: 'APT' + Date.now(),
        doctor: doctors[specialty] || 'Dr. Carlos Ramírez',
        specialty: specialty,
        date: dateFormatted,
        time: time,
        type: type,
        status: 'confirmed',
        reason: reason
    };
    
    // Agregar al array de citas
    mockData.appointments.push(newAppointment);
    
    // Cerrar modal
    closeScheduleAppointmentModal();
    
    // Mostrar confirmación
    showModal('✅ Cita Agendada', `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 80px; margin-bottom: 20px;">✅</div>
            <h2 style="color: #10b981; margin-bottom: 15px;">¡Cita confirmada!</h2>
            <div style="background: #f0fdf4; border: 2px solid #10b981; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <div style="color: #166534; line-height: 1.8;">
                    <p style="margin: 5px 0;"><strong>Especialidad:</strong> ${specialty}</p>
                    <p style="margin: 5px 0;"><strong>Doctor:</strong> ${doctors[specialty]}</p>
                    <p style="margin: 5px 0;"><strong>Fecha:</strong> ${dateFormatted}</p>
                    <p style="margin: 5px 0;"><strong>Hora:</strong> ${time}</p>
                    <p style="margin: 5px 0;"><strong>Modalidad:</strong> ${type === 'virtual' ? '💻 Virtual' : '🏥 Presencial'}</p>
                </div>
            </div>
            <p style="color: #64748b; font-size: 14px;">
                Recibirás un email de confirmación en breve.
            </p>
        </div>
    `);
    
    // Recargar la pantalla
    setTimeout(() => {
        navigateTo('appointments');
    }, 3000);
}

function cancelAppointment(id) {
    showConfirm(
        'Cancelar Cita',
        '¿Estás seguro que deseas cancelar esta cita médica?',
        () => {
            // Eliminar la cita del array
            mockData.appointments = mockData.appointments.filter(apt => apt.id !== id);
            
            showToast('Cita cancelada exitosamente', 'success');
            
            // Recargar la pantalla
            setTimeout(() => {
                navigateTo('appointments');
            }, 500);
        }
    );
}
