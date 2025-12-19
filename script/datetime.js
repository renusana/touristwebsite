// form validation

document.getElementById("routeForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop default submit

    const travelDate = document.querySelector('input[type="date"]').value;
    const departureTime = document.querySelector('input[type="time"]').value;

    if (travelDate === "" || departureTime === "") {
        alert("Please fill the date and time");
        return;
    }

    // If both fields are filled
    window.location.href = "passengerinfo.html";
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