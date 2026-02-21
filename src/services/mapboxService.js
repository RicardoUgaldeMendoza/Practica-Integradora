import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

let map = null;
let marker = null;

export const initMap = (containerId) => {
    map = new mapboxgl.Map({
        container: containerId, 
        style: 'mapbox://styles/mapbox/dark-v11', 
        center: [-99.1332, 19.4326], 
        zoom: 12,
        attributionControl: false
    });
    
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');
};

export const getCoordinates = async (city) => {
    try {
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(city)}.json?access_token=${mapboxgl.accessToken}&limit=1`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.features && data.features.length > 0) {
            return data.features[0].center; 
        }
        throw new Error("Ciudad no encontrada en el mapa.");
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const flyToLocation = (coords) => {
    if (!map) return;

    map.flyTo({
        center: coords,
        zoom: 14,
        essential: true
    });

    if (marker) marker.remove();

    marker = new mapboxgl.Marker({ color: '#E63946' })
        .setLngLat(coords)
        .addTo(map);
};