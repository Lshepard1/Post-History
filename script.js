
const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

const taglineElement = document.getElementById("tagline");

// Select one tagline when the page loads
const randomIndex = Math.floor(Math.random() * taglines.length);

taglineElement.textContent = taglines[randomIndex];
}


// 2. ARCHIVE — your cultural collection

const stories = [
  {
    title: "Old Man",
    artist: "Neil Young",
    date: "February 23, 1971",
    description:
      "Neil Young performs 'Old Man' live for the BBC at Television Theatre in Shepherd's Bush, London. A performance from an earlier era, preserved on film.",
    videoId: "An2a1_Do_fc",
    source: "https://www.youtube.com/watch?v=An2a1_Do_fc"
  }

  // Add future posts here, separated by commas.
];


// 3. DISPLAY POSTS

const archive = document.getElementById("archive");

function createPost(story) {

  const article = document.createElement("article");
  article.className = "story";

  // Image, if the post has one

  if (story.image) {
    const image = document.createElement("img");

    image.src = story.image;
    image.alt = story.title;
    image.loading = "lazy";

    article.appendChild(image);
  }

  // YouTube video, if the post has one

  if (story.videoId) {
    const video = document.createElement("iframe");

    video.src =
      `https://www.youtube.com/embed/${story.videoId}`;

    video.title = `${story.artist} - ${story.title}`;
    video.width = "100%";
    video.height = "500";

    video.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    video.allowFullscreen = true;
    video.loading = "lazy";

    video.style.border = "none";

    article.appendChild(video);
  }

  // Date

  const date = document.createElement("div");
  date.className = "date";
  date.textContent = story.date;

  article.appendChild(date);

  // Title

  const title = document.createElement("h2");
  title.textContent = story.title;

  article.appendChild(title);

  // Artist / creator

  const artist = document.createElement("p");
  artist.className = "artist";
  artist.textContent = story.artist;

  article.appendChild(artist);

  // Description

  const description = document.createElement("p");
  description.textContent = story.description;

  article.appendChild(description);

  // Original source

  if (story.source) {
    const source = document.createElement("a");

    source.href = story.source;
    source.textContent = "SOURCE";
    source.target = "_blank";
    source.rel = "noopener noreferrer";

    article.appendChild(source);
  }

  archive.appendChild(article);
}


// 4. LOAD THE ARCHIVE

if (archive) {
  stories.forEach(createPost);
}
