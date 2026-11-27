const API_BASE_URL = "https://evently-backend-4ded.onrender.com";

const searchForm = document.getElementById("searchForm");
const eventSearch = document.getElementById("eventSearch");
const eventLocation = document.getElementById("eventLocation");

const eventGrid = document.getElementById("eventGrid");
const eventStatus = document.getElementById("eventStatus");

const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");
const clearFilters = document.getElementById("clearFilters");

const favoritesGrid = document.getElementById("favoritesGrid");
const favoritesEmpty = document.getElementById("favoritesEmpty");

const favoriteCount = document.getElementById("favoriteCount");
const toast = document.getElementById("toast");

const navbar = document.getElementById("navbar");
const navbarMenu = document.getElementById("navbarMenu");
const menuToggle = document.getElementById("menuToggle");
const favoritesNav = document.getElementById("favoritesNav");
const emptyState = document.getElementById("emptyState");

let currentEvents = [];

let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem("eventlyFavorites") || "[]");

  if (!Array.isArray(favorites)) {
    favorites = [];
  }
} catch (error) {
  favorites = [];
}

// TOAST
let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

function safeURL(value) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  try {
    const url = new URL(value.trim());

    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch (error) {
    return null;
  }

  return null;
}

// GET REAL EVENT / TICKET URL
function getEventURL(event) {
  // First priority: direct ticket booking links
  if (Array.isArray(event.ticket_info)) {
    for (const ticket of event.ticket_info) {
      const ticketURL = safeURL(ticket.link);

      if (ticketURL) {
        return ticketURL;
      }
    }
  }

  // Second priority: event page link
  const eventURL = safeURL(event.link || event.event_url);

  if (eventURL) {
    return eventURL;
  }

  // No valid URL available
  return null;
}

// IMAGE FALLBACK
function getImage(event) {
  const image = safeURL(event.thumbnail);

  if (image) {
    return image;
  }

  return "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900";
}

// EVENT ID
function getEventId(event) {
  if (event.id) {
    return String(event.id);
  }

  if (event.link) {
    return String(event.link);
  }

  return [event.title, event.date?.when, event.venue?.name].join("|");
}

// FAVORITE CHECK
function isFavorite(event) {
  const id = getEventId(event);

  return favorites.some((item) => getEventId(item) === id);
}

// CATEGORY LABEL
function getCategory(event) {
  const title = (event.title || "").toLowerCase();

  if (title.includes("concert") || title.includes("music")) {
    return "MUSIC";
  }

  if (title.includes("comedy") || title.includes("stand-up")) {
    return "COMEDY";
  }

  if (title.includes("tech") || title.includes("developer")) {
    return "TECHNOLOGY";
  }

  if (title.includes("food") || title.includes("festival")) {
    return "FESTIVAL";
  }

  return "LIVE EVENT";
}

// SEARCH EVENTS
async function searchEvents(query, location) {
  if (!query || !location) {
    showToast("Please enter a search and location.");
    return;
  }

  eventGrid.innerHTML = "";

  emptyState.hidden = true;

  eventStatus.textContent = "Finding amazing events...";

  const category = categoryFilter.value;
  const date = dateFilter.value;

  const searchTerms = [query, category, date].filter(Boolean);

  const finalQuery = searchTerms.join(" ");

  try {
    const params = new URLSearchParams({
      q: finalQuery,
      location: location,
    });

    const response = await fetch(
      `${API_BASE_URL}/api/events?${params.toString()}`,
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to fetch events.");
    }

    currentEvents = Array.isArray(data.events) ? data.events : [];

    if (currentEvents.length === 0) {
      eventStatus.textContent = "No events found.";

      emptyState.hidden = false;

      return;
    }

    eventStatus.textContent = `Found ${currentEvents.length} events for "${finalQuery}" in ${location}.`;

    displayEvents(currentEvents);
  } catch (error) {
    console.error("Evently search error:", error);

    eventStatus.textContent =
      "Unable to load events. Check your backend connection.";

    emptyState.hidden = false;

    showToast("Something went wrong. Please try again.");
  }
}

