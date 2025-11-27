async function fetchData() {
    try {
        // Ambil lokasi pengguna berdasarkan IP
        const locationResponse = await fetch('http://ip-api.com/json?fields=countryCode,city,lat,lon&lang=de');
        const locationData = await locationResponse.json();
        const { city, lat, lon } = locationData;
        const placeName = city;

        // Siapkan API Wikipedia & Weather
        const wikipediaAPI = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(placeName)}`;
        const weatherAPI = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=27951423d0ffd50b331c0a8f5b0de991`;

        // Jalankan API Wikipedia & Weather secara paralel
        const [wikiResponse, weatherResponse] = await Promise.all([
            fetch(wikipediaAPI).then(res => res.json()),
            fetch(weatherAPI).then(res => res.json())
        ]);

        // Return hasil
        return {
            place: placeName,
            weather: weatherResponse,
            wikipedia: wikiResponse
        };

    } catch (error) {
        console.error('Terjadi kesalahan:', error);
        return null;
    }
}
