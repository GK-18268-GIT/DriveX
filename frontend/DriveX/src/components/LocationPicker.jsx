import { MapContainer, TileLayer, CircleMarker, useMap } from 'react-leaflet';
import { useState } from 'react';
import { useEffect} from 'react';
import { searchLocations } from '../api/geocodingApi';

function MapView({ pickup, dropoff}) {
    const map = useMap();

    useEffect(() => {
        if(pickup && dropoff) {
            map.fitBounds([[pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]], { padding: [40, 40]})
        } else if(pickup) {
            map.setView([pickup.lat, pickup.lng], 12);
        } else if(dropoff) {
            map.setView([dropoff.lat, dropoff.lng], 12);
        }
    }, [pickup, dropoff, map]);

    return null;

}

export default function LocationPicker({ pickup, dropoff, onPickupChange, onDropoffChange}) {
    const [pickupText, setPickupText] = useState('');
    const [dropoffText, setDropoffText] = useState('');
    const [searchError, setSearchError] = useState(null);
    const Kandy = [7.2906, 80.6337];

    async function handlePickupSearch() {
        setSearchError(null);
        try{
            const result = await searchLocations(pickupText);
            onPickupChange(result);
        } catch(err) {
            setSearchError(err.message);
        }
    }

    async function handleDropoffSearch() {
        setSearchError(null);
        try{
            const result = await searchLocations(dropoffText);
            onDropoffChange(result);
        } catch(err) {
            setSearchError(err.message);
        }
    }

    return (
        <div>
            <div className="flex gap-2 mb-2">
                <input
                    type="text"
                    placeholder="Pickup location"
                    value={pickupText}
                    onChange={(e) => setPickupText(e.target.value)}
                />
                <button type="button" onClick={handlePickupSearch}>Set Pickup</button>
            </div>

            <div className="flex gap-2 mb-2">
                <input
                    type="text"
                    placeholder="Drop-off location"
                    value={dropoffText}
                    onChange={(e) => setDropoffText(e.target.value)}
                />
                <button type="button" onClick={handleDropoffSearch}>Set Drop-off</button>
            </div>

            {searchError && <p className="text-red-600 text-sm">{searchError}</p>}

            <div style={{ height: '450px', width: '100%' }}>
                <MapContainer center={Kandy} zoom={9} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; OpenStreetMap contributors'
                    />

                    <MapView pickup={pickup} dropoff={dropoff} />

                    {pickup && (
                        <CircleMarker center={[pickup.lat, pickup.lng]} radius={8} pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.8 }} />
                    )}
                    {dropoff && (
                        <CircleMarker center={[dropoff.lat, dropoff.lng]} radius={8} pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.8 }} />
                    )}
                </MapContainer>
            </div>
        </div>
    );
}