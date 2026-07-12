import { useState, useEffect } from 'react';
import { fetchVehicleTypes } from './api/tariffApi';
import RentForm from './components/RentForm';
import DayTourForm from './components/DayTourForm';
import LongTourForm from './components/LongTourForm';

export default function App() {

  const TABS = [
    { id: 'rent', label: 'Rent' },
    { id: 'day-tour', label: 'Day Tour Hire' },
    { id: 'long-tour', label: 'Long Tour Hire' },
];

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

  return (
    <div className="max-w-2xl mx-auto px-5 pb-16 font-sans">
      <header className='pt-12 pb-7 border-b-[3px] border-emerald-900'>
        <h1 className='font-serif text-3xl font-bold text-emerald-900'>DriveX</h1>
        <p className="text-gray-500 text-sm uppercase tracking-wide">Vehicle Tariff Calculator</p>
      </header>

      <nav className= "flex gap-1 mt-6 mb-7 border-b border-gray-300">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`px-4 py-3 font-semibold text-sm border-b-[3px] -mb-px transition-colors ${tab.id === activeTab ? 'text-emerald-900 border-amber-500': 'text-gray-500 border-transparent hover:text-emerald-900'}`}
            onClick={() => setActiveTab(tab.id)}> {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {loadError && (
          <div className="error-banner">
               Could not load vehicle types: {loadError}. Is the backend running on port 4000?
          </div>
        )}

        {loading && <p>Loading vehicle types...</p>}

        {!loading && !loadError && activeTab === 'rent' && (
            <RentForm vehicleTypes={vehicleTypes} />
        )}
        {!loading && !loadError && activeTab === 'day-tour' && (
            <DayTourForm vehicleTypes={vehicleTypes} />
        )}
        {!loading && !loadError && activeTab === 'long-tour' && (
            <LongTourForm vehicleTypes={vehicleTypes} />
        )}

      </main>

    </div>
  );

}