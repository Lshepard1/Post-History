
/* ROTATING TAGLINES */

const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

const taglineElement = document.getElementById("tagline");

if (taglineElement) {
  const randomIndex = Math.floor(Math.random() * taglines.length);
  taglineElement.textContent = taglines[randomIndex];
}


/* POST HISTORY ARCHIVE */

const container = document.getElementById("post-container");

if (container && typeof posts !== "undefined") {

  posts.forEach(post => {

    const article = document.createElement("article");
    article.className = "post";

    // TITLE

    const title = document.createElement("h2");
    title.className = "post-title";
    title.textContent = post.title;

    article.appendChild(title);

    // DATE

    const date = document.createElement("p");
    date.className = "post-date";
    date.textContent = post.date;

    article.appendChild(date);


    // YOUTUBE VIDEO

    if (post.type === "video") {

      const video = document.createElement("iframe");

      video.className = "post-video";
      video.src = post.embed;
      video.title = post.title;
      video.loading = "lazy";

      video.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

      video.allowFullscreen = true;

      article.appendChild(video);
    }


    // PHOTOGRAPH

    if (post.type === "photograph") {

      const image = document.createElement("img");

      image.className = "post-image";
      image.src = post.image;
      image.alt = post.title;
      image.loading = "lazy";

      image.onerror = function () {
        console.error("Could not load image:", post.image);
      };

      article.appendChild(image);
    }


    // DESCRIPTION

    if (post.description) {

      const description = document.createElement("p");

      description.className = "post-description";
      description.textContent = post.description;

      article.appendChild(description);
    }


    // ADD POST TO ARCHIVE

    container.appendChild(article);

  });

}
