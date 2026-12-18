import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuBtn && mobileMenu) {
    const spans = mobileMenuBtn.querySelectorAll('span');
    
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = !mobileMenu.classList.contains('hidden');
      
      if (isExpanded) {
        // Close menu
        mobileMenu.classList.add('hidden');
        // Reset hamburger icon
        spans[0].style.transform = 'none';
        spans[0].style.marginTop = '0';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
        spans[2].style.marginTop = '0';
      } else {
        // Open menu
        mobileMenu.classList.remove('hidden');
        // Animate to X
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -5px)';
      }
    });
  }
});
