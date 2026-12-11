/*** MAP ***/

// Bkgd (WIP: update markers)
var  bounds = [[0,0], [1000,1000]];
const map = L.map('map', {
    crs: L.CRS.Simple, // REMINDER: CRS.Simple coordinates are in [y,x] format (L.latLng is opposite order from typical coordinates)
    minZoom: 0,
    maxZoom: 1.5,
    maxBounds: bounds, // Prevents user from navigating outside grass
    maxBoundsViscosity: 1.0 // Re-enforces maxBounds
});
map.fitBounds(bounds);

// Information for each map marker
const markers = {
    hat: {
        location: [700, 300],
        icon: L.icon({
            iconUrl: 'assets/img/hat.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Red Hunting Hat',
        hook: 'Like local vendors?',
        description: 'Find local small businesses and learn how to start your own',
        marker: null
    },
    mitt: {
        location: [700, 500],
        icon: L.icon({
            iconUrl: 'assets/img/mitt.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: "Allie's Baseball Mitt",
        hook: 'Looking for culture?',
        description: 'Explore ethnic markets, worship places, and more',
        marker: null
    },
    record: {
        location: [700, 700],
        icon: L.icon({
            iconUrl: 'assets/img/record.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Shattered Record',
        hook: 'Want to learn?',
        description: 'Find educational resources for both students and adults',
        marker: null
    },
    swords: {
        location: [500, 300],
        icon: L.icon({
            iconUrl: 'assets/img/swords.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Pencey Prep Fencing Gear',
        hook: 'Immigrated to the US?',
        description: 'Find resources to help you settle into the community',
        marker: null
    },
    suitcase: {
        location: [500, 500],
        icon: L.icon({
            iconUrl: 'assets/img/suitcase.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -50]
        }),
        title: 'Gladstones',
        hook: 'Welcome to Katy!',
        description: 'Learn more about the resources in Katy by moving around the map',
        marker: null
    },
    duck: {
        location: [500, 700],
        icon: L.icon({
            iconUrl: 'assets/img/duck.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Central Park Lagoon Ducks',
        hook: 'Looking for medical assistance?',
        description: 'Find resources for chronic disease support and addiction recovery',
        marker: null
    },
    horse: {
        location: [300, 500],
        icon: L.icon({
            iconUrl: 'assets/img/horse.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Central Park Lagoon Ducks',
        hook: 'Looking for some fun?',
        description: 'Explore some of the parks and shopping centers to visit'
    }
    // horse: {
    //     location: [300, 500],
    //     icon: L.icon({
    //         iconUrl: 'assets/img/horse.png',
    //         iconAnchor: [100, 100],
    //         popupAnchor: [0, -100]
    //     }),
    //     title: 'Central Park Lagoon Ducks',
    //     hook: 'Looking for some fun?',
    //     description: 'Explore some of the parks and shopping centers to visit'
    // }
    // residences: {
    //     location: [300, 500],
    //     icon: L.icon({
    //         iconUrl: 'assets/img/residences.png',
    //         iconAnchor: [100, 100],
    //         popupAnchor: [0, -100]
    //     }),
    //     title: 'Residences',
    //     hook: 'Looking for a place to live?',
    //     description: 'Check out some of the apartment complexes and neighborhoods in the area'
    // },
    // volunteer: {
    //     location: [300, 700],
    //     icon: L.icon({
    //         iconUrl: 'assets/img/volunteer.png',
    //         iconAnchor: [100, 100],
    //         popupAnchor: [0, -100]
    //     }),
    //     title: 'Volunteer',
    //     hook: 'Want to help others?',
    //     description: 'Explore a variety of places where you can volunteer'
    // }
};

Object.keys(markers).forEach(mName => {
    const m = markers[mName];
    m.marker = L.marker(m.location, {icon: m.icon}).addTo(map);
    if (mName != "info") {
        m.marker.bindPopup(`
            <div class="popup">
                <h3>${m.title}</h3>
                <i>${m.hook}</i>
                <p class="center">${m.description}</p>
                <a href="${mName}.html" target="_blank"><button>View Resources</button></a>
            </div>
        `);
    }
    else {
        m.marker.bindPopup(`
            <div class="popup">
                <h3>${m.title}</h3>
                <i>${m.hook}</i>
                <p class="center">${m.description}</p>
            </div>
        `); // <a href="index.html" target="_blank"><button>Return to Home</button></a>
    }
});

markers.info.marker.on('click', function(e) {
    markers.info.marker.openPopup();
});
map.setView([575, 500], 0.5);
markers.info.marker.fire('click');