import React, { useState } from 'react'

export const DashboardHeaderComponent = () => {

    const pathSegments = ['MPE001']

    let battery = 75
    let batteryIcon = "fa-battery-full";
    let batteryColor = "";

    if (battery === 0) {
        batteryIcon = "fa-battery-empty";
        batteryColor = "text-danger";
    } else if (battery <= 25) {
        batteryIcon = "fa-battery-quarter";
        batteryColor = "text-danger";
    } else if (battery <= 40) {
        batteryIcon = "fa-battery-quarter";
        batteryColor = "text-dark";
    } else if (battery <= 60) {
        batteryIcon = "fa-battery-half";
        batteryColor = "text-dark";
    } else if (battery <= 80) {
        batteryIcon = "fa-battery-three-quarters";
        batteryColor = "text-dark";
    } else {
        batteryIcon = "fa-battery-full";
        batteryColor = "text-dark";
    }

    const sesionData = [{
        "filename": "010825.xlsx",
        "flujo": "12",
        "id_sesion": 55,
        "lat": "-36.8270698",
        "lon": "-73.0502064",
        "patente": "MPE001",
        "timestamp_final": "2025-09-25T11:00:54",
        "timestamp_inicial": "2025-08-01T20:15:36",
        "ubicacion": null,
        "ubicacion_corto": "San Pedro de Atacama, Antofagasta",
        "volumen": "200"
    }
    ]

    // Estado para mostrar el texto completo
    const [showFullUbicacion, setShowFullUbicacion] = useState(false);

    // Calcular diferencia de minutos entre timestamp_final y ahora
    const now = new Date();
    const final = new Date(sesionData[0]?.timestamp_final);
    const diffMs = now - final;
    const diffMin = diffMs / 60000;

    let notchColor = "text-muted"; // default 
    if (diffMin < 0) {
        notchColor = "text-danger"; 
    } else if (diffMin < 5) {
        notchColor = "text-success"; 
    } else if (diffMin < 10) {
        notchColor = "text-warning"; 
    } else {
        notchColor = "text-danger"; 
    }

    return (
        <div className="card p-3 position-relative">
            <i
                className="fas fa-circle-notch fa-spin fa-lg position-absolute"
                style={{ top: '20px', right: '15px', color: notchColor }}
            ></i>
            <h5 className="text-center mb-2">
                Sesión {sesionData[0]?.id_sesion} - {pathSegments[0]}
            </h5>
            <div className="d-flex justify-content-around mb-2 lh-sm">
                <div>
                    <span className="fw-bold">Inicio:</span>
                    <input
                        type="text"
                        className="form-control"
                        value={sesionData[0]?.timestamp_inicial}
                        disabled
                        readOnly
                    />
                </div>
                <div className="d-flex justify-content-center align-items-start mb-2 gap-4 lh-base">
                    <div className="text-center" style={{ maxWidth: '220px', minWidth: '180px' }}>
                        <span className="fw-bold">
                            Ubicación:
                        </span>
                        <div
                            className='fw-bold'
                            style={
                                showFullUbicacion
                                    ? { cursor: 'pointer' }
                                    : {
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        cursor: 'pointer'
                                    }
                            }
                            title={sesionData[0]?.ubicacion_corto}
                            onClick={() => setShowFullUbicacion(!showFullUbicacion)}
                        >
                            <i className="fas fa-map-marker-alt m-2"></i>
                            {sesionData[0]?.ubicacion_corto}
                        </div>
                    </div>
                    <div className="text-center" style={{ minWidth: '120px' }}>
                        <span className="fw-bold">
                            Batería:
                        </span>
                        <div className="fw-bold">
                            <i className={`fas ${batteryIcon} ${batteryColor} m-2`}></i>
                            {battery + '%'}
                        </div>
                    </div>
                </div>
                <div>
                    <span className="fw-bold">Fin:</span>
                    <input
                        type="text"
                        className="form-control"
                        value={sesionData[0]?.timestamp_final}
                        disabled
                        readOnly
                    />
                </div>
            </div>
        </div>
    )
}