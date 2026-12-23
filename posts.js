const posts = [
    {
        title: "The Great Rock 'n' Roll Swindle",
        date: "1980",
        director: "Julian Temple",
        video: "https://www.youtube.com/embed/sog3TRLPXB0"
    },

    {
        title: "Mick Jagger",
        date: "1975",
        artist: "Andy Warhol"
        image: "mick-jagger-warhol.jpg"
    },

    {
        title: "Neil Young Live BBC in Concert ",
        date: "1971",
        video: "https://www.youtube.com/watch?v=OuVIJlSDOs0&list=RDOuVIJlSDOs0&index=1"
    }
];

// SORT POSTS: NEWEST TO OLDEST
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

// DISPLAY POSTS
const postContainer = document.getElementById("posts");

if (postContainer) {
    postContainer.innerHTML = "";

    posts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const title = document.createElement("h2");
        title.textContent = post.title;
        article.appendChild(title);

        if (post.director) {
            const director = document.createElement("p");
            director.textContent = `Dir. by ${post.director}`;
            article.appendChild(director);
        }

        if (post.date) {
            const date = document.createElement("p");
            date.className = "post-date";
            date.textContent = post.date.substring(0, 4);
            article.appendChild(date);
        }

        if (post.image) {
            const image = document.createElement("img");
            image.src = post.image;
            image.alt = post.title;
            article.appendChild(image);
        }

        if (post.video) {
            const video = document.createElement("iframe");
            video.src = post.video;
            video.title = post.title;
            video.width = "100%";
            video.height = "400";
            video.allowFullscreen = true;
            video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            article.appendChild(video);
        }

        postContainer.appendChild(article);
    });
}
