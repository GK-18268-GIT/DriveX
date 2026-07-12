import { useState, useEffect } from 'react';
import { fetchPackagesForVehicleType, calculateLongTourHire } from '../api/tariffApi';
import { getDrivingDistance } from '../api/routingApi';
import BreakdownResult from './BreakdownResult';
import Error from './Error';
import LocationPicker from './LocationPicker';

export default function LongTourForm({vehicleTypes}) {
    const [vehicleTypeCode, setVehicleTypeCode] = useState(vehicleTypes[0]?.code || '');
    const [packages, setPackages] = useState([]);

    const [pickupPoint, setPickupPoint] = useState(null);
    const [dropoffPoint, setDropoffPoint] = useState(null);
    const [distanceError, setDistanceError] = useState(null);

    const [form, setForm] = useState({
        packageName: '',
        days: 1,
        totalTravelDistance: 0,
        totalTravelHours: 0,
        capacity: 1,
    });

    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    fetchPackagesForVehicleType(vehicleTypeCode)
        .then((data) => {
            setPackages(data);
            setForm((prev) => ({ 
                ...prev, 
                packageName: data[0]?.package_name || '' }));
        })
        .catch((err) => setError(err.message));
    }, [vehicleTypeCode]);

    useEffect(() => {
        if(pickupPoint && dropoffPoint) {
            getDrivingDistance(pickupPoint, dropoffPoint)
                .then((km) => {
                    setForm((prev) => ({
                        ...prev, totalTravelDistance: km.toFixed(1) 
                    }));
                    setDistanceError(null);
                })

                .catch((err) => setDistanceError(err.message));
        }
    }, [pickupPoint, dropoffPoint]);

    function handleChange(e) {
            const { name, value, type, checked } = e.target;
            setForm((preview) => ({
                ...preview,
                [name]: type === 'checkbox' ? checked : value,
            }));
        }
    
    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setResult(null);
        setLoading(true);

        try{
            const data = await calculateLongTourHire({
                vehicleTypeCode,
                ...form,
                pickupLocation: pickupPoint?.displayName,
                dropoffLocation: dropoffPoint?.displayName,
});
            setResult(data);
        } catch(err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-white border border-teal-700/10 rounded-xl shadow-sm p-8 max-w-xl mx-auto">
            <h2 className='font-heading text-2xl text-teal-700 mb-1'>Long Tour Hire</h2>
            <p className="text-teal-900/60 text-sm mb-6">Multi-day hire with a package; extra distance and waiting time are charged separately.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Vehicle Type
                    <select value={vehicleTypeCode} onChange={(e =>
                        setVehicleTypeCode(e.target.value))}
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                            {vehicleTypes.map((v) => (
                                <option key={v.code} value={v.code}>{v.label}</option>
                            ))}
                    </select>
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Packages
                    <select name='packageName' value={form.packageName} onChange={handleChange}
                    className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 
                    focus:ring-amber-500">
                            {packages.map((p) => (
                                <option key={p.package_name} value={p.package_name}>
                                    {p.package_name} (up to {p.max_km}km / {p.max_hours}hrs)
                                </option>
                            ))}
                    </select>
                </label>

                <div>
                    <p className="text-sm font-medium text-teal-900 mb-1">Pickup &amp; Drop-off</p>
                    <LocationPicker
                        pickup={pickupPoint}
                        dropoff={dropoffPoint}
                        onPickupChange={setPickupPoint}
                        onDropoffChange={setDropoffPoint}
                    />
                    {distanceError && <p className="text-red-600 text-sm mt-1">{distanceError}</p>}
                </div>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Distance Travelled (km) — calculated automatically
                    <input
                        type='text'
                        name='travelledDistance'
                        value={form.totalTravelDistance || ''}
                        readOnly
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Total Hours Taken
                    <input 
                        type='number' 
                        name='totalTravelHours' 
                        min='0' 
                        value={form.totalTravelHours} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 
                        focus:ring-amber-500">
                    </input>
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Number of Days
                    <input 
                        type='number' 
                        name='days' 
                        value={form.days} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                    </input>
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Party Size
                    <input 
                        type='number' 
                        name='capacity' 
                        value={form.capacity} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 
                        focus:ring-amber-500">
                    </input>
                </label>

                <button type='submit' disabled={loading || !form.packageName || !form.totalTravelDistance}
                className="mt-2 bg-teal-700 text-white font-medium rounded-md py-3 hover:bg-teal-500 disabled:bg-teal-700/40 disabled:cursor-not-allowed transition-colors">
                    {loading ? 'Calculating...' : 'Calculate Long Tour Hire'}
                </button>

            </form>

            <Error message={error} />
            <BreakdownResult result={result} vehicleTypeLabel={result?.vehicleType} />

        </div>
    )

}