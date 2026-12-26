const tableBody = document.querySelector("#admin-vehicle-table");
const searchInput = document.querySelector("#admin-search");
const categoryFilter = document.querySelector("#admin-category");
const statusFilter = document.querySelector("#admin-status");
const filterForm = document.querySelector("#admin-filters");
const vehicleForm = document.querySelector("#vehicle-form");
const formHeading = document.querySelector("#vehicle-form-heading");
const saveButton = document.querySelector("#save-vehicle");
const confirmation = document.querySelector("#admin-confirmation");

function showConfirmation(message) {
    confirmation.textContent = message;
    confirmation.classList.add("show");
    window.setTimeout(() => confirmation.classList.remove("show"), 4000);
}

function populateCategoryFilter() {
    const selectedCategory = categoryFilter.value;
    categoryFilter.innerHTML = '<option value="">All categories</option>';
    const categories = [...new Set(vehicleStore.getAll().map(vehicle => vehicle.category))].sort();
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.append(option);
    });
    categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "";
}

function formatPrice(price) {
    return new Intl.NumberFormat("en-US").format(price);
}

function renderTable() {
    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;
    const vehicles = vehicleStore.getAll().filter(vehicle => {
        const searchable = `${vehicle.id} ${vehicle.name} ${vehicle.make} ${vehicle.model} ${vehicle.registration}`.toLowerCase();
        return searchable.includes(search)
            && (!category || vehicle.category === category)
            && (!status || vehicle.availability === status);
    });

    if (!vehicles.length) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">No vehicles match the selected criteria.</td></tr>';
        return;
    }

    tableBody.innerHTML = vehicles.map(vehicle => `
        <tr>
            <td>
                <img class="table-thumb" src="${vehicle.images[0]}" alt="${vehicle.name}">
                <strong>${vehicle.name}</strong><br>
                <small>${vehicle.id} &middot; ${vehicle.registration}</small>
            </td>
            <td>${vehicle.category}</td>
            <td>ETB ${formatPrice(vehicle.price)}</td>
            <td>
                <label class="field">
                    <span hidden>Availability for ${vehicle.name}</span>
                    <select data-status="${vehicle.id}" aria-label="Availability for ${vehicle.name}">
                        ${["Available", "Rented", "Under Maintenance", "Unavailable"].map(value =>
                            `<option value="${value}" ${value === vehicle.availability ? "selected" : ""}>${value}</option>`
                        ).join("")}
                    </select>
                </label>
            </td>
            <td>
                <div class="table-actions">
                    <a class="button secondary" href="vehicle_details.html?id=${encodeURIComponent(vehicle.id)}">View</a>
                    <button type="button" class="secondary" data-edit="${vehicle.id}">Edit</button>
                    <button type="button" class="danger" data-delete="${vehicle.id}">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");
}

function resetForm() {
    vehicleForm.reset();
    vehicleForm.querySelector("#vehicle-id").value = "";
    formHeading.textContent = "Add Vehicle";
    saveButton.textContent = "Add Vehicle";
}

vehicleForm.addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(vehicleForm);
    const editingId = formData.get("vehicle_id");
    const vehicles = vehicleStore.getAll();
    const make = formData.get("make").trim();
    const model = formData.get("model").trim();
    const primaryImage = formData.get("image").trim();

    if (editingId) {
        const index = vehicles.findIndex(vehicle => vehicle.id === editingId);
        if (index !== -1) {
            const existing = vehicles[index];
            vehicles[index] = {
                ...existing,
                make,
                model,
                name: `${make} ${model}`,
                year: Number(formData.get("year")),
                category: formData.get("category"),
                price: Number(formData.get("price")),
                seats: Number(formData.get("seats")),
                transmission: formData.get("transmission"),
                fuel: formData.get("fuel"),
                availability: formData.get("availability"),
                registration: formData.get("registration").trim(),
                description: formData.get("description").trim(),
                images: [primaryImage, existing.images[1] || primaryImage]
            };
            vehicleStore.save(vehicles);
            showConfirmation(`${make} ${model} was updated successfully.`);
        }
    } else {
        const nextNumber = vehicles.reduce((max, vehicle) => {
            const number = Number(vehicle.id.replace("VEH-", ""));
            return Number.isFinite(number) ? Math.max(max, number) : max;
        }, 0) + 1;
        const id = `VEH-${String(nextNumber).padStart(3, "0")}`;
        vehicles.push({
            id,
            make,
            model,
            name: `${make} ${model}`,
            year: Number(formData.get("year")),
            category: formData.get("category"),
            price: Number(formData.get("price")),
            seats: Number(formData.get("seats")),
            transmission: formData.get("transmission"),
            fuel: formData.get("fuel"),
            availability: formData.get("availability"),
            registration: formData.get("registration").trim(),
            condition: "Good",
            description: formData.get("description").trim(),
            images: [primaryImage, primaryImage]
        });
        vehicleStore.save(vehicles);
        showConfirmation(`${make} ${model} was added successfully.`);
    }

    resetForm();
    populateCategoryFilter();
    renderTable();
});

tableBody.addEventListener("click", event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
        const vehicle = vehicleStore.getById(editButton.dataset.edit);
        if (!vehicle) return;
        vehicleForm.querySelector("#vehicle-id").value = vehicle.id;
        vehicleForm.querySelector("#make").value = vehicle.make;
        vehicleForm.querySelector("#model").value = vehicle.model;
        vehicleForm.querySelector("#year").value = vehicle.year;
        vehicleForm.querySelector("#category").value = vehicle.category;
        vehicleForm.querySelector("#price").value = vehicle.price;
        vehicleForm.querySelector("#seats").value = vehicle.seats;
        vehicleForm.querySelector("#transmission").value = vehicle.transmission;
        vehicleForm.querySelector("#fuel").value = vehicle.fuel;
        vehicleForm.querySelector("#availability").value = vehicle.availability;
        vehicleForm.querySelector("#registration").value = vehicle.registration;
        vehicleForm.querySelector("#description").value = vehicle.description;
        vehicleForm.querySelector("#image").value = vehicle.images[0];
        formHeading.textContent = `Edit ${vehicle.name}`;
        saveButton.textContent = "Save Changes";
        vehicleForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (deleteButton) {
        const vehicle = vehicleStore.getById(deleteButton.dataset.delete);
        if (!vehicle || !window.confirm(`Delete ${vehicle.name}? This action cannot be undone.`)) return;
        const vehicles = vehicleStore.getAll().filter(item => item.id !== vehicle.id);
        vehicleStore.save(vehicles);
        showConfirmation(`${vehicle.name} was deleted.`);
        resetForm();
        renderTable();
    }
});

tableBody.addEventListener("change", event => {
    const statusSelect = event.target.closest("[data-status]");
    if (!statusSelect) return;
    const vehicles = vehicleStore.getAll();
    const vehicle = vehicles.find(item => item.id === statusSelect.dataset.status);
    if (!vehicle) return;
    vehicle.availability = statusSelect.value;
    vehicleStore.save(vehicles);
    showConfirmation(`${vehicle.name} is now ${vehicle.availability}.`);
});

searchInput.addEventListener("input", renderTable);
categoryFilter.addEventListener("change", renderTable);
statusFilter.addEventListener("change", renderTable);
filterForm.addEventListener("reset", () => window.setTimeout(renderTable));
vehicleForm.addEventListener("reset", () => window.setTimeout(() => {
    vehicleForm.querySelector("#vehicle-id").value = "";
    formHeading.textContent = "Add Vehicle";
    saveButton.textContent = "Add Vehicle";
}));

populateCategoryFilter();
renderTable();
