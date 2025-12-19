// Query form validation

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    // Hide form
    this.classList.add("d-none");

    // Show success message
    document.getElementById("successMessage").classList.remove("d-none");
  } else {
    alert("Please fill in all the fields.");
  }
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