// DISPLAY EVENTS
function displayEvents(events, container = eventGrid) {
  if (!container) return;

  container.innerHTML = "";

  events.forEach((event) => {
    const title = event.title || "Untitled Event";

    const date = event.date?.when || "Date not available";

    const venue = event.venue?.name || "Venue not available";

    const address = Array.isArray(event.address)
      ? event.address.join(", ")
      : event.address || "Location not available";

    const image = getImage(event);

    // FIXED EVENT URL
    const link = getEventURL(event);

    const category = getCategory(event);

    const ticketInfo = Array.isArray(event.ticket_info)
      ? event.ticket_info
          .map((item) => item.source)
          .filter(Boolean)
          .join(", ")
      : "";

    const favorite = isFavorite(event);

    const card = document.createElement("div");

    card.className = "col-lg-4 col-md-6 mb-4";

    card.innerHTML = `
            <article class="event-card">

                <div class="event-image"
                    style="background-image: url('${escapeHTML(image)}')">

                    <span class="event-category">
                        ${escapeHTML(category)}
                    </span>

                    <button
                        class="favorite-button ${favorite ? "active" : ""}"
                        data-favorite-id="${escapeHTML(getEventId(event))}"
                        aria-label="${favorite ? "Remove from favorites" : "Add to favorites"}">

                        <i class="${favorite ? "fas" : "far"} fa-heart"></i>

                    </button>

                </div>

                <div class="event-info">

                    <div class="event-date">
                        <i class="far fa-calendar-alt"></i>
                        ${escapeHTML(date)}
                    </div>

                    <h4>${escapeHTML(title)}</h4>

                    <p>
                        <i class="fas fa-location-dot"></i>
                        ${escapeHTML(venue)}
                    </p>

                    <p>
                        <i class="fas fa-map-marker-alt"></i>
                        ${escapeHTML(address)}
                    </p>

                    ${
                      ticketInfo
                        ? `
                                <p>
                                    <i class="fas fa-ticket"></i>
                                    ${escapeHTML(ticketInfo)}
                                </p>
                            `
                        : ""
                    }

                    ${
                      link
                        ? `
                                <a href="${escapeHTML(link)}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="event-link">

                                    View Event
                                    <i class="fas fa-arrow-right"></i>

                                </a>
                            `
                        : `
                                <span
                                    class="event-link event-link-disabled"
                                    aria-disabled="true">

                                    Event link unavailable

                                </span>
                            `
                    }

                </div>

            </article>
        `;

    container.appendChild(card);

    // Debug information for event links
    console.log("Event:", title);
    console.log("Event URL:", event.link);
    console.log("Ticket information:", event.ticket_info);
    console.log("Selected destination:", link);
  });
}

// SEARCH FORM
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = eventSearch.value.trim();

  const location = eventLocation.value.trim();

  document.getElementById("events").scrollIntoView({
    behavior: "smooth",
  });

  searchEvents(query, location);
});

// POPULAR SEARCHES
document.querySelectorAll(".popular-searches button").forEach((button) => {
  button.addEventListener("click", () => {
    eventSearch.value = button.dataset.query;

    searchForm.requestSubmit();
  });
});

// CATEGORY CARDS
document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    eventSearch.value = card.dataset.query;

    searchForm.requestSubmit();
  });
});

// FILTERS
function applyFilters() {
  if (!eventSearch.value.trim() || !eventLocation.value.trim()) {
    showToast("Search for an event first.");
    return;
  }

  searchEvents(eventSearch.value.trim(), eventLocation.value.trim());
}

categoryFilter.addEventListener("change", applyFilters);

dateFilter.addEventListener("change", applyFilters);

// CLEAR FILTERS
clearFilters.addEventListener("click", () => {
  categoryFilter.value = "";

  dateFilter.value = "";

  applyFilters();

  showToast("Filters cleared.");
});

// FAVORITES
function updateFavorites() {
  localStorage.setItem("eventlyFavorites", JSON.stringify(favorites));

  favoriteCount.textContent = favorites.length;

  displayEvents(favorites, favoritesGrid);

  favoritesEmpty.style.display = favorites.length === 0 ? "block" : "none";
}

// TOGGLE FAVORITE
function toggleFavorite(id) {
  // Search both current events and saved favorites
  const event =
    currentEvents.find((item) => getEventId(item) === id) ||
    favorites.find((item) => getEventId(item) === id);

  const existingFavorite = favorites.findIndex(
    (item) => getEventId(item) === id,
  );

  if (existingFavorite >= 0) {
    favorites.splice(existingFavorite, 1);

    showToast("Removed from favorites.");
  } else if (event) {
    favorites.push(event);

    showToast("Added to favorites!");
  }

  updateFavorites();

  // Refresh event cards
  displayEvents(currentEvents);
}

// FAVORITE BUTTON CLICK
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-favorite-id]");

  if (!button) return;

  toggleFavorite(button.dataset.favoriteId);
});

// FAVORITES NAVIGATION
favoritesNav.addEventListener("click", () => {
  document.getElementById("favorites").scrollIntoView({
    behavior: "smooth",
  });
});

// MOBILE NAVIGATION
menuToggle.addEventListener("click", () => {
  const isOpen = navbarMenu.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.innerHTML = isOpen
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navbarMenu.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("header[id], section[id]");

const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`,
        );
      });
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px",
  },
);

sections.forEach((section) => observer.observe(section));

// INITIALIZE
updateFavorites();

const categoryPills = document.querySelectorAll(".category-pill");

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    // Update active category
    categoryPills.forEach((item) => {
      item.classList.remove("active");
    });

    pill.classList.add("active");

    // Get selected search query
    const query = pill.dataset.query;

    // Update existing search input
    const searchInput = document.getElementById("eventSearch");
    const searchForm = document.getElementById("searchForm");

    if (searchInput && searchForm) {
      searchInput.value = query;

      // Trigger your existing event search
      searchForm.dispatchEvent(
        new Event("submit", {
          bubbles: true,
          cancelable: true,
        }),
      );
    }
  });
});

console.log("Evently initialized successfully.");
