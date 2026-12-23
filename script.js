const postContainer = document.getElementById("post-container");

function displayPosts() {

  const sortedPosts = [...posts].sort((a, b) =>
    new Date(b.date) - new Date(a.date)
  );

  postContainer.innerHTML = "";

  sortedPosts.forEach(post => {

    const article = document.createElement("article");
    article.className = "post";

    const date = document.createElement("p");
    date.className = "post-date";
    date.textContent = new Date(post.date + "T12:00:00")
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });

    article.appendChild(date);

    if (post.type === "video") {
      const video = document.createElement("iframe");
      video.src = post.embed;
      video.className = "post-video";
      video.title = "Embedded video";
      video.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      video.allowFullscreen = true;

      article.appendChild(video);
    }

    if (post.type === "photograph") {
      const image = document.createElement("img");
      image.src = post.image;
      image.alt = post.description;
      image.className = "post-image";

      article.appendChild(image);
    }

    const caption = document.createElement("div");
    caption.className = "lower-third";
    caption.textContent = post.description;

    article.appendChild(caption);

    postContainer.appendChild(article);

  });
}

displayPosts();

document.getElementById("year").textContent =
  new Date().getFullYear();

const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

document.getElementById("tagline").textContent =
  taglines[Math.floor(Math.random() * taglines.length)];
