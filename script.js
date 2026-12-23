// ======================================
// POST-HISTORY
// ======================================

// TAGLINES - RANDOM ON PAGE REFRESH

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
// VIDEO ARCHIVE
// ======================================

const posts = [
  {
    type: "video",
    title: "Neil Young",
    artist: "Neil Young",
    year: "1972",
    url: "https://www.youtube.com/watch?v=An2a1_Do_fc"
  },
  {
    type: "image",
    title: "Mick Jagger",
    artist: "Andy Warhol",
    year: "1975",
    image: "images/mick-jagger-warhol.jpg"
  }
];


// ======================================
// DISPLAY ARCHIVE
// ======================================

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

      <div class="date">
        RECORDED ${story.date}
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
          <span>RECORDING DATE</span>
          <p>${story.date}</p>
        </div>

        <div>
          <span>LOCATION</span>
          <p>${story.location}</p>
          <p>${story.city}</p>
        </div>

        <div>
          <span>ORIGINAL RELEASE</span>
          <p>${story.releaseDate}</p>
        </div>

      </div>

    </article>

  `).join("");

}
