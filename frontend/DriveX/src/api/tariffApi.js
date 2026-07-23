
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1";

async function handleFetchResponse(response) {
    const fetchResponse = await response.json();
    if(!response.ok) {
        throw new Error(fetchResponse.error || "Request failed!");
    }

    return fetchResponse;
}

export async function fetchVehicleTypes() {
    const res = await fetch(`${BASE_URL}/vehicle-types`);
    return handleFetchResponse(res);
}

export async function fetchPackagesForVehicleType(vehicleTypeCode) {
    const res = await fetch(`${BASE_URL}/vehicle-types/${vehicleTypeCode}/packages`)
    return handleFetchResponse(res);
}

export async function calculateRent(payload, token) {
    const res = await fetch(`${BASE_URL}/rent`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload)
    });
    return handleFetchResponse(res);
}

export async function calculateDayTourHire(payload, token) {
    const res = await fetch(`${BASE_URL}/hire/day-tour`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
         },
        body: JSON.stringify(payload)
    });

    return handleFetchResponse(res);
}

export async function calculateLongTourHire(payload, token) {
    const res = await fetch(`${BASE_URL}/hire/long-tour`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
         },
        body: JSON.stringify(payload)
    });

    return handleFetchResponse(res);
}

export async function fetchBookingHistory(token) {
    const res = await fetch(`${BASE_URL}/bookingRecords`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });
    return handleFetchResponse(res);
}

export async function loginUser(payload) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    return handleFetchResponse(res);
}

export async function registerUser(payload) {
    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    return handleFetchResponse(res);
}

export async function fetchMyBookings(token) {
    const res = await fetch(`${BASE_URL}/my-bookings`, {
        headers: { 'Authorization': `Bearer ${token}` },
    });
    return handleFetchResponse(res);
}


