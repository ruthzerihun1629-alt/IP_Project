const details = document.querySelector("#admin-vehicle-details");
const vehicleId = new URLSearchParams(window.location.search).get("id");
const vehicle = vehicleStore.getById(vehicleId);

if (!vehicle) {
    details.innerHTML = `
        <section class="details-panel">
            <h2>Vehicle not found</h2>
            <p>The selected vehicle could not be found.</p>
            <a class="button" href="vehicles.html">Back to Vehicle Management</a>
        </section>`;
} else {
    document.title = `${vehicle.name} | Admin`;
    details.innerHTML = `
        <div class="page-heading">
            <div>
                <h2>${vehicle.name}</h2>
                <p>${vehicle.id} &middot; ${vehicle.registration}</p>
            </div>
            <span class="status ${vehicleStore.statusClass(vehicle.availability)}">${vehicle.availability}</span>
        </div>
        <div class="details-layout">
            <section aria-label="Vehicle images">
                <div class="details-gallery">
                    ${vehicle.images.map((image, index) => `
                        <img src="${image}" alt="${vehicle.name} administration view ${index + 1}">
                    `).join("")}
                </div>
            </section>
            <aside class="details-panel">
                <h3>Vehicle Summary</h3>
                <p class="vehicle-price">ETB ${new Intl.NumberFormat("en-US").format(vehicle.price)} / day</p>
                <div class="spec-list">
                    <div><strong>Category</strong><br>${vehicle.category}</div>
                    <div><strong>Transmission</strong><br>${vehicle.transmission}</div>
                    <div><strong>Fuel</strong><br>${vehicle.fuel}</div>
                    <div><strong>Seats</strong><br>${vehicle.seats}</div>
                    <div><strong>Model year</strong><br>${vehicle.year}</div>
                    <div><strong>Condition</strong><br>${vehicle.condition}</div>
                </div>
                <form id="admin-status-form">
                    <div class="field">
                        <label for="admin-status-change">Change availability</label>
                        <select id="admin-status-change" name="availability">
                            ${["Available", "Rented", "Under Maintenance", "Unavailable"].map(value =>
                                `<option value="${value}" ${value === vehicle.availability ? "selected" : ""}>${value}</option>`
                            ).join("")}
                        </select>
                    </div>
                    <button type="submit" style="margin-top:12px">Update availability</button>
                </form>
            </aside>
        </div>
        <section class="details-panel" style="margin-top:24px">
            <h3>Description</h3>
            <p>${vehicle.description}</p>
            <div class="card-actions" style="margin-top:16px">
                <a class="button" href="vehicles.html">Edit in Management</a>
                <button type="button" class="danger" id="admin-delete-vehicle">Delete Vehicle</button>
            </div>
        </section>`;

    document.querySelector("#admin-status-form").addEventListener("submit", event => {
        event.preventDefault();
        const availability = document.querySelector("#admin-status-change").value;
        const vehicles = vehicleStore.getAll();
        const current = vehicles.find(item => item.id === vehicle.id);
        current.availability = availability;
        vehicleStore.save(vehicles);
        window.location.reload();
    });

    document.querySelector("#admin-delete-vehicle").addEventListener("click", () => {
        if (!window.confirm(`Delete ${vehicle.name}? This action cannot be undone.`)) return;
        const vehicles = vehicleStore.getAll().filter(item => item.id !== vehicle.id);
        vehicleStore.save(vehicles);
        window.location.href = "vehicles.html";
    });
}
