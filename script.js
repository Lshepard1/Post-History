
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


// ARCHIVE CONTENT

const stories = [
  {
    date: "ARCHIVE — 1970s",
    title: "A world that no longer exists.",
    description: "Somewhere between memory and history.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1400"
  },
  {
    date: "DIGITAL MEMORY — 1990s",
    title: "Before everything became permanent.",
    description: "Remembering the beginning of the digital age.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400"
  },
  {
    date: "CULTURE — 1980s",
    title: "The beauty of another era.",
    description: "A collection of moments that defined a generation.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400"
  }
];

const archive = document.getElementById("archive");

let storyIndex = 0;

function loadStories() {
  for (let i = 0; i < 3; i++) {
    const story = stories[storyIndex % stories.length];

    const article = document.createElement("article");
    article.className = "story";

    const image = document.createElement("img");
    image.src = story.image;
    image.alt = story.title;
    image.loading = "lazy";

    const date = document.createElement("div");
    date.className = "date";
    date.textContent = story.date;

    const title = document.createElement("h2");
    title.textContent = story.title;

    const description = document.createElement("p");
    description.textContent = story.description;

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