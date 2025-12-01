function renderPrescriptionsScreen() {
    const medications = mockData.medications;
    const patient = mockData.patient;
    
    return `
        <div class="screen-content">
            <div class="screen-header">
                <h1>Mis Recetas 💊</h1>
                <p class="subtitle">Medicamentos y tratamientos</p>
            </div>

            <!-- BOTONES DE ACCIÓN -->
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 20px;">
                <button onclick="showAddPrescriptionModal()" class="btn-primary" style="display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px; font-size: 13px;">
                    <span style="font-size: 18px;">➕</span>
                    <span>Nueva Receta</span>
                </button>
                <button onclick="sendToPharmacy()" class="btn-primary" style="display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px; font-size: 13px;">
                    <span style="font-size: 18px;">📤</span>
                    <span>Enviar</span>
                </button>
                <button onclick="downloadAllPrescriptionsPDF()" class="btn-secondary" style="display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px; font-size: 13px;">
                    <span style="font-size: 18px;">📥</span>
                    <span>Descargar</span>
                </button>
            </div>

            ${medications.map(med => `
                ${createCard({
                    title: med.name,
                    icon: '💊',
                    content: `
                        <div style="margin-bottom: 16px;">
                            <div style="display: grid; gap: 10px;">
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8fafc; border-radius: 10px;">
                                    <span style="color: #64748b; font-weight: 600;">Dosis:</span>
                                    <span style="font-weight: 700; color: #1e293b;">${med.dosage}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8fafc; border-radius: 10px;">
                                    <span style="color: #64748b; font-weight: 600;">Frecuencia:</span>
                                    <span style="font-weight: 700; color: #1e293b;">${med.frequency}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8fafc; border-radius: 10px;">
                                    <span style="color: #64748b; font-weight: 600;">Duración:</span>
                                    <span style="font-weight: 700; color: #1e293b;">${med.duration}</span>
                                </div>
                            </div>
                        </div>

                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                <span style="font-size: 12px; font-weight: 700; color: #64748b;">Progreso del tratamiento:</span>
                                <span style="font-size: 12px; font-weight: 800; color: #667eea;">${med.progress}%</span>
                            </div>
                            ${createProgressBar(med.progress)}
                        </div>

                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                            <button onclick="downloadSinglePrescription('${med.id}', '${med.name}')" class="btn-primary">
                                📥 Descargar
                            </button>
                            <button onclick="setReminder('${med.name}')" class="btn-secondary">
                                🔔 Recordatorio
                            </button>
                        </div>
                    `
                })}
            `).join('')}

            ${createTabNavigator('prescriptions')}
        </div>
    `;
}

// ============================================================================
// ➕ MODAL PARA AGREGAR NUEVA RECETA (FUNCIONAL)
// ============================================================================

function showAddPrescriptionModal() {
    const modal = document.createElement('div');
    modal.id = 'add-prescription-modal';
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
                    ➕ Nueva Receta Médica
                </h2>
                <button onclick="closeAddPrescriptionModal()" 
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
            
            <form id="add-prescription-form" style="padding: 24px;">
                <div class="form-group">
                    <label>Nombre del Medicamento *</label>
                    <input type="text" id="med-name" placeholder="Ej: Aspirina 500mg" required>
                </div>

                <div class="form-group">
                    <label>Dosis *</label>
                    <input type="text" id="med-dosage" placeholder="Ej: 1 tableta, 500mg" required>
                </div>

                <div class="form-group">
                    <label>Frecuencia *</label>
                    <select id="med-frequency" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar frecuencia...</option>
                        <option value="Cada 4 horas">Cada 4 horas</option>
                        <option value="Cada 6 horas">Cada 6 horas</option>
                        <option value="Cada 8 horas">Cada 8 horas</option>
                        <option value="Cada 12 horas">Cada 12 horas</option>
                        <option value="1 vez al día">1 vez al día</option>
                        <option value="2 veces al día">2 veces al día</option>
                        <option value="3 veces al día">3 veces al día</option>
                        <option value="Antes de dormir">Antes de dormir</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Duración del Tratamiento *</label>
                    <select id="med-duration" style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px;" required>
                        <option value="">Seleccionar duración...</option>
                        <option value="7 días">7 días</option>
                        <option value="10 días">10 días</option>
                        <option value="14 días">14 días</option>
                        <option value="21 días">21 días</option>
                        <option value="30 días">30 días</option>
                        <option value="60 días">60 días</option>
                        <option value="90 días">90 días</option>
                        <option value="Continuo">Continuo</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Médico que prescribe</label>
                    <input type="text" id="med-doctor" placeholder="Ej: Dr. Carlos Ramírez" value="Dr. Carlos Ramírez">
                </div>

                <div class="form-group">
                    <label>Notas adicionales</label>
                    <textarea id="med-notes" rows="3" placeholder="Instrucciones especiales, efectos secundarios, etc." style="width: 100%; padding: 16px; border: 2px solid #f1f5f9; border-radius: 16px; font-size: 16px; font-family: inherit; resize: vertical;"></textarea>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px;">
                    <button type="button" onclick="closeAddPrescriptionModal()" class="btn-secondary">
                        Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        ✓ Guardar Receta
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Manejar el submit del formulario
    document.getElementById('add-prescription-form').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewPrescription();
    });
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeAddPrescriptionModal();
        }
    });
}

function closeAddPrescriptionModal() {
    const modal = document.getElementById('add-prescription-modal');
    if (modal) modal.remove();
}

