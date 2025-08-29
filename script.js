// Hamburger menu
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileText = document.getElementById('navbar-menu');
  
  hamburger.addEventListener('click', () => {
    mobileText.classList.toggle('show');
  });

  // Project slider
  const slides = document.querySelectorAll('.my-pjrt-slider');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentIndex = 0;

  function showSlide(index, direction = null) {
    if (index === currentIndex) return;

    const currentSlide = slides[currentIndex];
    const nextSlide = slides[index];

    slides.forEach(slide => {
      slide.classList.remove('active', 'slide-in-left', 'slide-in-right', 'slide-out-left', 'slide-out-right');
    });

    if (direction === 'next') {
      currentSlide.classList.add('slide-out-left');
      nextSlide.classList.add('slide-in-right');
    } else if (direction === 'prev') {
      currentSlide.classList.add('slide-out-right');
      nextSlide.classList.add('slide-in-left');
    }

    nextSlide.classList.add('active');
    currentIndex = index;
  }

  prevBtn?.addEventListener('click', () => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(prevIndex, 'prev');
  });

  nextBtn?.addEventListener('click', () => {
    const nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex, 'next');
  });

  // Inisialisasi slide pertama
  if (slides.length > 0) {
    slides[currentIndex].classList.add('active');
  }

  // Fade animate
  const fadeElements = document.querySelectorAll('.fade-animate');
  let lastScrollY = window.scrollY;

  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const isScrollingDown = window.scrollY > lastScrollY;
      const el = entry.target;

      if (entry.isIntersecting) {
        el.classList.remove('show-up', 'show-down', 'from-up');
        if (isScrollingDown) {
          el.classList.add('show-down');
        } else {
          el.classList.add('from-up', 'show-up');
        }
      } else {
        el.classList.remove('show-up', 'show-down', 'from-up');
      }

      lastScrollY = window.scrollY;
    });
  }, { threshold: 0.3 });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // Once-only show animation
  const animatedElements = document.querySelectorAll(".animate");

  const onceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        onceObserver.unobserve(entry.target); // hanya animasi 1x
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => onceObserver.observe(el));
});
