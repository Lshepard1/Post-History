// ======================================
// POST-HISTORY
// ======================================


// TAGLINES - CHANGE ON PAGE REFRESH

const taglines = [
    "Don't be sad that it's over, be glad that it happened.",
    "You may not like it, but this is what peak civilization looked like."
];

const taglineElement = document.getElementById("tagline");

if (taglineElement) {
    const randomIndex = Math.floor(Math.random() * taglines.length);
    taglineElement.textContent = taglines[randomIndex];
}


// ======================================
// POST DATABASE
// ======================================

const posts = [

    {
        title: "The Great Rock 'n' Roll Swindle",
        date: "1980-01-01",
        year: "1980",
        director: "Julian Temple",
        type: "video",
        url: "https://www.youtube.com/embed/sog3TRLPXB0"
    },

    {
        title: "Mick Jagger and Andy Warhol",
        date: "2026-12-22",
        year: "1975",
        type: "image",
        image: "images/mick-jagger-warhol.jpg"
    },

    {
        title: "Neil Young",
        date: "2026-12-20",
        year: "1972",
        type: "video",
        url: "https://www.youtube.com/embed/An2a1_Do_fc"
    }

];


// ======================================
// SORT POSTS: NEWEST TO OLDEST
// ======================================

posts.sort((a, b) => new Date(b.date) - new Date(a.date));


// ======================================
// DISPLAY POSTS
// ======================================

const postContainer = document.getElementById("post-container");

if (postContainer) {

    posts.forEach(post => {

        const article = document.createElement("article");
        article.className = "post";

        // MEDIA

        const media = document.createElement("div");
        media.className = "post-media";

        if (post.type === "image") {

            const image = document.createElement("img");

            image.src = post.image;
            image.alt = post.title;
            image.loading = "lazy";

            media.appendChild(image);

        }

        if (post.type === "video") {

            const video = document.createElement("iframe");

            video.src = post.url;
            video.title = post.title;
            video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            video.allowFullscreen = true;
            video.loading = "lazy";

            media.appendChild(video);

        }

        article.appendChild(media);


        // POST INFORMATION

        const information = document.createElement("div");
        information.className = "post-information";

        const title = document.createElement("h2");
        title.textContent = post.title;

        information.appendChild(title);


        if (post.director) {

            const director = document.createElement("p");

            director.className = "post-director";
            director.textContent = "DIR. BY " + post.director;

            information.appendChild(director);

        }


        const year = document.createElement("p");

        year.className = "post-year";
        year.textContent = post.year;

        information.appendChild(year);

        article.appendChild(information);

        postContainer.appendChild(article);

    });

} else {

    console.error("POST-HISTORY: Post container not found.");

}



A few important de
