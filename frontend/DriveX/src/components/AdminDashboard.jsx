import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookingHistory from './BookingHistory';

export default function AdminDashboard() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login', { replace: true });
    }

    return (
        <div className="max-w-3xl mx-auto px-5 pb-16 font-sans">
            <header className="pt-8 pb-6 border-b-[3px] border-teal-700 flex justify-between items-end">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-teal-700">DriveX</h1>
                    <p className="text-gray-500 text-sm uppercase tracking-wide">Admin Dashboard</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-teal-900">{user?.username}</p>
                    <p className="text-xs text-amber-600 font-semibold uppercase">Admin</p>
                    <button
                        onClick={handleLogout}
                        className="text-sm text-red-600 hover:underline"
                    >
                        Sign out
                    </button>
                </div>
            </header>

            <main className="mt-8">
                <h2 className="font-heading text-xl text-teal-700 mb-4">All Bookings</h2>
                <BookingHistory token={token} adminView={true}/>
            </main>
        </div>
    );
}