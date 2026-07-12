

export async function searchLocations(query) {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;

    const res = await fetch(url, {
        headers: {
            'Accept-Language': 'en',
        },
    });

    if(!res.ok) {
        throw new Error('Location search failed');
    }

    const result = await res.json();
    if(result.length === 0) {
        throw new Error('No result found');
    }

    return {
        lat: parseFloat(result[0].lat),
        lng: parseFloat(result[0].lon),
        displayName: result[0].display_name,
    }
 
}