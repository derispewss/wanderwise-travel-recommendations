const destinations = [
  {
    id: "kuta-beach",
    category: "Beach",
    name: "Kuta Beach",
    location: "Badung, Bali, Indonesia",
    rating: "4.7 / 5",
    keywords: ["beach", "beaches", "bali", "kuta", "surf", "sunset", "indonesia"],
    images: [
      { src: "images/kuta_1.jpg", alt: "Golden sunset over Kuta Beach in Bali" },
      { src: "images/kuta_2.jpg", alt: "Wide sandy shoreline at Kuta Beach" }
    ],
    description:
      "A lively west-facing beach known for its long sandy stretch, beginner-friendly surf lessons, and dramatic sunsets. It is a convenient base for food, nightlife, and day trips around southern Bali."
  },
  {
    id: "nusa-penida",
    category: "Beach",
    name: "Nusa Penida",
    location: "Klungkung, Bali, Indonesia",
    rating: "4.8 / 5",
    keywords: ["beach", "beaches", "bali", "penida", "nusa penida", "island", "cliff", "indonesia"],
    images: [
      { src: "images/penida_1.jpg", alt: "Broken Beach cliff arch on Nusa Penida" },
      { src: "images/penida_2.jpg", alt: "Turquoise water at Diamond Beach on Nusa Penida" }
    ],
    description:
      "An island of dramatic limestone cliffs, turquoise coves, and world-class viewpoints. Highlights include Broken Beach, Diamond Beach, and Atuh Beach, making it ideal for photographers and adventurous swimmers."
  },
  {
    id: "borobudur",
    category: "Temple",
    name: "Borobudur Temple",
    location: "Magelang, Central Java, Indonesia",
    rating: "4.9 / 5",
    keywords: ["temple", "temples", "borobudur", "buddhist", "java", "heritage", "indonesia"],
    images: [
      { src: "images/borobudur_1.jpg", alt: "Northwest view of Borobudur Temple" },
      { src: "images/borobudur_2.jpg", alt: "Stone stupas at Borobudur Temple Park" }
    ],
    description:
      "The world's largest Buddhist temple, built in the 8th and 9th centuries from millions of stone blocks. Its terraces and bell-shaped stupas reward an early-morning visit and a slow walk through centuries of history."
  },
  {
    id: "prambanan",
    category: "Temple",
    name: "Prambanan Temple",
    location: "Sleman, Yogyakarta, Indonesia",
    rating: "4.8 / 5",
    keywords: ["temple", "temples", "prambanan", "hindu", "yogyakarta", "java", "heritage", "indonesia"],
    images: [
      { src: "images/prambanan_1.jpg", alt: "Main temple complex of Prambanan" },
      { src: "images/prambanan_2.jpg", alt: "Tall stone spires of Prambanan Temple" }
    ],
    description:
      "A masterpiece of 9th-century Hindu temple architecture dedicated to Shiva, Vishnu, and Brahma. The soaring central spires are especially memorable at golden hour, when the reliefs and stone carvings come alive."
  },
  {
    id: "japan",
    category: "Country",
    name: "Japan",
    location: "East Asia",
    rating: "4.9 / 5",
    keywords: ["country", "countries", "japan", "tokyo", "kyoto", "fuji", "asia"],
    images: [
      { src: "images/fuji_1.jpg", alt: "Chureito Pagoda with Mount Fuji in the background" },
      { src: "images/fuji_2.jpg", alt: "Mount Fuji at sunset in Japan" }
    ],
    description:
      "A country where neon cities, quiet temples, and natural landscapes sit side by side. Ride the efficient rail network from Tokyo to Kyoto, visit historic shrines, and time a trip for cherry blossoms or autumn leaves."
  },
  {
    id: "south-korea",
    category: "Country",
    name: "South Korea",
    location: "East Asia",
    rating: "4.7 / 5",
    keywords: ["country", "countries", "south korea", "korea", "seoul", "palace", "asia"],
    images: [
      { src: "images/korea_1.jpg", alt: "Gyeonghoeru royal banquet hall at Gyeongbokgung Palace" },
      { src: "images/korea_2.jpg", alt: "Jibokjae Hall at Gyeongbokgung Palace in Seoul" }
    ],
    description:
      "A dynamic destination blending centuries-old palaces with modern food markets, cafés, and mountain trails. Seoul's Gyeongbokgung Palace and Bukchon Hanok Village are excellent starting points for first-time visitors."
  }
];

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const resultsGrid = document.getElementById("resultsGrid");
const emptyState = document.getElementById("emptyState");
const resultsTitle = document.getElementById("resultsTitle");
const resultsMeta = document.getElementById("resultsMeta");
const isHomePage = document.body.querySelector("#resultsGrid") !== null;

