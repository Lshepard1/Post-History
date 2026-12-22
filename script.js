const stories = [
  {
    title: "Old Man",
    artist: "Neil Young",
    date: "February 23, 1971",
    description: "A live performance of 'Old Man' by Neil Young, recorded at the BBC Radio Theatre.",
    image: "",
    videoId: "An2a1_Do_fc"
  }
];
const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

let taglineIndex = 0;

const taglineElement = document.getElementById("tagline");

setInterval(() => {
  taglineElement.style.opacity = 0;

  setTimeout(() => {
    taglineIndex = (taglineIndex + 1) % taglines.length;
    taglineElement.textContent = taglines[taglineIndex];
    taglineElement.style.opacity = 1;
  }, 500);

}, 5000);



const archive = document.getElementById("archive");

let storyIndex = 0;

function loadStories() {
  for (let i = 0; i < 3; i++) {
    const story = stories[storyIndex % stories.length];

    const article = document.createElement("article");
    article.className = "story";

    if (story.image) {
  const image = document.createElement("img");
  image.src = story.image;
  image.alt = story.title;
  image.loading = "lazy";
  article.appendChild(image);
}

    const date = document.createElement("div");
    date.className = "date";
    date.textContent = story.date;

    const title = document.createElement("h2");
    title.textContent = story.title;

    const description = document.createElement("p");
    description.textContent = story.description;

if (story.videoId) {
  const video = document.createElement("iframe");

  video.src = `https://www.youtube.com/embed/${story.videoId}`;
  video.title = `${story.artist} - ${story.title}`;
  video.width = "100%";
  video.height = "315";
  video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  video.allowFullscreen = true;
  video.loading = "lazy";

  article.appendChild(video);
}
    

    article.append(image, date, title, description);
    archive.appendChild(article);

    storyIndex++;
  }
}

loadStories();



const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    loadStories();
  }
});

observer.observe(document.getElementById("loading"));
