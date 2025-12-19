// Scrollbar dynamically first div section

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

/* Enable for both sections */
enableDragScroll('.scroll-area');
enableDragScroll('.scroll-container');

// Bell icon notification

const bell = document.getElementById('notifyBell');

  const popover = new bootstrap.Popover(bell, {
    trigger: 'click',
    customClass: 'popover-success-wrapper'
  });

  function hidePopover() {
    popover.hide();
  }