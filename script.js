// Menu Toggle for Mobile
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Menu Data
const menuData = [
  {
    title: "Gà Nướng Mắm Nhĩ",
    image: "images/menu/ga-nuong-lon.jpg",
    description:
      "1 con gà nguyên con nướng với mắm nhĩ đặc trưng + nước chấm + rau sống + dưa góp + lựa chọn xôi hoặc bánh bao chiên. Món ăn đặc sản không thể bỏ qua với hương vị đậm đà, thịt mềm ngọt, da giòn rụm. Được tẩm ướp kỹ lưỡng với công thức gia truyền, mang đến trải nghiệm ẩm thực tuyệt vời.",
    price: "160.000đ",
  },
  {
    title: "Gà Nướng Muối Ớt",
    image: "images/menu/ga-nuong-muot-ot.jpg",
    description:
      "1 con gà nguyên con nướng với muối ớt cay nồng + nước chấm + rau sống + dưa góp + lựa chọn xôi hoặc bánh bao chiên. Con gà được chọn lọc kỹ càng, nướng trên than hồng tạo nên lớp da vàng óng, thịt thấm đều gia vị cay nồng hấp dẫn. Món ăn yêu thích của những ai mê vị cay.",
    price: "160.000đ",
  },
  {
    title: "Vịt Quay Ngũ Vị",
    image: "images/menu/vit-quay.jpg",
    description:
      "1 con vịt nguyên con quay với ngũ vị thơm phức + nước chấm + rau sống + dưa góp + lựa chọn xôi hoặc bánh bao chiên. Vịt quay da giòn tan, thịt mềm ngọt được tẩm ướp với 5 loại gia vị hảo hạng. Công thức ngũ vị truyền thống kết hợp hoàn hảo, mang đến hương vị phong phú, đậm đà từng miếng vịt. Món ăn cao cấp, khó quên!",
    price: "230.000đ",
  },
  {
    title: "Cơm Lam",
    image: "images/menu/com-lam.png",
    description:
      "Cơm lam truyền thống, thơm nức mùi lá dong và nếp dẻo. Món ăn kèm tuyệt vời với gà nướng! Cơm được nấu trong ống tre non, mang hương vị đặc trưng của núi rừng Tây Nguyên, dẻo thơm và bổ dưỡng. Một phần không thể thiếu trong bữa ăn truyền thống.",
    price: "15.000đ/cây",
  },
  {
    title: "Xôi",
    image: "images/menu/xoi.jpg",
    description:
      "Xôi nếp dẻo thơm, bổ dưỡng. Món ăn sáng hoặc kèm với gà nướng đều ngon tuyệt! Xôi được nấu từ gạo nếp cao cấp, dẻo mềm, thơm phức, có thể ăn riêng hoặc kết hợp với các món nướng. Lựa chọn hoàn hảo thay thế cơm lam.",
    price: "20.000đ/phần",
  },
  {
    title: "Bánh Bao Chiên",
    image: "images/menu/banh-bao-chien.jpg",
    description:
      "Bánh bao chiên giòn rụm bên ngoài, mềm mịn bên trong với nhân thịt đậm đà. Món ăn vặt không thể thiếu! Vỏ bánh giòn tan, nhân thịt thơm ngon được gia giảm đậm đà, món ăn yêu thích của mọi lứa tuổi. Có thể ăn kèm với gà nướng hoặc vịt quay.",
    price: "10.000đ/3 cái | 20.000đ/6 cái",
  },
  {
    title: "Pepsi",
    image: "images/menu/pepsi.jpg",
    description:
      "Nước ngọt Pepsi mát lạnh, sảng khoái. Tuyệt vời để giải khát khi thưởng thức món nướng. Pepsi lon/chai phục vụ lạnh giúp xóa tan cảm giác ngấy, giúp bữa ăn thêm trọn vẹn.",
    price: "Liên hệ",
  },
  {
    title: "7Up",
    image: "images/menu/7up.jpg",
    description:
      "Nước ngọt 7Up chanh tươi mát, giải nhiệt cực tốt. Lựa chọn hoàn hảo cho bữa ăn gia đình. Vị chanh tươi mát kết hợp ga tự nhiên tạo cảm giác sảng khoái, phù hợp với mọi lứa tuổi.",
    price: "Liên hệ",
  },
  {
    title: "Bia",
    image: "images/menu/bia.jpg",
    description:
      "Bia lạnh thưởng thức cùng món nướng thơm ngon. Thích hợp cho những buổi sum họp bạn bè. Các loại bia chai/lon được phục vụ mát lạnh, tạo nên không khí vui vẻ cho bữa ăn.",
    price: "Liên hệ",
  },
  {
    title: "Nước Suối",
    image: "images/menu/nuoc-suoi.jpg",
    description:
      "Nước suối tinh khiết, mát lạnh. Lựa chọn lành mạnh cho mọi lứa tuổi. Nước suối đóng chai an toàn, vệ sinh, phù hợp cho trẻ em và người lớn tuổi.",
    price: "Liên hệ",
  },
];

