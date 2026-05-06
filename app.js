const CATEGORY_COLORS = {
  Art: "#b7485b",
  Dining: "#b96d2b",
  Running: "#23736d",
  Volunteering: "#4f6f3f",
};

const posts = [
  {
    id: 1,
    author: "Maya P.",
    handle: "@maya.makes",
    initials: "MP",
    category: "Art",
    neighborhood: "NoDa",
    time: "18 min",
    text: "Heading to a studio crawl near 36th Street at 7. Looking for two people who want to trade notes on murals and maybe sketch after.",
    likes: 34,
    replies: 8,
    joined: false,
  },
  {
    id: 2,
    author: "Theo R.",
    handle: "@railtrailmiles",
    initials: "TR",
    category: "Running",
    neighborhood: "South End",
    time: "31 min",
    text: "Easy 4 miles from Atherton to Freedom Park and back tomorrow morning. Conversational pace, coffee stop after.",
    likes: 52,
    replies: 14,
    joined: true,
  },
  {
    id: 3,
    author: "Priya S.",
    handle: "@tablefortwo",
    initials: "PS",
    category: "Dining",
    neighborhood: "Plaza Midwood",
    time: "44 min",
    text: "I have a 6:45 reservation and one open seat for a new small-plates spot. Best fit: someone who shares everything and has strong dessert opinions.",
    likes: 28,
    replies: 11,
    joined: false,
  },
  {
    id: 4,
    author: "Jon B.",
    handle: "@goodworkclt",
    initials: "JB",
    category: "Volunteering",
    neighborhood: "Uptown",
    time: "1 hr",
    text: "Room in a Saturday morning shift packing pantry boxes near Tryon. Bring comfortable shoes; we usually grab lunch nearby after.",
    likes: 41,
    replies: 6,
    joined: false,
  },
  {
    id: 5,
    author: "Elena C.",
    handle: "@campafterdark",
    initials: "EC",
    category: "Dining",
    neighborhood: "Camp North End",
    time: "2 hr",
    text: "Doing a snack crawl through Camp North End tonight: dumplings, beer garden, then whatever music is spilling out of the courtyard.",
    likes: 67,
    replies: 19,
    joined: false,
  },
];

const meetups = [
  {
    title: "Sketch and Sip",
    detail: "NoDa, Thu 7:00 PM, 12 going",
    category: "Art",
  },
  {
    title: "Rail Trail Tempo",
    detail: "South End, Fri 6:30 AM, 21 going",
    category: "Running",
  },
  {
    title: "Pantry Pack",
    detail: "Uptown, Sat 9:00 AM, 8 spots left",
    category: "Volunteering",
  },
];

const crews = [
  {
    title: "Mint to Murals",
    detail: "Museum nights, gallery hops, public art walks",
  },
  {
    title: "Fork Around CLT",
    detail: "Reservations, openings, chef pop-ups",
  },
  {
    title: "Miles and Meals",
    detail: "Low-pressure runs with a food plan after",
  },
];

const state = {
  activeFilter: "All",
};

const feed = document.querySelector("#feed");
const meetupList = document.querySelector("#meetup-list");
const crewList = document.querySelector("#crew-list");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const postForm = document.querySelector("#post-form");
const postText = document.querySelector("#post-text");
const postCategory = document.querySelector("#post-category");
const postNeighborhood = document.querySelector("#post-neighborhood");
const openCompose = document.querySelector("#open-compose");
const composer = document.querySelector("#composer");
const navLinks = [...document.querySelectorAll(".main-nav a")];

render();
bindEvents();

function bindEvents() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.activeFilter = button.dataset.filter;
      render();
    });
  });

  postForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = postText.value.trim();
    if (!text) {
      postText.focus();
      return;
    }

    posts.unshift({
      id: Date.now(),
      author: "You",
      handle: "@new.loop",
      initials: "You",
      category: postCategory.value,
      neighborhood: postNeighborhood.value,
      time: "now",
      text,
      likes: 0,
      replies: 0,
      joined: true,
    });

    postText.value = "";
    state.activeFilter = "All";
    render();
    feed.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  openCompose.addEventListener("click", () => {
    composer.scrollIntoView({ behavior: "smooth", block: "center" });
    postText.focus({ preventScroll: true });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");
    });
  });

  feed.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) {
      return;
    }

    const post = posts.find((item) => item.id === Number(actionButton.dataset.id));
    if (!post) {
      return;
    }

    if (actionButton.dataset.action === "like") {
      post.likes += 1;
    }

    if (actionButton.dataset.action === "join") {
      post.joined = !post.joined;
    }

    renderFeed();
  });
}

function render() {
  renderFilters();
  renderFeed();
  renderMeetups();
  renderCrews();
}

function renderFilters() {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === state.activeFilter);
  });
}

function renderFeed() {
  const visiblePosts =
    state.activeFilter === "All"
      ? posts
      : posts.filter((post) => post.category === state.activeFilter);

  feed.innerHTML = visiblePosts.map(renderPost).join("");
}

function renderPost(post) {
  const accent = CATEGORY_COLORS[post.category] || CATEGORY_COLORS.Running;
  return `
    <article class="post-card" style="--accent: ${accent}">
      <header class="post-head">
        <div class="profile">
          <span class="avatar" style="background: ${accent}">${escapeHtml(post.initials)}</span>
          <div>
            <strong>${escapeHtml(post.author)}</strong>
            <span class="post-meta">${escapeHtml(post.handle)} - ${escapeHtml(post.time)} - ${escapeHtml(post.neighborhood)}</span>
          </div>
        </div>
        <span class="tag">${escapeHtml(post.category)}</span>
      </header>
      <p class="post-body">${escapeHtml(post.text)}</p>
      <footer class="post-actions">
        <button type="button" data-action="like" data-id="${post.id}">${post.likes} likes</button>
        <button type="button">${post.replies} replies</button>
        <button type="button" data-action="join" data-id="${post.id}">${post.joined ? "Joined" : "Join plan"}</button>
      </footer>
    </article>
  `;
}

function renderMeetups() {
  meetupList.innerHTML = meetups
    .map(
      (meetup) => `
        <article class="meetup-card">
          <strong>${escapeHtml(meetup.title)}</strong>
          <p>${escapeHtml(meetup.detail)}</p>
        </article>
      `,
    )
    .join("");
}

function renderCrews() {
  crewList.innerHTML = crews
    .map(
      (crew) => `
        <article class="crew-card">
          <strong>${escapeHtml(crew.title)}</strong>
          <p>${escapeHtml(crew.detail)}</p>
        </article>
      `,
    )
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
