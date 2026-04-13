document.addEventListener('DOMContentLoaded', () => {
  // Sidebar Toggle
  const sidebarToggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');

  if (sidebarToggleBtn && sidebar) {
    sidebarToggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024 && sidebar && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && e.target !== sidebarToggleBtn && !sidebarToggleBtn.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });

  // Tab switching logic (for prototype sub-pages)
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active from all
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active to clicked
      item.classList.add('active');

      const targetId = item.getAttribute('data-target');
      if (targetId) {
        tabContents.forEach(content => {
          content.classList.add('hidden');
          if (content.id === targetId) {
            content.classList.remove('hidden');
          }
        });
      }
    });
  });
});