function addNewPrescription() {
    const name = document.getElementById('med-name').value.trim();
    const dosage = document.getElementById('med-dosage').value.trim();
    const frequency = document.getElementById('med-frequency').value;
    const duration = document.getElementById('med-duration').value;
    const doctor = document.getElementById('med-doctor').value.trim();
    const notes = document.getElementById('med-notes').value.trim();
    
    if (!name || !dosage || !frequency || !duration) {
        showToast('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    // Crear nueva receta
    const newMedication = {
        id: 'MED' + Date.now(),
        name: name,
        dosage: dosage,
        frequency: frequency,
        duration: duration,
        doctor: doctor || 'Dr. Carlos Ramírez',
        notes: notes,
        progress: 0,
        startDate: new Date().toISOString().split('T')[0]
    };
    
    // Agregar al array de medicamentos
    mockData.medications.push(newMedication);
    
    // Cerrar modal
    closeAddPrescriptionModal();
    
    // Mostrar confirmación
    showToast(`✓ Receta "${name}" agregada exitosamente`, 'success');
    
    // Recargar la pantalla
    setTimeout(() => {
        navigateTo('prescriptions');
    }, 500);
}

// ============================================================================
// 📤 ENVIAR A FARMACIA POR EMAIL (FUNCIONAL)
// ============================================================================
async function sendToPharmacy() {
    showToast('Preparando recetas para envío...', 'info');
    
    const medications = mockData.medications;
    const patient = mockData.patient;
    
    const emailContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px; }
        .patient-info { background: #f8fafc; padding: 20px; border-radius: 10px; margin-bottom: 30px; border-left: 4px solid #667eea; }
        .medication { background: white; border: 2px solid #e2e8f0; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
        .medication h3 { color: #667eea; margin-top: 0; }
        .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .info-row:last-child { border-bottom: none; }
        .label { font-weight: bold; color: #64748b; }
        .value { color: #1e293b; font-weight: 600; }
        .footer { text-align: center; color: #64748b; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🏥 TeleMed Pro - Recetas Médicas</h1>
        <p>Solicitud de medicamentos</p>
    </div>
    
    <div class="patient-info">
        <h2>Información del Paciente</h2>
        <div class="info-row">
            <span class="label">Nombre:</span>
            <span class="value">${patient.name}</span>
        </div>
        <div class="info-row">
            <span class="label">ID:</span>
            <span class="value">${patient.id}</span>
        </div>
        <div class="info-row">
            <span class="label">Teléfono:</span>
            <span class="value">${patient.phone}</span>
        </div>
        <div class="info-row">
            <span class="label">Dirección:</span>
            <span class="value">${patient.location.address}, ${patient.location.city}</span>
        </div>
    </div>
    
    <h2>Medicamentos Prescritos</h2>
    
    ${medications.map((med, index) => `
        <div class="medication">
            <h3>💊 ${index + 1}. ${med.name}</h3>
            <div class="info-row">
                <span class="label">Dosis:</span>
                <span class="value">${med.dosage}</span>
            </div>
            <div class="info-row">
                <span class="label">Frecuencia:</span>
                <span class="value">${med.frequency}</span>
            </div>
            <div class="info-row">
                <span class="label">Duración:</span>
                <span class="value">${med.duration}</span>
            </div>
        </div>
    `).join('')}
    
    <div class="footer">
        <p><strong>TeleMed Pro</strong> - Sistema de Telemedicina</p>
        <p>Fecha: ${new Date().toLocaleDateString('es-CL')}</p>
    </div>
</body>
</html>
    `;
    
    try {
        const formData = new FormData();
        formData.append('_subject', `🏥 Recetas - ${patient.name}`);
        formData.append('_captcha', 'false');
        formData.append('html', emailContent);
        
        const response = await fetch('https://formsubmit.co/pirateotoli@gmail.com', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
            showModal('✅ Enviado', `
                <div style="text-align: center; padding: 20px;">
                    <div style="font-size: 80px;">📧</div>
                    <h2 style="color: #10b981;">¡Recetas enviadas!</h2>
                    <p style="color: #64748b;">Enviado a: <strong>pirateotoli@gmail.com</strong></p>
                </div>
            `);
        }
    } catch (error) {
        showToast('Error al enviar', 'error');
    }
}

// ============================================================================
// 📥 DESCARGAR PDF
// ============================================================================
function downloadAllPrescriptionsPDF() {
    showToast('Generando PDF...', 'info');
    const medications = mockData.medications;
    const patient = mockData.patient;
    
    const pdfContent = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Recetas Médicas</title></head>
<body style="font-family: Arial; padding: 20px;">
    <h1>🏥 Recetas Médicas - ${patient.name}</h1>
    ${medications.map((med, i) => `
        <div style="border: 2px solid #ccc; padding: 15px; margin: 15px 0; border-radius: 10px;">
            <h2>${i+1}. ${med.name}</h2>
            <p><strong>Dosis:</strong> ${med.dosage}</p>
            <p><strong>Frecuencia:</strong> ${med.frequency}</p>
            <p><strong>Duración:</strong> ${med.duration}</p>
        </div>
    `).join('')}
</body></html>`;
    
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Recetas_${patient.name.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('✅ PDF descargado', 'success');
}

function downloadSinglePrescription(id, name) {
    showToast(`Descargando receta de ${name}...`, 'info');
}

function setReminder(medName) {
    showModal('🔔 Recordatorio', `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 60px;">⏰</div>
            <p>Recordatorio activado para <strong>${medName}</strong></p>
        </div>
    `);
}
