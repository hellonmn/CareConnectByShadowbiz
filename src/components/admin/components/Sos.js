import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Sos(props) {
    const [isHolding, setIsHolding] = useState(false);
    const [progress, setProgress] = useState(0);
    const [activated, setActivated] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [error, setError] = useState(null);
    const timerRef = useRef(null);
    const intervalRef = useRef(null);

    const [location, setLocation] = useState("");

    const getAddress = async (lat, lng) => {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
    
        try {
            const response = await axios.get(url); 
            if (response.data && response.data.display_name) {
                setLocation(response.data.display_name);
            } else {
                setLocation("Address not found");
            }
            console.log(location);
        } catch (error) {
            console.error("Error fetching address:", error);
            setLocation("Error fetching address");
        }
    };
    

    const storeInDb = async () => {
        if (!navigator.geolocation) {
            console.error("Geolocation is not supported by this browser.");
            return;
        }
    
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
    
                
                await getAddress(lat, lng);
    
                const userData = {
                    timestamp: new Date().toISOString(),
                    latitude: lat,
                    longitude: lng,
                    emergency_contacts_notified: true,
                    location: location, 
                };
    
                try {
                    const response = await fetch(`https://1zzrmhnj-5000.inc1.devtunnels.ms/api/sos/store`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "auth-token": props.authToken,
                        },
                        body: JSON.stringify(userData),
                    });
    
                    if (response.ok) {
                        const result = await response.json();
                        const savedSosId = result._id;
                        console.log("SOS ID:", savedSosId);
                        sendEmergencyAlert(savedSosId);
                    } else {
                        const errorData = await response.json();
                        console.error("Server Error:", errorData.errors || errorData.message);
                    }
                } catch (error) {
                    console.error("Error:", error);
                }
            },
            (error) => {
                console.error("Geolocation Error:", error.message);
            }
        );
    };
    


    const sendEmergencyAlert = async (savedSosId) => {
        const url = "https://studio.twilio.com/v2/Flows/FW8c31d47f2bb4217586c5f634da8b0f20/Executions";

        const auth = btoa("AC8bad6559d78049454a0527a7fff3c45e:dbeb46d2f1718b123ce9a6a5483b80f8");

        const data = new URLSearchParams({
            To: "+917073197237",
            From: "+13512000815",
            Parameters: JSON.stringify({
                sosId: savedSosId
            }),
        });

        try {
            await axios.post(url, data, {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Authorization: `Basic ${auth}`,
                },
            });

            setActivated(true);

        } catch (err) {
            setError("Failed to send emergency alert. Please try again.");
            setShowDialog(true);
        }
    };


    const handleMouseDown = () => {
        setIsHolding(true);
        setProgress(0);

        let startTime = Date.now();
        intervalRef.current = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            const newProgress = Math.min((elapsedTime / 5000) * 100, 100);
            setProgress(newProgress);

            if (newProgress >= 100) {
                clearInterval(intervalRef.current);
                setShowDialog(true);
                storeInDb();
            }
        }, 100);
    };

    const handleMouseUp = () => {
        clearInterval(intervalRef.current);
        setProgress(0);
        setIsHolding(false);
    };

    const closeDialog = () => {
        setShowDialog(false);
        setActivated(false);
        setError(null);
    };

    useEffect(() => {
        return () => {
            clearInterval(intervalRef.current);
            clearTimeout(timerRef.current);
        };
    }, []);

    return (
        <>
            <div className="fixed right-5 bottom-20 z-10 flex flex-col items-center" style={{ bottom: "100px" }}>
                <div className="relative">

                    <svg
                        className={`absolute inset-0 transition-all duration-200 ease-in-out ${isHolding ? 'w-24 h-24 -ml-3 -mt-3' : 'w-14 h-14 -ml-1 -mt-1'}`}
                        viewBox="0 0 100 100"
                    >
                        <circle className="text-gray-300" strokeWidth="6" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                        <circle
                            className="text-red-500 transition-all duration-200 ease-in-out"
                            strokeWidth="6"
                            stroke="currentColor"
                            fill="transparent"
                            r="45"
                            cx="50"
                            cy="50"
                            strokeDasharray="283"
                            strokeDashoffset={283 - (283 * progress) / 100}
                            strokeLinecap="round"
                        />
                    </svg>

                    <button
                        className={`rounded-full ${activated ? 'bg-green-500 animate-pulse' : 'bg-red-500'} 
                        shadow-xl shadow-gray-900 flex items-center justify-center 
                        transition-all duration-200 ease-in-out 
                        ${isHolding ? 'scale-150 w-24 h-24' : 'scale-100 w-12 h-12'}`}
                        onMouseDown={handleMouseDown}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleMouseDown}
                        onTouchEnd={handleMouseUp}
                    >
                        {activated ? (
                            <span className="text-white text-xs font-bold">SENT</span>
                        ) : (
                            <lord-icon
                                src="https://cdn.lordicon.com/vihyezfv.json"
                                trigger="hover"
                                colors="primary:#fff"
                                style={{
                                    width: isHolding ? "50px" : "30px",
                                    height: isHolding ? "50px" : "30px",
                                }}
                            />
                        )}
                    </button>
                </div>
            </div>

            {showDialog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full mx-4">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                {error ? (
                                    <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                ) : (
                                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                )}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-2">
                                {error ? "Error Sending Alert" : "Emergency Alert Sent"}
                            </h2>
                            <p className="text-gray-600 text-center mb-6">
                                {error ? error : "Your emergency alert has been successfully transmitted. Help is on the way."}
                            </p>

                            <div className="w-full bg-gray-200 rounded-full h-2 mb-6 overflow-hidden">
                                <div className={`h-2 rounded-full ${error ? "bg-red-500" : "bg-green-500"} w-0 animate-progressFill`}></div>
                            </div>

                            <div className="flex space-x-4 w-full">
                                <button onClick={closeDialog} className="w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-full">
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes progressFill {
                    from {
                        width: 0%;
                    }
                    to {
                        width: 100%;
                    }
                }
                .animate-progressFill {
                    animation: progressFill 2.5s ease-in-out forwards;
                }
            `}</style>
        </>
    );
}
