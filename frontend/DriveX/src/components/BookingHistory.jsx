import { useState, useEffect } from 'react';
import { fetchBookingHistory, fetchMyBookings } from '../api/tariffApi.js'; 

const CARD_COLORS = {
    RENT: { label: 'Rent', border: 'border-teal-700', badge: 'bg-teal-700/10 text-teal-700' },
    DAY_TOUR: { label: 'Day Tour', border: 'border-amber-500', badge: 'bg-amber-500/10 text-amber-500' },
    LONG_TOUR: { label: 'Long Tour', border: 'border-rose-500', badge: 'bg-rose-500/10 text-rose-500' }
}

export default function BookingHistory({token, adminView = false}) {
    const [bookings, setBookings] = useState([null]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetcher = adminView ? fetchBookingHistory(token) : fetchMyBookings(token);
        fetcher
            .then(setBookings)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [adminView, token]);

    if(loading) return <p className='text-center text-teal-900/60'>Loading Booking Records...</p>
    if(error) return <p className='text-red-600 text-center'>{error}</p>
    if(bookings.length === 0) return <p className='text-center text-teal-900/60'>No Booking Records Found</p>

    return (
        <div className='flex flex-col gap-3 mx-w-2xl mx-auto'>
            {bookings.map((booking) => {
                const card_style = CARD_COLORS[booking.booking_type] || CARD_COLORS.RENT;
                
                return(
                    <div key={booking.id} className={`bg-white border-l-4 ${card_style.border} border-t border-r border-b border-teal-700/10 rounded-lg shadow-sm p-4 flex justify-between items-center`}>
                        <div>
                            <span className={`inline-block text-sm font-semibold px-2 py-0.5 rounded-full ${card_style.badge}`}>
                                {card_style.label}
                            </span>

                            <p className='font-heading text-teal-900 text-lg mt-1'>{booking.vehicle_label}</p>
                            <p className='text-teal-900/60 text-sm'> Party Size: {booking.party_size} . {new Date(booking.created_at).toLocaleString()} </p>
                        </div>

                        <p className='font-mono font-semibold text-teal-900 text-lg'>
                            Rs. {Number(booking.total).toLocaleString()}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}