
const posts = [
    {
        title: "Mick Jagger and Andy Warhol",
        date: "2026-12-22",
        image: "mick-jagger-warhol.jpg"
    },

    {
        title: "Neil Young",
        date: "2026-12-20",
        video: "YOUR_VIDEO_LINK"
    }
];

// SORT POSTS: NEWEST TO OLDEST
posts.sort((a, b) => new Date(b.date) - new Date(a.date));
