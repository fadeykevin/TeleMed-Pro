// =============================================================================
// EMERGENCY SCREEN - CON SONIDO QUE SE DETIENE AL CANCELAR
// =============================================================================

// Variable global para almacenar el contexto de audio
let audioContext = null;
let oscillators = [];

function showEmergencyCall() {
    const location = mockData.patient.location;
    
    // Crear modal
    const emergencyModal = document.createElement('div');
    emergencyModal.id = 'emergency-modal';
    emergencyModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: linear-gradient(135deg, #ef4444, #dc2626);
        z-index: 10000;
        display: flex;
        flex-direction: column;
    `;
    
    emergencyModal.innerHTML = `
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 30px 20px; text-align: center;">
            
            <div style="width: 140px; height: 140px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 70px; margin-bottom: 25px; animation: emergencyPulse 1s ease-in-out infinite;">
                🚨
            </div>
            
            <h1 style="color: white; font-size: 28px; font-weight: 800; margin-bottom: 15px; text-shadow: 0 4px 10px rgba(0,0,0,0.3); letter-spacing: 1px;">
                EMERGENCIA ACTIVADA
            </h1>
            
            <div style="color: #ffeb3b; font-size: 14px; font-weight: 700; margin-bottom: 10px; padding: 8px 16px; background: rgba(0,0,0,0.3); border-radius: 12px;">
                🔊 SONIDO DE EMERGENCIA ACTIVO
            </div>
            
            <div id="emergency-message" style="color: white; font-size: 16px; margin-bottom: 20px; line-height: 1.6; opacity: 0.95; padding: 0 20px;">
                Conectando con servicios de emergencia...
            </div>
            
            <div style="background: rgba(0,0,0,0.3); border-radius: 20px; padding: 20px; margin: 20px 0; width: 90%; max-width: 350px;">
                <div style="color: white; font-size: 14px; margin-bottom: 12px; opacity: 0.9;">📍 Ubicación detectada:</div>
                <div style="color: white; font-weight: 700; font-size: 15px; margin-bottom: 8px;">${location.address}</div>
                <div style="color: white; font-size: 13px; opacity: 0.85;">${location.city}, ${location.region}</div>
                <div style="color: white; font-size: 12px; opacity: 0.75; margin-top: 8px;">GPS: ${location.coordinates.lat}, ${location.coordinates.lng}</div>
            </div>
            
            <div id="emergency-timer" style="color: white; font-size: 48px; font-weight: 800; margin: 20px 0; font-family: monospace; text-shadow: 0 4px 10px rgba(0,0,0,0.3);">
                00:00
            </div>
            
            <button onclick="cancelEmergency()" style="padding: 16px 40px; background: white; color: #ef4444; border: none; border-radius: 50px; font-size: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,0.3); margin-top: 10px;">
                Cancelar Emergencia
            </button>
        </div>
        
        <style>
            @keyframes emergencyPulse {
                0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); transform: scale(1); }
                50% { box-shadow: 0 0 0 30px rgba(255, 255, 255, 0); transform: scale(1.05); }
                100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); transform: scale(1); }
            }
        </style>
    `;
    
    document.body.appendChild(emergencyModal);
    
    // REPRODUCIR SONIDO
    playSirenLoud();
    
    // Mensajes
    const messages = [
        { time: 0, text: 'Conectando con servicios de emergencia...' },
        { time: 2000, text: '🚨 Emergencia registrada - Código Rojo' },
        { time: 4000, text: `📍 Ubicación confirmada: ${location.address}` },
        { time: 6000, text: '🚑 Ambulancia despachada a tu ubicación' },
        { time: 8000, text: '⏱️ Tiempo estimado de llegada: 8 minutos' },
        { time: 10000, text: '👨‍⚕️ Equipo médico de emergencia en camino' }
    ];
    
    messages.forEach(msg => {
        setTimeout(() => {
            const el = document.getElementById('emergency-message');
            if (el) el.innerHTML = msg.text;
        }, msg.time);
    });
    
    // Timer
    let sec = 0;
    window.emergencyTimer = setInterval(() => {
        sec++;
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        const timer = document.getElementById('emergency-timer');
        if (timer) timer.textContent = `:${m}:${s}`;
    }, 1000);
    
    // Vibración
    if (navigator.vibrate) {
        window.emergencyVib = setInterval(() => navigator.vibrate([200, 100, 200]), 1000);
    }
}

// FUNCIÓN DE SONIDO CON CONTROL PARA DETENERLO
function playSirenLoud() {
    try {
        // Crear contexto de audio global
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        
        const now = audioContext.currentTime;
        
        console.log('🔊 REPRODUCIENDO SIRENA DE EMERGENCIA');
        
        // Limpiar osciladores anteriores
        oscillators = [];
        
        // 10 ciclos de sirena
        for (let i = 0; i < 10; i++) {
            // Tono ALTO
            const osc1 = audioContext.createOscillator();
            const gain1 = audioContext.createGain();
            osc1.connect(gain1);
            gain1.connect(audioContext.destination);
            osc1.frequency.value = 900;
            osc1.type = 'sine';
            gain1.gain.value = 0.5;
            osc1.start(now + i * 1.0);
            osc1.stop(now + i * 1.0 + 0.5);
            oscillators.push(osc1);
            
            // Tono BAJO
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            osc2.frequency.value = 400;
            osc2.type = 'sine';
            gain2.gain.value = 0.5;
            osc2.start(now + i * 1.0 + 0.5);
            osc2.stop(now + i * 1.0 + 1.0);
            oscillators.push(osc2);
        }
        
    } catch (e) {
        console.error('❌ Error al reproducir sonido:', e);
    }
}

// FUNCIÓN PARA DETENER EL SONIDO
function stopEmergencySound() {
    try {
        // Detener todos los osciladores
        oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {
                // Ya estaba detenido
            }
        });
        
        // Cerrar el contexto de audio
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
        
        oscillators = [];
        
        console.log('🔇 SONIDO DETENIDO');
    } catch (e) {
        console.error('Error al detener sonido:', e);
    }
}

function cancelEmergency() {
    // DETENER EL SONIDO PRIMERO
    stopEmergencySound();
    
    // Detener timer
    clearInterval(window.emergencyTimer);
    
    // Detener vibración
    if (window.emergencyVib) {
        clearInterval(window.emergencyVib);
    }
    
    // Remover modal
    const modal = document.getElementById('emergency-modal');
    if (modal) modal.remove();
    
    // Mostrar confirmación
    const conf = document.createElement('div');
    conf.style.cssText = `position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 10001;`;
    conf.innerHTML = `
        <div style="background: white; border-radius: 24px; padding: 40px; max-width: 350px; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <div style="font-size: 60px; margin-bottom: 20px;">✅</div>
            <h2 style="margin-bottom: 15px; color: #1e293b; font-size: 24px; font-weight: 800;">Emergencia Cancelada</h2>
            <p style="color: #64748b; margin-bottom: 25px; line-height: 1.6;">
                El sonido ha sido detenido y los servicios de emergencia han sido notificados de la cancelación.
            </p>
            <button onclick="this.closest('div').parentElement.remove()" class="btn-primary">Entendido</button>
        </div>
    `;
    document.body.appendChild(conf);
}
