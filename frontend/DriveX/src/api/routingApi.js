

export async function getDrivingDistance(pointA, pointB) {
    const url = `https://router.project-osrm.org/route/v1/driving/${pointA.lng},${pointA.lat};${pointB.lng},${pointB.lat}?overview=false`;

    const res = await fetch(url);
    if(!res.ok) {
        throw new Error('Failed to fetch driving distance');
    }

    const data = await res.json();
    if(!data.routes || data.routes.length === 0) {
        throw new Error('No route found');
    }

    const distanceM = data.routes[0].distance;
    return distanceM/1000;

}

