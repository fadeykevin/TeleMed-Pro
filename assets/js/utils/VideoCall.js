// ============================================================================
// VIDEOLLAMADA DEL DOCTOR
// ============================================================================

function showDoctorVideoCall() {
    const videoModal = document.createElement('div');
    videoModal.id = 'video-call-modal';
    videoModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: #000;
        z-index: 10000;
        display: flex;
        flex-direction: column;
    `;
    
    videoModal.innerHTML = `
        <!-- Video del doctor (simulado) -->
        <div style="flex: 1; position: relative; background: linear-gradient(135deg, #1e293b, #334155); display: flex; align-items: center; justify-content: center; overflow: hidden;">
            <!-- Animación de video simulado -->
            <div style="font-size: 150px; animation: pulse 2s ease infinite;">
                👨‍⚕️
            </div>
            
            <!-- Nombre del doctor -->
            <div style="position: absolute; top: 40px; left: 20px; background: rgba(0,0,0,0.6); padding: 12px 20px; border-radius: 12px; backdrop-filter: blur(10px);">
                <div style="color: white; font-weight: 700; font-size: 18px;">Dr. Carlos Ramírez</div>
                <div style="color: #10b981; font-size: 13px; display: flex; align-items: center; gap: 6px; margin-top: 4px;">
                    <span style="width: 8px; height: 8px; background: #10b981; border-radius: 50%; animation: pulse 2s ease infinite;"></span>
                    Conectado
                </div>
            </div>

            <!-- Timer de llamada -->
            <div id="call-timer-display" style="position: absolute; top: 40px; right: 20px; background: rgba(0,0,0,0.6); padding: 12px 20px; border-radius: 12px; backdrop-filter: blur(10px);">
                <div style="color: white; font-weight: 700; font-size: 20px; font-family: monospace;">00:00</div>
            </div>

            <!-- Tu video (PiP) -->
            <div style="position: absolute; bottom: 120px; right: 20px; width: 120px; height: 160px; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 16px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.5); border: 3px solid white;">
                <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 60px;">
                    👤
                </div>
                <div style="position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); padding: 4px 10px; border-radius: 8px;">
                    <div style="color: white; font-size: 10px; font-weight: 700;">Tú</div>
                </div>
            </div>
        </div>

        <!-- Controles de videollamada -->
        <div style="background: linear-gradient(180deg, #1e293b, #0f172a); padding: 30px 20px; display: flex; justify-content: center; gap: 20px; align-items: center;">
            
            <!-- Botón Micrófono -->
            <button onclick="toggleMic(this)" class="video-control-btn" style="background: rgba(255,255,255,0.1);">
                <span class="mic-icon">🎤</span>
            </button>

            <!-- Botón Colgar -->
            <button onclick="endVideoCall()" class="video-control-btn" style="background: #ef4444; width: 70px; height: 70px;">
                📞
            </button>

            <!-- Botón Cámara -->
            <button onclick="toggleCamera(this)" class="video-control-btn" style="background: rgba(255,255,255,0.1);">
                <span class="camera-icon">📹</span>
            </button>
        </div>

        <style>
            .video-control-btn {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                border: none;
                font-size: 28px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            }

            .video-control-btn:hover {
                transform: scale(1.1);
            }

            .video-control-btn:active {
                transform: scale(0.95);
            }

            .video-control-btn.muted {
                background: #ef4444 !important;
            }

            @keyframes pulse {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.05); opacity: 0.9; }
            }
        </style>
    `;
    
    document.body.appendChild(videoModal);
    
    // Iniciar timer
    let seconds = 0;
    window.videoCallTimer = setInterval(() => {
        seconds++;
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        const timerDisplay = document.getElementById('call-timer-display');
        if (timerDisplay) {
            timerDisplay.querySelector('div').textContent = `${m}:${s}`;
        }
    }, 1000);

    // Vibración
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
    }

    // Notificación
    showToast('Videollamada iniciada con Dr. Carlos Ramírez', 'success');
}

function endVideoCall() {
    clearInterval(window.videoCallTimer);
    
    const modal = document.getElementById('video-call-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    }

    showToast('Videollamada finalizada', 'info');
}

function toggleMic(button) {
    button.classList.toggle('muted');
    const icon = button.querySelector('.mic-icon');
    
    if (button.classList.contains('muted')) {
        icon.textContent = '🎤🚫';
        showToast('Micrófono desactivado', 'warning');
    } else {
        icon.textContent = '🎤';
        showToast('Micrófono activado', 'success');
    }
}

function toggleCamera(button) {
    button.classList.toggle('muted');
    const icon = button.querySelector('.camera-icon');
    
    if (button.classList.contains('muted')) {
        icon.textContent = '📹🚫';
        showToast('Cámara desactivada', 'warning');
    } else {
        icon.textContent = '📹';
        showToast('Cámara activada', 'success');
    }
}
