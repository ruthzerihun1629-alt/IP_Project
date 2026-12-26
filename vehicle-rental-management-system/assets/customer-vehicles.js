const grid = document.querySelector("#vehicle-grid");
const searchInput = document.querySelector("#vehicle-search");
const categoryFilter = document.querySelector("#category-filter");
const transmissionFilter = document.querySelector("#transmission-filter");
const minimumPriceFilter = document.querySelector("#min-price-filter");
const maximumPriceFilter = document.querySelector("#max-price-filter");
const filterForm = document.querySelector("#vehicle-filters");

const categories = [...new Set(vehicleStore.getAll().map(vehicle => vehicle.category))].sort();
categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
});

const query = new URLSearchParams(window.location.search);
searchInput.value = query.get("search") || "";
const requestedCategory = query.get("category") || "";
categoryFilter.value = categories.find(category =>
    category.toLowerCase() === requestedCategory.toLowerCase()
) || "";
transmissionFilter.value = (query.get("transmission") || "").toLowerCase();
minimumPriceFilter.value = query.get("min_price") || "";
maximumPriceFilter.value = query.get("max_price") || query.get("price") || "";

function formatPrice(price) {
    return new Intl.NumberFormat("en-US").format(price);
}

function renderVehicles() {
    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const transmission = transmissionFilter.value.toLowerCase();
    const minimum = minimumPriceFilter.value === "" ? null : Number(minimumPriceFilter.value);
    const maximum = maximumPriceFilter.value === "" ? null : Number(maximumPriceFilter.value);
    const favorites = vehicleStore.getFavorites();

    const vehicles = vehicleStore.getAll().filter(vehicle => {
        const matchesSearch = `${vehicle.name} ${vehicle.model} ${vehicle.make}`.toLowerCase().includes(search);
        const matchesCategory = !category || vehicle.category === category;
        const matchesTransmission = !transmission || vehicle.transmission.toLowerCase() === transmission;
        const matchesMinimumPrice = minimum === null || vehicle.price >= minimum;
        const matchesMaximumPrice = maximum === null || vehicle.price <= maximum;
        return matchesSearch && matchesCategory && matchesTransmission
            && matchesMinimumPrice && matchesMaximumPrice;
    });

    if (!vehicles.length) {
        grid.innerHTML = '<p class="empty-state">No vehicles match the selected search and filters.</p>';
        return;
    }

    grid.innerHTML = vehicles.map(vehicle => `
        <article class="vehicle-card">
            <img class="vehicle-card-image" src="${vehicle.images[0]}" alt="${vehicle.name} parked outdoors">
            <div class="vehicle-card-body">
                <h3>${vehicle.name}</h3>
                <p class="vehicle-meta">${vehicle.model} &middot; ${vehicle.category} &middot; ${vehicle.year}</p>
                <p><span class="status ${vehicleStore.statusClass(vehicle.availability)}">${vehicle.availability}</span></p>
                <p class="vehicle-price">ETB ${formatPrice(vehicle.price)} / day</p>
                <div class="card-actions">
                    <a class="button" href="vehicle_details.html?id=${encodeURIComponent(vehicle.id)}">View Details</a>
                    ${vehicle.availability === "Available"
                        ? `<a class="button secondary" href="booking.html?vehicle=${encodeURIComponent(vehicle.id)}">Book Now</a>`
                        : ""}
                    <button class="favorite ${favorites.includes(vehicle.id) ? "active" : ""}" type="button"
                        data-favorite="${vehicle.id}" aria-label="Toggle ${vehicle.name} as a favorite"
                        aria-pressed="${favorites.includes(vehicle.id)}">&#9829;</button>
                </div>
            </div>
        </article>
    `).join("");
}

searchInput.addEventListener("input", renderVehicles);
categoryFilter.addEventListener("change", renderVehicles);
transmissionFilter.addEventListener("change", renderVehicles);
minimumPriceFilter.addEventListener("input", renderVehicles);
maximumPriceFilter.addEventListener("input", renderVehicles);
filterForm.addEventListener("reset", () => window.setTimeout(renderVehicles));
filterForm.addEventListener("submit", event => event.preventDefault());
grid.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    vehicleStore.toggleFavorite(button.dataset.favorite);
    renderVehicles();
});

renderVehicles();
