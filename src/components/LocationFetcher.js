import { useState } from "react";
import axios from "axios";

function LocationFetcher() {
    const [location, setLocation] = useState("");

    const getAddress = async (lat, lng) => {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;

        try {
            const response = await axios.get(url, {
                headers: { "User-Agent": "Shadowbiz" }, // Required by Nominatim
            });
            if (response.data && response.data.display_name) {
                setLocation(response.data.display_name);
            } else {
                setLocation("Address not found");
            }
        } catch (error) {
            console.error("Error fetching address:", error);
            setLocation("Error fetching address");
        }
    };

    return (
        <div>
            <button onClick={() => getAddress(26.835887895960727, 75.65028997066585)}>
                Get Location
            </button>
            <p>{location}</p>
        </div>
    );
}

export default LocationFetcher;
