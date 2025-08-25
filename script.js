
  function closeBanner() {
  document.getElementById("top-banner").style.display = "none";
}

  
  function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('open');
  }

  const slides = document.getElementById("slideImages");
  const dotsContainer = document.getElementById("dotContainer");
  const totalSlides = slides.children.length;

  let currentIndex = 0;
  let autoSlide;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.onclick = () => moveToSlide(i);
    dotsContainer.appendChild(dot);
  }

  const updateSlider = () => {
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
    const allDots = document.querySelectorAll(".dot");
    allDots.forEach(dot => dot.classList.remove("active"));
    allDots[currentIndex].classList.add("active");
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  };

  const moveToSlide = (index) => {
    currentIndex = index;
    updateSlider();
  };

  const startAutoSlide = () => {
    autoSlide = setInterval(nextSlide, 3000);
  };

  const stopAutoSlide = () => {
    clearInterval(autoSlide);
  };

  // Start auto slide
  startAutoSlide();

  // Stop auto slide on hover
  document.querySelector(".slider-container").addEventListener("mouseenter", stopAutoSlide);
  document.querySelector(".slider-container").addEventListener("mouseleave", startAutoSlide);

  // Initialize
  updateSlider();


 const slider = document.getElementById("slider");
  const cardWidth = 320; // width + margin
  let currentIndex2 = 0;

  function slideNext() {
    const maxIndex = slider.children.length - 3;
    if (currentIndex2 < maxIndex) {
      currentIndex2++;
      sliderUpdate();
    }
  }

  function slidePrev() {
    if (currentIndex2 > 0) {
      currentIndex2--;
      sliderUpdate();
    }
  }

  function sliderUpdate() {
    slider.style.transform = `translateX(-${currentIndex2 * cardWidth}px)`;
  }