const mockData = {
    credentials: { email: 'demo@telemed.com', password: 'demo123' },
    patient: {
        id: 'P001',
        name: 'María González Pérez',
        email: 'maria.gonzalez@email.com',
        phone: '+56 9 1234 5678',
        age: 45,
        bloodType: 'O+',
        conditions: ['Hipertensión', 'Diabetes tipo 2'],
        location: {
            address: 'Av. Libertador Bernardo O\'Higgins 1234, Piso 8, Depto 802',
            city: 'Santiago',
            region: 'Región Metropolitana',
            country: 'Chile',
            coordinates: {
                lat: -33.4489,
                lng: -70.6693
            },
            zip: '8320000'
        },
        emergencyContacts: [
            {
                id: 'EC001',
                name: 'Carmen Pérez (Cuidadora)',
                relationship: 'Cuidadora',
                phone: '+56 9 8765 4321',
                isPrimary: true,
                available24h: true
            },
            {
                id: 'EC002',
                name: 'Isabel González (Hija)',
                relationship: 'Hija',
                phone: '+56 9 5555 1234',
                isPrimary: false,
                available24h: false
            }
        ]
    },
    appointments: [
        {
            id: 'A001',
            doctor: 'Dr. Carlos Ramírez',
            specialty: 'Cardiología',
            date: '2024-12-05',
            time: '10:00',
            status: 'confirmed',
            type: 'virtual'
        },
        {
            id: 'A002',
            doctor: 'Dra. Ana Torres',
            specialty: 'Endocrinología',
            date: '2024-12-10',
            time: '15:30',
            status: 'pending',
            type: 'presencial'
        }
    ],
    medications: [
        {
            id: 'M001',
            name: 'Enalapril 10mg',
            dosage: '1 tableta',
            frequency: 'Cada 12 horas',
            duration: '30 días',
            progress: 65
        },
        {
            id: 'M002',
            name: 'Metformina 850mg',
            dosage: '1 tableta',
            frequency: 'Cada 8 horas',
            duration: '30 días',
            progress: 45
        }
    ],
    vitals: {
        bloodPressure: '120/80',
        weight: '72 kg',
        glucose: '95 mg/dL',
        heartRate: '72 bpm',
        temperature: '36.5°C',
        lastUpdate: '2024-11-28'
    }
};
