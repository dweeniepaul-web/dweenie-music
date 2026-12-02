const artistLinks = {
  releases: {
    "pull-pant": {
      Spotify: "https://open.spotify.com/track/4WqWAi9jWc1rlqG5lEPLI6?si=mfytcjuHTJeglJ9h6o8jgQ&utm_source=copy-link",
      "Apple Music": "https://music.apple.com/us/album/pull-pant/6813623669?i=6813623683",
    },
    "sho-mo": {
      Spotify: "https://open.spotify.com/track/6GDmSbn4KZ2RF9ut1RuYXV?si=s859UtkwSJuFwQgF25USuQ&utm_source=copy-link",
      "Apple Music": "https://music.apple.com/us/album/sho-mo/1893764116?i=1893764119",
    },
  },
  socials: {
    Instagram: "",
    TikTok: "",
    YouTube: "",
  },
  bookingEmail: "",
};

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeNavigation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

for (const [releaseId, platforms] of Object.entries(artistLinks.releases)) {
  const release = document.querySelector(`[data-release="${releaseId}"]`);
  if (!release) {
    continue;
  }

  const platformLinks = release.querySelector(".platform-links");
  const musicNote = release.querySelector(".link-note");

  for (const [platform, url] of Object.entries(platforms)) {
    if (!url) {
      continue;
    }

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = platform;
    platformLinks.append(link);
  }

  if (platformLinks.childElementCount > 0) {
    musicNote.hidden = true;
  }
}

const socialLinks = document.querySelector("#social-links");

for (const [platform, url] of Object.entries(artistLinks.socials)) {
  if (!url) {
    continue;
  }

  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = platform;
  socialLinks.append(link);
}

if (artistLinks.bookingEmail) {
  const bookingLink = document.querySelector("#booking-link");
  bookingLink.href = `mailto:${artistLinks.bookingEmail}`;
  bookingLink.hidden = false;
}
