import React, { useState, useEffect } from 'react';

// Usage: <GetRequestComponent url="https://example.com" interval={5000} />
const GetRequestComponent = ({ url, interval = 5000 }) => {
    const [isOnline, setIsOnline] = useState(null);
    const [lastChecked, setLastChecked] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const checkStatus = () => {
            fetch(url, { method: 'GET', mode: 'cors' })
                .then((response) => {
                    if (isMounted) {
                        console.log(response);

                        setIsOnline(true);
                        setError(null);
                        setLastChecked(new Date().toLocaleTimeString());

                    }
                })
                .catch((err) => {
                    if (isMounted) {
                        setIsOnline(false);
                        if (err instanceof TypeError) {
                            setError('Request blocked or failed (possible CORS or network error)');
                        } else {
                            setError(err.message);
                        }
                        setLastChecked(new Date().toLocaleTimeString());
                    }
                });
        };
        checkStatus();
        const timer = setInterval(checkStatus, interval);
        return () => {
            isMounted = false;
            clearInterval(timer);
        };
    }, [url, interval]);

    return (
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', maxWidth: 400 }}>
            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {url}
            </div>
            <div>
                {isOnline === null ? 'Checking...' : isOnline ? 'Online 🟢' : 'Offline 🔴'}
            </div>
            <div><strong>Revisado:</strong> {lastChecked || '-'}</div>
            {error && <div style={{ color: 'red' }}><strong>Error:</strong> {error}</div>}
        </div>
    );
};

export default GetRequestComponent;
