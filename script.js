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

const stories = [
  {
    title: "Old Man",
    artist: "Neil Young",
    date: "February 23, 1971",
    location: "BBC Radio Theatre",
    city: "London, England",
    releaseDate: "1972",
    description: "A live performance of Old Man by Neil Young.",
    videoId: "An2a1_Do_fc"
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
