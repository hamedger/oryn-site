/* BookAPT widget for orynsolutions.io: two buttons, one script.
   [data-demo] opens the estimate panel titled "Get a Demo".
   [data-book] opens the booking panel.
   If the widget hasn't loaded, the link's own href (email / phone) is used. */
window.BookAPTConfig = {
  businessId: 'qRBf1GuWZtQIiFfiQDrMAtL3mpE2',
  widgetType: 'booking',
  position: 'button',
  embedMode: 'fullscreen',
  theme: 'default',
  buttonText: 'Book Appointment',
  buttonColor: '#1d3557',
  showPoweredBy: true,
  hideFloatingButton: true
};

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-demo], [data-book]');
  if (!el || !window.bookaptWidget) return;
  e.preventDefault();
  var c = window.BookAPTConfig;
  var toggle = document.getElementById('nav-toggle');
  if (toggle) toggle.checked = false;
  if (el.hasAttribute('data-demo')) {
    c.widgetType = 'estimate';
    c.buttonText = 'Get a Demo';
    window.bookaptWidget.openEstimate();
  } else {
    c.widgetType = 'booking';
    c.buttonText = 'Book Appointment';
    window.bookaptWidget.openBooking();
  }
});
