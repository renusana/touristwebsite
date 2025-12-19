// Scrollbar dynamically div section

function enableDragScroll(selector) {
    const slider = document.querySelector(selector);
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('pointerdown', (e) => {
        isDown = true;
        slider.setPointerCapture(e.pointerId);
        startX = e.clientX;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const walk = startX - e.clientX;
        slider.scrollLeft = scrollLeft + walk;
    });

    slider.addEventListener('pointerup', () => {
        isDown = false;
    });

    slider.addEventListener('pointerleave', () => {
        isDown = false;
    });
}

// Enable for all the div section reusable:
enableDragScroll('.scroll-container');
enableDragScroll('.scroll-containerA');
enableDragScroll('.scroll-containerB');

// Search functionality for the search cottages

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("homeSearchInput");
    const searchBtn = document.getElementById("homeSearchBtn");

    function filterPackages() {
        const query = searchInput.value.toLowerCase().trim();

        // Select ALL cards across all sections
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const title = card.querySelector("h4")?.innerText.toLowerCase() || "";
            const description = card.querySelector("small")?.innerText.toLowerCase() || "";

            if (title.includes(query) || description.includes(query)) {
                card.closest(".col-10").style.display = "block";
            } else {
                card.closest(".col-10").style.display = "none";
            }
        });
    }

    // Search while typing
    searchInput.addEventListener("keyup", filterPackages);

    // Search on click
    searchBtn.addEventListener("click", filterPackages);
});

// Bell icon notification

const bell = document.getElementById('notifyBell');

const popover = new bootstrap.Popover(bell, {
    trigger: 'click',
    customClass: 'popover-success-wrapper'
});

function hidePopover() {
    popover.hide();
}

// Fetch the cottages 

fetch('../script/packages.json')
  .then(res => {
    if (!res.ok) throw new Error('JSON file not found');
    return res.json();
  })
  .then(data => {
    const container = document.getElementById('packages-row');
    data.forEach(pkg => {
      const col = document.createElement('div');
      col.className = 'col-10 col-sm-6 col-md-4';
      col.innerHTML = `
        <div class="card shadow rounded-4">
          <img src="../${pkg.image}" class="card-img-top">
          <div class="card-body d-flex flex-column">
            <h4 class="fw-bold">${pkg.title}</h4>
            <span class="badge bg-success-subtle text-dark w-50">${pkg.price}</span>
            <small>${pkg.description}</small>
            <small class="text-success">View details<span> -> </span></small>
            <button class="btn btn-success w-50 mt-3 rounded-pill d-flex align-items-center justify-content-center">
              Book now
            </button>
          </div>
        </div>`;
      container.appendChild(col);
    });
  })
  .catch(err => console.error('Error fetching packages:', err));
