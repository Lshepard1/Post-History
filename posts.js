
const posts = [
{
    title: "The Great Rock 'n' Roll Swindle",
    date: "1980",
    director: "Julian Temple",
    video: "https://www.youtube.com/embed/sog3TRLPXB0"
},
    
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