function normalize(value) {
  return (value || "").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim();
}

function matchesQuery(destination, rawQuery) {
  const query = normalize(rawQuery);
  if (!query) return false;
  return destination.keywords.some((keyword) => {
    const key = normalize(keyword);
    return key === query || key.startsWith(query) || query.startsWith(key);
  });
}

function createResultCard(destination) {
  const card = document.createElement("article");
  card.className = "result-card";

  const gallery = document.createElement("div");
  gallery.className = "result-gallery";
  destination.images.forEach((image) => {
    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt;
    img.loading = "eager";
    gallery.appendChild(img);
  });

  const body = document.createElement("div");
  body.className = "result-body";
  body.innerHTML = `
    <div class="result-topline">
      <span class="badge">${destination.category}</span>
      <span class="rating">★ ${destination.rating}</span>
    </div>
    <h3>${destination.name}</h3>
    <p class="result-location">${destination.location}</p>
    <p>${destination.description}</p>
  `;

  card.appendChild(gallery);
  card.appendChild(body);
  return card;
}

function runSearch(rawQuery) {
  const query = normalize(rawQuery);
  if (!isHomePage) {
    window.location.href = `index.html?search=${encodeURIComponent(rawQuery || "")}#results`;
    return;
  }

  resultsGrid.innerHTML = "";
  if (!query) {
    emptyState.classList.remove("hidden");
    resultsTitle.textContent = "Search for your next adventure";
    resultsMeta.textContent = "Try searching for “beach”, “temple”, or “country”.";
    return;
  }

  const matches = destinations.filter((destination) => matchesQuery(destination, query));
  if (matches.length === 0) {
    emptyState.classList.remove("hidden");
    emptyState.querySelector("p").textContent = `No recommendations found for “${rawQuery}”. Try “beach”, “temple”, or “country”.`;
    resultsTitle.textContent = `Results for “${rawQuery}”`;
    resultsMeta.textContent = "0 places found";
    return;
  }

  matches.forEach((destination) => resultsGrid.appendChild(createResultCard(destination)));
  emptyState.classList.add("hidden");
  resultsTitle.textContent = `Results for “${rawQuery}”`;
  resultsMeta.textContent = `${matches.length} ${matches.length === 1 ? "place" : "places"} found`;
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runSearch(searchInput.value);
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    if (isHomePage) {
      resultsGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      emptyState.querySelector("p").textContent = "Enter a keyword above to see curated places with photos.";
      resultsTitle.textContent = "Search for your next adventure";
      resultsMeta.textContent = "Try searching for “beach”, “temple”, or “country”.";
      if (window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
    } else {
      searchInput.focus();
    }
  });
}

document.querySelectorAll(".chip[data-query]").forEach((chip) => {
  chip.addEventListener("click", () => {
    if (!searchInput) return;
    searchInput.value = chip.dataset.query;
    runSearch(chip.dataset.query);
    const resultsSection = document.getElementById("results");
    if (resultsSection) resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (isHomePage) {
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("search");
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
    runSearch(initialQuery);
  }
}

// Contact page email form
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const status = document.getElementById("contactStatus");
    if (!name || !email || !subject || !message) {
      status.textContent = "Please complete every field before sending.";
      return;
    }
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    status.textContent = `Opening your email app to send “${subject}” to hello@wanderwise-travel.example…`;
    window.location.href = `mailto:hello@wanderwise-travel.example?subject=${encodeURIComponent(subject)}&body=${body}`;
  });
}
