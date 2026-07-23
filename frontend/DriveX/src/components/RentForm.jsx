import { useState, useEffect } from 'react';
import { calculateRent } from '../api/tariffApi.js';
import { getDrivingDistance } from '../api/routingApi.js';
import LocationPicker from './LocationPicker.jsx';
import BreakdownResult from '../components/BreakdownResult.jsx';
import Error from './Error.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function RentForm({vehicleTypes}) {
    const { token } = useAuth();
    const [form, setForm] = useState({
        vehicleTypeCode: vehicleTypes[0]?.code || '',
        numOfVehicle: 1,
        days: 1,
        withDriver: false,
        relocationDistanceKm: 0,
        capacity: 1,
    });

    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const [pickupPoint, setPickupPoint] = useState(null);
    const [dropoffPoint, setDropoffPoint] = useState(null);
    const [distanceError, setDistanceError] = useState(null);

    useEffect(() => {
    if (pickupPoint && dropoffPoint) {
        getDrivingDistance(pickupPoint, dropoffPoint)
            .then((km) => {
                setForm((prev) => ({ ...prev, relocationDistanceKm: km.toFixed(1) }));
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
            const data = await calculateRent({
                ...form, 
                pickupLocation: pickupPoint?.displayName,
                dropoffLocation: dropoffPoint?.displayName,
            }, token);
            setResult(data);
        } catch(err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return(
        <div className="bg-white border border-teal-700/10 rounded-xl shadow-sm p-8 max-w-xl mx-auto">
            <h2 className='font-heading text-2xl text-teal-700 mb-1'>Rent Calculate</h2>
            <p className="text-teal-900/60 text-sm mb-6">Rent a vehicle for a period, with or without a driver.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Vehicle Type
                    <select 
                        name='vehicleTypeCode' 
                        value={form.vehicleTypeCode} 
                        onChange={handleChange}
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                        {vehicleTypes.map((v) => (
                            <option key={v.code} value={v.code}>{v.label}</option>
                        ))}
                    </select>
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Number of Vehicle
                    <input 
                        type='number' 
                        name='numOfVehicle' 
                        min='1' value={form.numOfVehicle} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                    </input>
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Number of Days
                    <input 
                        type='number' 
                        name='days' 
                        min='1'value={form.days} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                    </input>
                </label>

                <label className="flex items-center gap-2 text-sm font-medium text-teal-900">
                    <input 
                        type='checkbox' 
                        name='withDriver' 
                        checked={form.withDriver} 
                        onChange={handleChange}
                        className="w-4 h-4 accent-teal-700">
                    </input>
                    Include Driver
                </label>

                <div>
                    <p className="text-sm font-medium text-teal-900 mb-1">
                        Relocation (optional) — only if returning to a different location
                    </p>
                    <LocationPicker
                        pickup={pickupPoint}
                        dropoff={dropoffPoint}
                        onPickupChange={setPickupPoint}
                        onDropoffChange={setDropoffPoint}
                    />
                    {distanceError && <p className="text-red-600 text-sm mt-1">{distanceError}</p>}
                </div>

                {form.relocationDistanceKm > 0 && (
                    <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                        Relocation Distance (km) — calculated automatically
                        <input
                            type='text'
                            value={form.relocationDistanceKm}
                            readOnly
                            className="border border-teal-700/20 rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed"
                        />
                    </label>
                )}

                <label className="flex flex-col gap-1 text-sm font-medium text-teal-900">
                    Party Size
                    <input 
                        type='number' 
                        name='capacity' 
                        min='1' value={form.capacity} 
                        onChange={handleChange} required
                        className="border border-teal-700/20 rounded-md px-3 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-amber-500">
                    </input> 
                </label>

                <button 
                    type='submit' disabled={loading}
                    className="mt-2 bg-teal-700 text-white font-medium rounded-md py-3 hover:bg-teal-500 disabled:bg-teal-700/40 disabled:cursor-not-allowed transition-colors">
                    {loading ? 'Calculating…' : 'Calculate Rent'}
                </button>

            </form>

            <Error message={error} />
            <BreakdownResult result={result} vehicleTypeLabel={result?.vehicleType} />

        </div>
    );


}