// Modal Functions
let currentMenuItem = null;

function openModal(index) {
  const modal = document.getElementById("menuModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");

  currentMenuItem = menuData[index];

  modalImage.src = currentMenuItem.image;
  modalImage.alt = currentMenuItem.title;
  modalTitle.textContent = currentMenuItem.title;
  modalPrice.textContent = currentMenuItem.price;
  modalDescription.textContent = currentMenuItem.description;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("menuModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function orderFromModal() {
  if (currentMenuItem) {
    orderNow(currentMenuItem.title);
  }
}

// Close modal when clicking outside
document.getElementById("menuModal").addEventListener("click", (e) => {
  if (e.target.id === "menuModal") {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

// Order Function
function orderNow(dishName) {
  // Open Facebook page for ordering
  window.open(
    "https://www.facebook.com/profile.php?id=61582717683448",
    "_blank"
  );

  closeModal();
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Header background change on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)";
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.15)";
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  }
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all elements with data-aos attribute
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll("[data-aos]");
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
});

// Add loading animation for images
const images = document.querySelectorAll("img");
images.forEach((img) => {
  img.addEventListener("load", function () {
    this.style.opacity = "1";
  });
});

// Page load animation
window.addEventListener("load", () => {
  document.body.style.opacity = "1";

  // Hide loading screen after content loaded
  const loadingScreen = document.getElementById("loadingScreen");
  setTimeout(() => {
    loadingScreen.classList.add("hidden");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }, 1500); // Show loading for 1.5 seconds
});

// Menu Filter Function
function filterMenu(category) {
  const menuItems = document.querySelectorAll(".menu-item");
  const tabs = document.querySelectorAll(".menu-tab");

  // Update active tab
  tabs.forEach((tab) => tab.classList.remove("active"));
  event.target.classList.add("active");

  // Filter menu items
  menuItems.forEach((item) => {
    if (category === "all") {
      item.classList.remove("hidden");
      item.style.display = "block";
    } else {
      if (item.classList.contains(category)) {
        item.classList.remove("hidden");
        item.style.display = "block";
      } else {
        item.classList.add("hidden");
        item.style.display = "none";
      }
    }
  });

  // Re-trigger animation
  setTimeout(() => {
    const visibleItems = document.querySelectorAll(".menu-item:not(.hidden)");
    visibleItems.forEach((item, index) => {
      item.style.animation = "none";
      setTimeout(() => {
        item.style.animation = `fadeIn 0.6s ease forwards ${index * 0.1}s`;
      }, 10);
    });
  }, 50);
}

// Prevent right-click on images (optional - uncomment if needed)
// document.addEventListener('contextmenu', (e) => {
//     if (e.target.tagName === 'IMG') {
//         e.preventDefault();
//     }
// });

