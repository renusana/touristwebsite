
// Passenger counter
let count = 1;

function updateCount(value) {
    count += value;
    if (count < 1) count = 1;
    document.getElementById("passengerCount").value = count;
}

// Form validation
document.getElementById("routeForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const passengers = parseInt(document.getElementById("passengerCount").value);

    // Empty field check
    if (name === "" || email === "" || phone === "") {
        alert("Please fill all the fields");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    // Phone validation (10 digits)
    if (!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number");
        return;
    }

    // Passenger count
    if (passengers < 1) {
        alert("Please select number of passengers");
        return;
    }

    // SUCCESS → Navigate
    window.location.href = "confirmation.html";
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