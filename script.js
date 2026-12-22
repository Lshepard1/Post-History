const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

// Random tagline on page refresh
const taglineElement = document.getElementById("tagline");

if (taglineElement) {
  const randomIndex = Math.floor(Math.random() * taglines.length);
  taglineElement.textContent = taglines[randomIndex];
}

// POST-HISTORY ARCHIVE
const stories = [
  {
    title: "Old Man",
    artist: "Neil Young",
    videoId: "An2a1_Do_fc",
    recordingDate: "February 23, 1971",
    location: "BBC Television Theatre",
    city: "Shepherd's Bush, London, England",
    releaseDate: "1972",
    description: "A live BBC In Concert performance."
  }
];

// IMPORTANT: Your HTML uses id="archive"
const archive = document.getElementById("archive");

if (archive) {
  archive.innerHTML = stories.map(story => `
    <article class="story">

      <div class="video-frame">
        <iframe
          src="https://www.youtube.com/embed/${story.videoId}"
          title="${story.artist} - ${story.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      </div>

      <h2>${story.artist} — ${story.title}</h2>

      <p class="description">
        ${story.description}
      </p>

      <div class="video-details">

        <div>
          <span>ARTIST</span>
          <p>${story.artist}</p>
        </div>

        <div>
          <span>RECORDED</span>
          <p>${story.recordingDate}</p>
        </div>

        <div>
          <span>LOCATION</span>
          <p>${story.location}</p>
          <p>${story.city}</p>
        </div>

        <div>
          <span>RELEASED</span>
          <p>${story.releaseDate}</p>
        </div>

      </div>

    </article>
  `).join("");
}
