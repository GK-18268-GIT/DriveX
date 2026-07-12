import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useState } from 'react';

function ClickHandler({ onMapClick }) {
    useMapEvents({
        click(e) {
            onMapClick(e.latlng);
        },
    });
    return null;
}

export default function MapTest() {
    const kandy = [7.2906, 80.6337];
    const [clickedPoint, setClickedPoint] = useState(null);

    return (
        <div style={{ height: '400px', width: '100%' }}>
            <MapContainer center={kandy} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />
                <ClickHandler onMapClick={setClickedPoint} />
                {clickedPoint && <Marker position={clickedPoint} />}
            </MapContainer>
            {clickedPoint && (
                <p>Clicked at: {clickedPoint.lat.toFixed(4)}, {clickedPoint.lng.toFixed(4)}</p>
            )}
        </div>
    );
}