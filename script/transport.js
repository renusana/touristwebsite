// transport functionality

function selectTransport(selectedCard) {
    document.querySelectorAll('.transport-card').forEach(card => {
        card.classList.remove('active');
    });
    selectedCard.classList.add('active');
}

// Navigate the next page Continue Button

let selectedTransport = "Train"; // default

function selectTransport(card) {
    document.querySelectorAll('.transport-card').forEach(c => {
        c.classList.remove('active');
    });

    card.classList.add('active');

    // Get selected transport name
    selectedTransport = card.querySelector('h4').innerText;
}

// CONTINUE BUTTON
document.getElementById("continueBtn").addEventListener("click", function () {

    if (!selectedTransport) {
        alert("Please select a transport type");
        return;
    }

    // OPTIONAL: Store selection for next page
    localStorage.setItem("transportType", selectedTransport);

    // Navigate to route page
    window.location.href = "route.html";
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