console.log("🍗 Gà Nướng Mắm Nhĩ Nhi Nhi - Website loaded successfully!");

// =====================================================
// HERO SLIDER FUNCTIONALITY
// =====================================================

let currentHeroSlide = 0;
let heroSlideInterval;

function changeHeroSlide() {
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  
  if (!heroSlides.length) return;
  
  // Remove active class from current slide
  heroSlides[currentHeroSlide].classList.remove('active');
  if (heroDots[currentHeroSlide]) {
    heroDots[currentHeroSlide].classList.remove('active');
  }
  
  // Move to next slide
  currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
  
  // Add active class to new slide
  heroSlides[currentHeroSlide].classList.add('active');
  if (heroDots[currentHeroSlide]) {
    heroDots[currentHeroSlide].classList.add('active');
  }
}

// Auto-play hero slider (change every 5 seconds)
function startHeroSlider() {
  heroSlideInterval = setInterval(changeHeroSlide, 5000);
}

// Click handler for hero dots
function setupHeroIndicators() {
  const heroDots = document.querySelectorAll('.hero-dot');
  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const heroSlides = document.querySelectorAll('.hero-slide');
      
      // Remove active from all
      heroSlides.forEach(slide => slide.classList.remove('active'));
      heroDots.forEach(d => d.classList.remove('active'));
      
      // Set new active
      currentHeroSlide = index;
      heroSlides[currentHeroSlide].classList.add('active');
      heroDots[currentHeroSlide].classList.add('active');
      
      // Reset timer
      clearInterval(heroSlideInterval);
      startHeroSlider();
    });
  });
}

// Start hero slider on page load
document.addEventListener('DOMContentLoaded', () => {
  startHeroSlider();
  setupHeroIndicators();
});

// =====================================================
// IMAGE SLIDER FUNCTIONALITY
// =====================================================

let currentSlideIndex = 0;
let slideInterval;

// Auto-play slider
function autoPlaySlider() {
  slideInterval = setInterval(() => {
    changeSlide(1);
  }, 5000); // Change slide every 5 seconds
}

// Change slide by direction (-1 for previous, 1 for next)
function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  
  if (!slides.length) return;
  
  // Remove active class from current slide
  slides[currentSlideIndex].classList.remove('active');
  dots[currentSlideIndex].classList.remove('active');
  
  // Update index
  currentSlideIndex += direction;
  
  // Loop around
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  } else if (currentSlideIndex < 0) {
    currentSlideIndex = slides.length - 1;
  }
  
  // Add active class to new slide
  slides[currentSlideIndex].classList.add('active');
  dots[currentSlideIndex].classList.add('active');
  
  // Reset auto-play timer
  clearInterval(slideInterval);
  autoPlaySlider();
}

// Go to specific slide by index
function currentSlide(index) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  
  if (!slides.length) return;
  
  // Remove active class from current slide
  slides[currentSlideIndex].classList.remove('active');
  dots[currentSlideIndex].classList.remove('active');
  
  // Update index
  currentSlideIndex = index;
  
  // Add active class to new slide
  slides[currentSlideIndex].classList.add('active');
  dots[currentSlideIndex].classList.add('active');
  
  // Reset auto-play timer
  clearInterval(slideInterval);
  autoPlaySlider();
}

// Initialize slider on page load
document.addEventListener('DOMContentLoaded', () => {
  // Start auto-play
  autoPlaySlider();
  
  // Pause on hover
  const sliderContainer = document.querySelector('.slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
      autoPlaySlider();
    });
  }
    // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
      changeSlide(1);
    }
  });
});

// Scroll to Top Button
const scrollToTopBtn = document.getElementById('scrollToTop');

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.classList.add('visible');
  } else {
    scrollToTopBtn.classList.remove('visible');
  }
});

// Scroll to top when clicked
scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
