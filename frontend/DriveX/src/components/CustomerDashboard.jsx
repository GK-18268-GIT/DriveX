import { useEffect, useState } from 'react';
import { fetchVehicleTypes } from '../api/tariffApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import RentForm from './RentForm.jsx';
import LongTourForm from './LongTourForm.jsx';
import DayTourForm from './DayTourForm.jsx';
import BookingHistory from './BookingHistory.jsx';

const TABS = [
    { id: 'rent', label: 'Rent' },
    { id: 'day-tour', label: 'Day Tour Hire' },
    { id: 'long-tour', label: 'Long Tour Hire' },
    { id: 'history', label: 'My Booking' },
];

export default function CustomerDashboard() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [activeTab, setActiveTab] = useState('rent');
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(null);

    useEffect(() => {
        fetchVehicleTypes()
            .then(setVehicleTypes)
            .catch((err) => setLoadError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function handleLogout() {
        logout();
        navigate('/login', { replace: true });
    }

    return (
        <div className="max-w-2xl mx-auto px-5 pb-16 font-sans">
            <header className="pt-8 pb-6 border-b-[3px] border-teal-700 flex justify-between items-end">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-teal-700">DriveX</h1>
                    <p className="text-gray-500 text-sm uppercase tracking-wide">Vehicle Tariff Calculator</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-teal-900">{user?.username}</p>
                    <button
                        onClick={handleLogout}
                        className="text-sm text-red-600 hover:underline"
                    >
                        Sign out
                    </button>
                </div>
            </header>

            <nav className="flex gap-1 mt-6 mb-7 border-b border-gray-300">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-3 font-semibold text-sm border-b-[3px] -mb-px transition-colors ${
                            tab.id === activeTab
                                ? 'text-teal-700 border-amber-500'
                                : 'text-gray-500 border-transparent hover:text-teal-700'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>

            <main>
                {loadError && (
                    <p className="text-red-600 text-sm">
                        Could not load vehicle types: {loadError}
                    </p>
                )}
                {loading && <p className="text-teal-900/60">Loading...</p>}

                {!loading && !loadError && activeTab === 'rent' && <RentForm vehicleTypes={vehicleTypes} />}
                {!loading && !loadError && activeTab === 'day-tour' && <DayTourForm vehicleTypes={vehicleTypes} />}
                {!loading && !loadError && activeTab === 'long-tour' && <LongTourForm vehicleTypes={vehicleTypes} />}
                {!loading && !loadError && activeTab === 'history' && <BookingHistory token={token} />}
            </main>
        </div>
    );
}
