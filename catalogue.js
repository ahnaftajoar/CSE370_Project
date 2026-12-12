
// Search medicines by name or generic name
function searchMedicine() {

    const searchInput = document
        .getElementById("medicineSearch")
        .value.toLowerCase();

    const cards = document.querySelectorAll(".catalogue-card");

    let visibleCount = 0;

    cards.forEach(function(card) {

        const medicineName = card.dataset.name.toLowerCase();
        const genericName = card.dataset.generic.toLowerCase();

        if (
            medicineName.includes(searchInput) ||
            genericName.includes(searchInput)
        ) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}


// Filter medicines by category
function filterCategory(category, button) {

    const cards = document.querySelectorAll(".catalogue-card");

    let visibleCount = 0;

    cards.forEach(function(card) {

        const medicineCategory = card.dataset.category;

        if (
            category === "all" ||
            medicineCategory === category
        ) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    // Clear the search field
    document.getElementById("medicineSearch").value = "";

    // Update active filter button
    document.querySelectorAll(".filter-btn").forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}

// Open medicine details popup
function openMedicineDetails(card) {

    const medicineName = card.dataset.name;
    const genericName = card.dataset.generic;
    const category = card.dataset.category;

    const stockElement = card.querySelector(".stock-status");
    const availability = stockElement.textContent.trim();

    // Display medicine information in the popup
    document.getElementById("modalMedicineName").textContent = medicineName;

    document.getElementById("modalGenericName").textContent =
        "Generic name: " + genericName;

    document.getElementById("modalCategory").textContent =
        "Category: " + category;

    const modalAvailability =
        document.getElementById("modalAvailability");

    modalAvailability.textContent = availability;
    modalAvailability.className = stockElement.className;

    // Show the popup
    document.getElementById("medicineModal").style.display = "flex";
}


// Close medicine details popup
function closeMedicineDetails() {

    document.getElementById("medicineModal").style.display = "none";

}


// Close popup when clicking outside its content
document.getElementById("medicineModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeMedicineDetails();
    }

});


// Close popup when pressing Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMedicineDetails();
    }

});

