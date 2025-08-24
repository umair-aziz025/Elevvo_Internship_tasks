const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');

let isOpen = true;
toggleBtn.addEventListener('click', () => {
  isOpen = !isOpen;
  sidebar.classList.toggle('closed', !isOpen);
});

// Responsive: close sidebar by default on mobile
if (window.innerWidth < 700) {
  isOpen = false;
  sidebar.classList.add('closed');
}
