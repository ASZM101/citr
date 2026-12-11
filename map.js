/*** MAP ***/

// Bkgd (WIP: update markers)
var  bounds = [[0,0], [1000,1000]];
const map = L.map('map', {
    crs: L.CRS.Simple, // REMINDER: CRS.Simple coordinates are in [y,x] format (L.latLng is opposite order from typical coordinates)
    minZoom: 0,
    maxZoom: 1.5
});
map.fitBounds(bounds);

// Information for each map marker
const markers = {
    hat: {
        location: [700, 200],
        icon: L.icon({
            iconUrl: 'assets/img/hat.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: "Red Hunting Hat",
        hook: "“This is a people shooting hat,” I said. “I shoot people in this hat” (chapter 3).",
        description: "Bought in New York for a dollar after losing the fencing foils, this red hunting hat represents Holden's search for identity and a protective shield against people he views as phony. It matters because Holden shifts how and when he wears it depending on how exposed or self-conscious he feels. Giving the hat to Phoebe at the end shows he is willing to let go of his own defense to protect her in the rain.",
        marker: null
    },
    mitt: {
        location: [800, 500],
        icon: L.icon({
            iconUrl: 'assets/img/mitt.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: "Allie's Baseball Mitt",
        hook: "“My brother Allie had this left-handed fielder's mitt. He was left-handed. The thing that was descriptive about it, though, was that he had poems written all over the fingers and the pocket and everywhere. In green ink” (chapter 5).",
        description: "Covered in poems written in green ink, Allie's mitt represents Holden's love for his late brother and his longing for pure, unspoiled goodness. It is important because Holden uses it as the subject of Stradlater's composition instead of writing about a room or house, showing what truly occupies his mind. This choice reveals that Holden's anger and detachment are rooted in deep grief over Allie's death.",
        marker: null
    },
    record: {
        location: [700, 800],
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
        location: [400, 100],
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
        location: [400, 900],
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
        location: [200, 500],
        icon: L.icon({
            iconUrl: 'assets/img/horse.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Central Park Lagoon Ducks',
        hook: 'Looking for some fun?',
        description: 'Explore some of the parks and shopping centers to visit'
    }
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