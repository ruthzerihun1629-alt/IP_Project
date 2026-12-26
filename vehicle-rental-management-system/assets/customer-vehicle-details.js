const details = document.querySelector("#vehicle-details");
const vehicleId = new URLSearchParams(window.location.search).get("id") || "VEH-001";
const vehicle = vehicleStore.getById(vehicleId);

if (!vehicle) {
    details.innerHTML = `
        <section class="details-panel">
            <h2>Vehicle not found</h2>
            <p>The selected vehicle could not be found.</p>
            <a class="button" href="vehicles.html">Back to Vehicles</a>
        </section>`;
} else {
    document.title = `${vehicle.name} | Vehicle Rental`;
    const canBook = vehicle.availability === "Available";
    const isFavorite = vehicleStore.getFavorites().includes(vehicle.id);
    details.innerHTML = `
        <div class="page-heading">
            <div>
                <h2>${vehicle.name}</h2>
                <p>${vehicle.make} ${vehicle.model} &middot; ${vehicle.year}</p>
            </div>
            <span class="status ${vehicleStore.statusClass(vehicle.availability)}">${vehicle.availability}</span>
        </div>
        <div class="details-layout">
            <section aria-label="Vehicle images">
                <div class="details-gallery">
                    ${vehicle.images.map((image, index) => `
                        <img src="${image}" alt="${vehicle.name} view ${index + 1}">
                    `).join("")}
                </div>
            </section>
            <aside class="details-panel">
                <h3>Rental summary</h3>
                <p class="vehicle-price">ETB ${new Intl.NumberFormat("en-US").format(vehicle.price)} / day</p>
                <div class="spec-list">
                    <div><strong>Category</strong><br>${vehicle.category}</div>
                    <div><strong>Transmission</strong><br>${vehicle.transmission}</div>
                    <div><strong>Fuel</strong><br>${vehicle.fuel}</div>
                    <div><strong>Seats</strong><br>${vehicle.seats}</div>
                    <div><strong>Model year</strong><br>${vehicle.year}</div>
                    <div><strong>Registration</strong><br>${vehicle.registration}</div>
                </div>
                ${canBook
                    ? `<a class="button" href="booking.html?vehicle=${encodeURIComponent(vehicle.id)}">Book This Vehicle</a>`
                    : `<button type="button" class="secondary" disabled>Currently unavailable</button>`}
                <button type="button" class="favorite ${isFavorite ? "active" : ""}" data-favorite="${vehicle.id}"
                    aria-pressed="${isFavorite}">
                    ${isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                </button>
            </aside>
        </div>
        <section class="details-panel" style="margin-top:24px">
            <h3>Vehicle description</h3>
            <p>${vehicle.description}</p>
            <p><strong>Condition:</strong> ${vehicle.condition}</p>
        </section>`;

    details.querySelector("[data-favorite]").addEventListener("click", event => {
        const button = event.currentTarget;
        const favorites = vehicleStore.toggleFavorite(vehicle.id);
        const isFavorite = favorites.includes(vehicle.id);
        button.setAttribute("aria-pressed", String(isFavorite));
        button.textContent = isFavorite ? "Remove from Favorites" : "Add to Favorites";
        button.classList.toggle("active", isFavorite);
    });
}
