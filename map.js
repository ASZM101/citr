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
        hook: "“This is a people shooting hat,” I said. “I shoot people in this hat” (Salinger 30).",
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
        hook: "“My brother Allie had this left-handed fielder's mitt. He was left-handed. The thing that was descriptive about it, though, was that he had poems written all over the fingers and the pocket and everywhere. In green ink” (Salinger 49).",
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
        hook: "“I dropped old Phoebe's record. It broke—into about fifty pieces. It was in a big envelope and all, but it broke anyway” (Salinger 199).",
        description: "This children's record represents Holden's desire to bring genuine happiness to Phoebe and hold onto innocent moments. Its importance becomes clear when Holden drops it on the sidewalk and it breaks into pieces, yet Phoebe still saves the fragments. It reveals that even when Holden's plans fail, real affection between him and Phoebe endures.",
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
        hook: "“I left all the foils and equipment and stuff on the goddam subway... The whole team ostracized me the whole way back on the train” (Salinger 6).",
        description: "Leaving the fencing team's equipment on the subway represents Holden's detachment from school responsibilities and social expectations. It is important because the team ostracizes him on the ride back, reinforcing his position on the outside of group life. This artifact reveals how Holden repeatedly undermines his own standing before he has to face deeper failure or rejection.",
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
        hook: "“All of a sudden, I decided what I'd really do, I'd get the hell out of Pencey—right that same night and all... I packed these two Gladstones I have” (Salinger 66).",
        description: "Packed quickly when Holden decides to leave Pencey early, his suitcase represents his urge to escape rather than confront problems. It matters because he hauls his bags from Pencey to Penn Station, the Edmont Hotel, and Grand Central without a real plan for what comes next. It reveals Holden's rootlessness and how heavy his emotional burden feels as he tries to start over on his own.",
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
        hook: "“By any chance, do you happen to know where they go, the ducks, when it gets all frozen over?” (Salinger 78).",
        description: "The frozen lagoon represents Holden's anxiety about winter, change, and what happens to vulnerable things when the environment turns harsh. It is important because Holden repeatedly asks about the ducks, wondering whether they fly south or someone takes them away, even though cab drivers brush him off. This reveals that Holden is really asking how he can survive and find safety when everything around him feels cold and uncertain.",
        marker: null
    },
    horse: {
        location: [200, 500],
        icon: L.icon({
            iconUrl: 'assets/img/horse.png',
            iconAnchor: [100, 100],
            popupAnchor: [0, -100]
        }),
        title: 'Carousel Horse',
        hook: "“The thing with kids is, if they want to grab the gold ring, you have to let them do it, and not say anything. If they fall off they fall off, but it's bad if you say anything to them” (Salinger 273-274).",
        description: "The carousel represents the cycle of childhood, play, and moving forward without trying to freeze time in a glass case. It matters because watching Phoebe ride in the rain marks a turning point where Holden stops running and lets her take risks. It reveals Holden's beginning acceptance that growing up cannot be stopped."
    }
};

Object.keys(markers).forEach(mName => {
    const m = markers[mName];
    m.marker = L.marker(m.location, {icon: m.icon}).addTo(map);
    m.marker.bindPopup(`
        <div class="popup">
            <h3>${m.title}</h3>
            <p class="center"><i>${m.hook}</i></p>
            <p class="center">${m.description}</p>
        </div>
    `);
});

markers.info.marker.on('click', function(e) {
    markers.info.marker.openPopup();
});
map.setView([575, 500], 0.5);
markers.info.marker.fire('click');