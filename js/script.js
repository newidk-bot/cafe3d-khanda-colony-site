const menuGrid = document.getElementById("menuGrid");
const categoryList = document.getElementById("categoryList");
const menuSearch = document.getElementById("menuSearch");
const menuCount = document.getElementById("menuCount");
const menuEmpty = document.getElementById("menuEmpty");
const loadMoreButton = document.getElementById("loadMore");

let activeCategory = "All";
let visibleItems = 14;
const ITEMS_PER_LOAD = 14;

function formatPrice(priceText) {
  return priceText.split("/").map((part) => `₹${part.trim()}`).join(" / ");
}

function makeCategoryButtons() {
  const categories = ["All", ...menuSections.map((section) => section.category)];

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-button${category === activeCategory ? " active" : ""}`;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      visibleItems = ITEMS_PER_LOAD;
      makeCategoryButtons();
      renderMenu();
    });
    categoryList.appendChild(button);
  });
}

function getFilteredItems() {
  const searchTerm = menuSearch.value.trim().toLowerCase();

  return menuItems.filter((item) => {
    if (item.verify) return false;
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const searchableText = `${item.name} ${item.category}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
}

function renderMenu() {
  const filteredItems = getFilteredItems();
  const itemsToShow = filteredItems.slice(0, visibleItems);

  menuGrid.innerHTML = "";
  menuCount.textContent = `${filteredItems.length} item${filteredItems.length === 1 ? "" : "s"}`;
  menuEmpty.hidden = filteredItems.length !== 0;

  itemsToShow.forEach((item) => {
    const article = document.createElement("article");
    article.className = "menu-item";

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = item.name;
    details.appendChild(name);

    if (item.size) {
      const sizeNote = document.createElement("p");
      sizeNote.textContent = item.size;
      details.appendChild(sizeNote);
    }

    const price = document.createElement("span");
    price.className = "menu-price";
    price.textContent = formatPrice(item.price);

    article.append(details, price);
    menuGrid.appendChild(article);
  });

  loadMoreButton.hidden = filteredItems.length <= visibleItems;
}

menuSearch.addEventListener("input", () => {
  visibleItems = ITEMS_PER_LOAD;
  renderMenu();
});

loadMoreButton.addEventListener("click", () => {
  visibleItems += ITEMS_PER_LOAD;
  renderMenu();
});

makeCategoryButtons();
renderMenu();

// Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


// Branch directory: branch details are stored as JavaScript objects in branch-data.js.
const branchGrid = document.getElementById("branchGrid");

function renderBranches() {
  if (!branchGrid || typeof cafeBranches === "undefined") return;

  cafeBranches.forEach((branch, index) => {
    const card = document.createElement("article");
    card.className = `branch-card${index === 0 ? " featured-branch" : ""}`;

    const tag = document.createElement("p");
    tag.className = "branch-tag";
    tag.textContent = branch.tag;

    const title = document.createElement("h3");
    title.textContent = branch.name;

    const address = document.createElement("p");
    address.className = "branch-address";
    address.textContent = branch.address;

    const phone = document.createElement("a");
    phone.className = "branch-phone";
    phone.href = `tel:${branch.phone}`;
    phone.textContent = branch.displayPhone;
    phone.setAttribute("aria-label", `Call CAFE 3D ${branch.name}`);

    const actions = document.createElement("div");
    actions.className = "branch-actions";

    const directions = document.createElement("a");
    directions.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`;
    directions.target = "_blank";
    directions.rel = "noopener";
    directions.textContent = "Get directions ↗";

    actions.appendChild(directions);
    card.append(tag, title, address, phone, actions);
    branchGrid.appendChild(card);
  });
}

renderBranches();

// Ask for browser location and open Google Maps centred on the visitor.
// Google Maps then shows nearby CAFE 3D search results without storing the visitor's location.
const nearestBranchButton = document.getElementById("findNearestBranch");
const locationStatus = document.getElementById("locationStatus");

if (nearestBranchButton && locationStatus) {
  nearestBranchButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      locationStatus.textContent = "Location services are not available in this browser. Choose an outlet below instead.";
      return;
    }

    locationStatus.textContent = "Waiting for location permission…";
    nearestBranchButton.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsUrl = new URL("https://www.google.com/maps/search/");
        mapsUrl.search = new URLSearchParams({
          api: "1",
          query: "CAFE 3D",
          center: `${latitude},${longitude}`,
          zoom: "14"
        }).toString();
        locationStatus.textContent = "Opening Google Maps with CAFE 3D locations near you…";
        window.location.assign(mapsUrl.toString());
      },
      (error) => {
        nearestBranchButton.disabled = false;
        if (error.code === error.PERMISSION_DENIED) {
          locationStatus.innerHTML = 'Location access was not allowed. You can <a href="https://www.google.com/maps/search/?api=1&amp;query=CAFE+3D+Panvel" target="_blank" rel="noopener">search CAFE 3D on Google Maps</a> or choose an outlet below.';
        } else {
          locationStatus.innerHTML = 'We could not get your location. <a href="https://www.google.com/maps/search/?api=1&amp;query=CAFE+3D+Panvel" target="_blank" rel="noopener">Search CAFE 3D on Google Maps</a> or choose an outlet below.';
        }
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 120000 }
    );
  });
}
