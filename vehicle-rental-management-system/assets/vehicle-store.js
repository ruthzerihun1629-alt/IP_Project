const seedVehicles = [
    {
        id: "VEH-001", name: "Chevrolet Camaro", make: "Chevrolet", model: "Camaro",
        category: "Sports Car", price: 4500, availability: "Available",
        transmission: "Automatic", fuel: "Petrol", seats: 4, year: 2024,
        registration: "AA-3-12345", condition: "Good",
        description: "A stylish sports car with responsive handling, automatic transmission, air conditioning, and modern safety features.",
        images: [
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=700&q=85"
        ]
    },
    {
        id: "VEH-002", name: "Toyota Corolla", make: "Toyota", model: "Corolla",
        category: "Sedan", price: 1800, availability: "Available",
        transmission: "Automatic", fuel: "Petrol", seats: 5, year: 2023,
        registration: "AA-2-24680", condition: "Excellent",
        description: "A dependable and economical sedan suited to city travel and longer business trips.",
        images: [
            "https://images.unsplash.com/photo-1623869675781-e2b9a9c21b8a?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=700&q=85"
        ]
    },
    {
        id: "VEH-003", name: "Toyota Land Cruiser", make: "Toyota", model: "Land Cruiser",
        category: "SUV", price: 5200, availability: "Rented",
        transmission: "Automatic", fuel: "Diesel", seats: 7, year: 2024,
        registration: "AA-7-77821", condition: "Excellent",
        description: "A spacious all-terrain SUV with ample luggage room and comfortable seating for group journeys.",
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=85"
        ]
    },
    {
        id: "VEH-004", name: "Hyundai Tucson", make: "Hyundai", model: "Tucson",
        category: "SUV", price: 3600, availability: "Available",
        transmission: "Automatic", fuel: "Hybrid", seats: 5, year: 2025,
        registration: "AA-5-55210", condition: "Excellent",
        description: "A modern hybrid SUV combining efficient fuel use with a refined interior and flexible cargo space.",
        images: [
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=700&q=85"
        ]
    },
    {
        id: "VEH-005", name: "Ford Transit", make: "Ford", model: "Transit",
        category: "Van", price: 3900, availability: "Under Maintenance",
        transmission: "Manual", fuel: "Diesel", seats: 12, year: 2022,
        registration: "AA-4-90112", condition: "Good",
        description: "A practical passenger van designed for airport transfers, tours, and team transportation.",
        images: [
            "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=85"
        ]
    },
    {
        id: "VEH-006", name: "Nissan NP300", make: "Nissan", model: "NP300",
        category: "Pickup", price: 3000, availability: "Available",
        transmission: "Manual", fuel: "Diesel", seats: 5, year: 2023,
        registration: "AA-6-34567", condition: "Good",
        description: "A robust pickup for light cargo work, business travel, and mixed road conditions.",
        images: [
            "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=85"
        ]
    }
];

const vehicleStore = {
    key: "vrmsVehicles",
    favoriteKey: "vrmsFavorites",
    getAll() {
        const stored = localStorage.getItem(this.key);
        if (!stored) {
            localStorage.setItem(this.key, JSON.stringify(seedVehicles));
            return [...seedVehicles];
        }
        try { return JSON.parse(stored); } catch { return [...seedVehicles]; }
    },
    save(vehicles) { localStorage.setItem(this.key, JSON.stringify(vehicles)); },
    getById(id) { return this.getAll().find(vehicle => vehicle.id === id); },
    getFavorites() {
        try { return JSON.parse(localStorage.getItem(this.favoriteKey)) || []; }
        catch { return []; }
    },
    toggleFavorite(id) {
        const favorites = this.getFavorites();
        const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
        localStorage.setItem(this.favoriteKey, JSON.stringify(next));
        return next;
    },
    statusClass(status) {
        return status.toLowerCase().replaceAll(" ", "-");
    }
};
