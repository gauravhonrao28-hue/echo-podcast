// DARK MODE TOGGLE
const toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// SEARCH FILTER
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    let items = document.querySelectorAll(".episode-item");

    items.forEach(function(item) {
        let title = item.querySelector(".card-title").textContent.toLowerCase();
        if (title.includes(filter)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
});