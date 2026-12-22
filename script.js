// POST-HISTORY TAGLINES
const taglines = [
  "Don't be sad that it's over, be glad that it happened.",
  "You may not like it, but this is what peak civilization looked like."
];

// Select a random tagline on every page refresh
const taglineElement = document.getElementById("tagline");

if (taglineElement) {
  const randomIndex = Math.floor(Math.random() * taglines.length);
  taglineElement.textContent = taglines[randomIndex];
}


// POST-HISTORY VIDEO ARCHIVE
const stories = [
  {
    artist: "Neil Young",
    title: "Old Man",
    videoId: "An2a1_Do_fc",
    recordingDate: "February 23, 1971",
    location: "BBC Television Theatre",
    city: "Shepherd's Bush, London, England",
    releaseDate: "1972",
    description: "A live BBC television performance."
  }
];


// DISPLAY ARCHIVE ENTRIES
const archive = document.getElementById("video-archive");

if (archive) {
  archive.innerHTML = stories.map(story => `
    <article class="video-container">

      <iframe
        src="https://www.youtube.com/embed/${story.videoId}"
        title="${story.artist} - ${story.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>

      <h2 class="video-title">
        ${story.artist} — ${story.title}
      </h2>

      <p class="video-description">
        ${story.description}
      </p>

      <div class="video-details">

        <div class="detail-item">
          <span>ARTIST</span>
          <p>${story.artist}</p>
        </div>

        <div class="detail-item">
          <span>RECORDED</span>
          <p>${story.recordingDate}</p>
        </div>

        <div class="detail-item">
          <span>LOCATION</span>
          <p>${story.location}</p>
          <p>${story.city}</p>
        </div>

        <div class="detail-item">
          <span>ORIGINAL RELEASE</span>
          <p>${story.releaseDate}</p>
        </div>

      </div>

    </article>
  `).join("");
}



2. Make sur
