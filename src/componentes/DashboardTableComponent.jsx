import React, { useState, useEffect } from 'react';

export const DashboardTableComponent = () => {
    const [sessionData, setSessionData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        let response; // Declarar response aquí para que esté disponible en el catch
        
        try {
            response = await fetch('http://localhost:5000/obtener-mediciones');
            
            // Verificar si la respuesta es JSON
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const errorText = await response.text();
                throw new Error(`El servidor no devolvió JSON. Respuesta: ${errorText}`);
            }
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            const data = await response.json();
            setSessionData(data);
            setLoading(false);
            setError(null);
        } catch (err) {
            console.error('Error fetching data:', err);
            
            // Usar datos de ejemplo como fallback
            const mockData = [{
                'id_medicion': Math.floor(100000 + Math.random() * 900000).toString(),
                'timestamp': new Date().toISOString(),
                'flujo': (10 + Math.random() * 5).toFixed(1),
                'volumen_acumulado': (170 + Math.random() * 30).toFixed(0),
                'temperatura': (22 + Math.random() * 3).toFixed(1),
                'humedad': (60 + Math.random() * 10).toFixed(0),
                'presion_atmosferica': (1010 + Math.random() * 10).toFixed(0)
            }];
            
            setSessionData(mockData);
            setError('Usando datos de ejemplo. Error: ' + err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000); // 30 segundos
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return <div className="text-center p-3">Cargando datos...</div>;
    }

    return (
        <div>
            {error && (
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                    {error}
                    <button 
                        type="button" 
                        className="btn-close" 
                        onClick={() => setError(null)}
                    ></button>
                </div>
            )}
            
            <table className="table table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Timestamp</th>
                        <th>Flujo (Lpm)</th>
                        <th>Volumen (m³)</th>
                        <th>Temperatura (°C)</th>
                        <th>Humedad (%)</th>
                        <th>Presión (hPa)</th>
                    </tr>
                </thead>
                <tbody>
                    {sessionData.map((row, idx) => (
                        <tr key={idx}>
                            <td>{row.id_medicion}</td>
                            <td>{new Date(row.timestamp).toLocaleString()}</td>
                            <td>{row.flujo}</td>
                            <td>{row.volumen_acumulado}</td>
                            <td>{row.temperatura}</td>
                            <td>{row.humedad}</td>
                            <td>{row.presion_atmosferica}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};  