// Route form validation

document.getElementById("routeForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop form submit

    const from = document.getElementById("fromPlace").value.trim();
    const to = document.getElementById("toPlace").value.trim();

    if (from === "" || to === "") {
        alert("Please fill the field");
        return;
    }

    // If fields are filled → go to next page
    window.location.href = "datetime.html";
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