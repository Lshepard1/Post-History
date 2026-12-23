/* ======================================
   POST-HISTORY
====================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: #171715;
    color: #e9e6de;
    font-family: 'IBM Plex Mono', monospace;
}


/* ======================================
   MASTHEAD
====================================== */

.masthead {
    min-height: 48vh;
    padding: 45px 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
}

.masthead h1 {
    font-family: 'Syncopate', sans-serif;
    font-size: clamp(36px, 7vw, 76px);
    font-weight: 700;
    letter-spacing: 2px;
}

.tagline {
    font-family: 'IBM Plex Mono', monospace;
    font-size: clamp(15px, 2vw, 20px);
    line-height: 1.7;
    max-width: 750px;
    margin-top: 28px;
    text-align: center;
}


/* ======================================
   ARCHIVE
====================================== */

.archive {
    width: 100%;
    max-width: 1350px;
    margin: 0 auto;
    padding: 30px;
}

.archive-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #49463f;
    padding-bottom: 15px;
    margin-bottom: 75px;
    font-size: 10px;
    letter-spacing: 2px;
    color: #aaa69b;
}


/* ======================================
   POSTS
====================================== */

.post {
    width: 100%;
    margin: 0 auto 105px;
    text-align: center;
}

.post-media {
    width: 100%;
    max-width: 1150px;
    margin: 0 auto;
}

.post-media img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
}

.post-media iframe {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    height: auto;
    border: none;
}


/* ======================================
   POST INFORMATION
====================================== */

.post-information {
    margin-top: 28px;
    text-align: center;
}

.post-information h2 {
    font-family: 'Source Serif 4', serif;
    font-size: clamp(25px, 3vw, 38px);
    font-weight: 400;
    line-height: 1.4;
    margin-bottom: 10px;
}

.post-director {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    letter-spacing: 1px;
    color: #aaa69b;
    margin-top: 10px;
}

.post-year {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    color: #aaa69b;
    margin-top: 12px;
}


/* ======================================
   FOOTER
====================================== */

.site-footer {
    border-top: 1px solid #49463f;
    padding: 30px 25px;

    display: flex;
    justify-content: center;
    align-items: center;
    gap: 18px;

    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    letter-spacing: 1px;
    color: #aaa69b;
}

.site-footer a {
    color: #aaa69b;
    text-decoration: none;
}

.site-footer a:hover {
    color: #ffffff;
}


/* ======================================
   MOBILE
====================================== */

@media (max-width: 650px) {

    .masthead {
        min-height: 38vh;
        padding: 30px 18px;
    }

    .masthead h1 {
        font-size: 32px;
    }

    .tagline {
        font-size: 14px;
    }

    .archive {
        padding: 18px;
    }

    .archive-heading {
        font-size: 8px;
        letter-spacing: 1px;
        margin-bottom: 50px;
    }

    .post {
        margin-bottom: 75px;
    }

    .site-footer {
        flex-wrap: wrap;
        gap: 12px;
        font-size: 9px;
    }

}
