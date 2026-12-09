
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
