// Import Bootstrap JavaScript
import * as bootstrap from 'bootstrap';

// Import Lucide icons
import { createIcons, icons } from 'lucide';

// Custom JavaScript for the theme
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Bootstrap tooltips
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Initialize Bootstrap popovers
  var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
  });

  // Initialize Lucide icons
  createIcons({ icons });

  // if body doesn't have class .user-logged-in, then for a.login-required[data-bs-toggle=modal], change data-bs-target to #login-modal
  if (!document.body.classList.contains('user-logged-in')) {
    const loginRequiredLinks = document.querySelectorAll('a.login-required[data-bs-toggle="modal"]');
    loginRequiredLinks.forEach(function(link) {
      link.setAttribute('data-bs-target', '#loginModal');
    });
  }

  // if html contains .gin--dark-mode, then add attr data-bs-theme="dark" to html.
  if (document.documentElement.classList.contains('gin--dark-mode')) {
    document.documentElement.setAttribute('data-bs-theme', 'dark');
  }

    // Global function to show disable modal
  window.showDisableModal = function() {
    const modal = new bootstrap.Modal(document.getElementById('disabledModal'));
    modal.show();
  };

  // Add your custom JavaScript here
});