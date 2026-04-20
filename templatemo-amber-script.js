/*

JavaScript Document

TemplateMo 615 Amber Folio

https://templatemo.com/tm-615-amber-folio

*/

// Coverflow Class
class PhotoCoverflow {
   constructor() {
      this.items = document.querySelectorAll('.coverflow-item');
      this.indicators = document.querySelectorAll('.indicator');
      this.currentIndex = Math.floor(this.items.length / 2); // ابدأ من النص
      this.totalItems = this.items.length;
      this.isPlaying = false;
      this.autoPlayInterval = null;
      this.autoPlaySpeed = 4000;

      this.init();
   }

   init() {
      this.updateCoverflow();
      this.bindEvents();
   }

   bindEvents() {
      // Navigation buttons
      document.getElementById('prevBtn').addEventListener('click', () => this.prev());
      document.getElementById('nextBtn').addEventListener('click', () => this.next());
      document.getElementById('playPauseBtn').addEventListener('click', () => this.toggleAutoPlay());

      // Indicator clicks
      this.indicators.forEach((indicator, index) => {
         indicator.addEventListener('click', () => this.goTo(index));
      });

      // Item clicks
      this.items.forEach((item, index) => {
         item.addEventListener('click', () => {
            if (index === this.currentIndex) {
               // إذا ضغطت على العنصر الأوسط
               console.log('مركز الصورة مضغوط');
            } else {
               this.goTo(index);
            }
         });
      });

      // Keyboard navigation
      document.addEventListener('keydown', (e) => {
         if (e.key === 'ArrowLeft') this.prev();
         if (e.key === 'ArrowRight') this.next();
         if (e.key === ' ') {
            e.preventDefault();
            this.toggleAutoPlay();
         }
      });

      // Touch/swipe support - محسن للموبايل
      let startX = 0;
      let startY = 0;
      const container = document.getElementById('coverflowContainer');

      container.addEventListener('touchstart', (e) => {
         startX = e.touches[0].clientX;
         startY = e.touches[0].clientY;
      }, { passive: true });

      container.addEventListener('touchend', (e) => {
         if (!startX || !startY) return;

         const endX = e.changedTouches[0].clientX;
         const endY = e.changedTouches[0].clientY;
         const diffX = startX - endX;
         const diffY = startY - endY;

         // تحسين حساسية السحب في الموبايل
         if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
            if (diffX > 0) {
               this.next();
            } else {
               this.prev();
            }
         }

         startX = 0;
         startY = 0;
      }, { passive: true });

      // Handle window resize (both width and height)
      let resizeTimer;
      window.addEventListener('resize', () => {
         clearTimeout(resizeTimer);
         resizeTimer = setTimeout(() => {
            this.updateCoverflow();
         }, 100);
      });

      // Mouse wheel support
      container.addEventListener('wheel', (e) => {
         e.preventDefault();
         if (e.deltaY > 0) {
            this.next();
         } else {
            this.prev();
         }
      }, { passive: false });
   }

   updateCoverflow() {
      const isMobile = window.innerWidth <= 768;
      const isSmallMobile = window.innerWidth <= 480;
      const viewportHeight = window.innerHeight;

      // Dynamic spacing based on viewport height and width
      let baseSpacing = 220;

      // Adjust spacing based on viewport height
      if (viewportHeight > 900) {
         baseSpacing = 250;
      } else if (viewportHeight < 768) {
         baseSpacing = 180;
      }

      // Further adjust for mobile
      if (isSmallMobile) {
         baseSpacing = Math.min(baseSpacing * 0.7, 140);
      } else if (isMobile) {
         baseSpacing = Math.min(baseSpacing * 0.8, 170);
      }

      this.items.forEach((item, index) => {
         let offset = index - this.currentIndex;

         // Handle looping
         if (offset > this.totalItems / 2) {
            offset -= this.totalItems;
         } else if (offset < -this.totalItems / 2) {
            offset += this.totalItems;
         }

         let translateX = offset * baseSpacing;
         let translateZ = 0;
         let rotateY = 0;
         let scale = 1;
         let opacity = 1;

         if (offset === 0) {
            // Center item - الأكبر والأوضح
            translateZ = 120;
            scale = 1.12;
            opacity = 1;
         } else if (Math.abs(offset) === 1) {
            translateZ = 20;
            rotateY = offset * -45;
            scale = 0.88;
            opacity = 0.75;
         } else if (Math.abs(offset) === 2) {
            translateZ = -80;
            rotateY = offset * -55;
            scale = 0.75;
            opacity = 0.55;
         } else if (Math.abs(offset) === 3) {
            translateZ = -140;
            rotateY = offset * -65;
            scale = 0.65;
            opacity = 0.35;
         } else {
            translateZ = -200;
            rotateY = offset * -75;
            scale = 0.55;
            opacity = 0.25;
         }

         item.style.transform = `
            translate(-50%, -50%) 
            translateX(${translateX}px) 
            translateZ(${translateZ}px) 
            rotateY(${rotateY}deg) 
            scale(${scale})
         `;
         item.style.opacity = opacity;
         item.style.zIndex = this.totalItems - Math.abs(offset);
      });

      // Update indicators
      this.indicators.forEach((indicator, index) => {
         indicator.classList.toggle('active', index === this.currentIndex);
      });
   }

   toggleAutoPlay() {
      const playPauseBtn = document.getElementById('playPauseBtn');

      if (this.isPlaying) {
         this.stopAutoPlay();
         playPauseBtn.innerHTML = '▶';
         playPauseBtn.classList.remove('playing');
      } else {
         this.startAutoPlay();
         playPauseBtn.innerHTML = '❚❚';
         playPauseBtn.classList.add('playing');
      }
   }

   startAutoPlay() {
      this.isPlaying = true;
      this.autoPlayInterval = setInterval(() => {
         this.next();
      }, this.autoPlaySpeed);
   }

   stopAutoPlay() {
      this.isPlaying = false;
      if (this.autoPlayInterval) {
         clearInterval(this.autoPlayInterval);
         this.autoPlayInterval = null;
      }
   }

   prev() {
      this.currentIndex = (this.currentIndex - 1 + this.totalItems) % this.totalItems;
      this.updateCoverflow();
   }

   next() {
      this.currentIndex = (this.currentIndex + 1) % this.totalItems;
      this.updateCoverflow();
   }

   goTo(index) {
      this.currentIndex = index;
      this.updateCoverflow();
   }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
   // Initialize Coverflow
   if (document.querySelector('.coverflow-item')) {
      new PhotoCoverflow();
   }

   // Hide loading screen
   const loadingScreen = document.getElementById('loadingScreen');
   if (loadingScreen) {
      setTimeout(() => {
         loadingScreen.classList.add('hidden');
      }, 1200);
   }

   // Header scroll effect
   const header = document.getElementById('header');
   if (header) {
      window.addEventListener('scroll', () => {
         if (window.scrollY > 50) {
            header.classList.add('scrolled');
         } else {
            header.classList.remove('scrolled');
         }
      }, { passive: true });
   }

   // Mobile menu toggle - نسخة محسنة للموبايل
   const menuToggle = document.getElementById('menuToggle');
   const navMenu = document.getElementById('navMenu');

   if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', (e) => {
         e.stopPropagation();
         menuToggle.classList.toggle('active');
         navMenu.classList.toggle('active');
         
         // منع scroll للخلفية لما المنيو مفتوح
         document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
         document.body.style.position = navMenu.classList.contains('active') ? 'fixed' : '';
      });

      // إغلاق المنيو لما نضغط على رابط
      document.querySelectorAll('.nav-menu a').forEach(link => {
         link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            document.body.style.position = '';
         });
      });

      // إغلاق المنيو لما نضغط خارجها
      document.addEventListener('click', (e) => {
         if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            document.body.style.position = '';
         }
      });
   }

   // Smooth scrolling for anchor links
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
         e.preventDefault();
         const targetId = this.getAttribute('href');
         const target = document.querySelector(targetId);
         
         if (target) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
               top: targetPosition,
               behavior: 'smooth'
            });

            // إغلاق المنيو الموبايل
            if (menuToggle && navMenu) {
               menuToggle.classList.remove('active');
               navMenu.classList.remove('active');
               document.body.style.overflow = '';
               document.body.style.position = '';
            }
         }
      });
   });

   // Active menu highlighting on scroll
   const sections = document.querySelectorAll('section[id]');
   const navLinks = document.querySelectorAll('.nav-menu a');

   const updateActiveMenu = () => {
      let current = '';
      const scrollPosition = window.pageYOffset + 100;

      sections.forEach(section => {
         if (scrollPosition >= section.offsetTop) {
            current = section.getAttribute('id');
         }
      });

      navLinks.forEach(link => {
         link.classList.remove('active');
         if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
         }
      });
   };

   window.addEventListener('scroll', updateActiveMenu, { passive: true });
   updateActiveMenu(); // تشغيل عند التحميل

   // Reveal animations on scroll - محسن
   const revealElements = document.querySelectorAll('.reveal');

   const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
         if (entry.isIntersecting) {
            entry.target.classList.add('active');
         }
      });
   }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
   });

   revealElements.forEach(el => revealObserver.observe(el));

   // Fallback للـ reveal animations
   const revealOnScrollFallback = () => {
      revealElements.forEach(element => {
         const elementTop = element.getBoundingClientRect().top;
         const elementVisible = 150;

         if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
         }
      });
   };

   window.addEventListener('scroll', revealOnScrollFallback, { passive: true });
   revealOnScrollFallback();

   // تحسين الأداء - Pause autoplay عند scroll
   let scrollTimeout;
   window.addEventListener('scroll', () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
         // إعادة تشغيل autoplay بعد توقف الـ scroll
      }, 2000);
   }, { passive: true });

   // Performance optimization - requestAnimationFrame للـ scroll events
   let ticking = false;
   function requestTick() {
      if (!ticking) {
         requestAnimationFrame(() => {
            updateActiveMenu();
            revealOnScrollFallback();
            ticking = false;
         });
         ticking = true;
      }
   }

   window.addEventListener('scroll', requestTick, { passive: true });

   // PWA-like features - إضافة للـ home screen
   let deferredPrompt;
   window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
   });

   console.log('🎉 So-Sweets Portfolio محمل بنجاح! 🚀');
});

// Global functions للاستخدام الخارجي
window.SoSweets = {
   nextImage: () => {
      if (window.photoCoverflow) {
         window.photoCoverflow.next();
      }
   },
   prevImage: () => {
      if (window.photoCoverflow) {
         window.photoCoverflow.prev();
      }
   },
   togglePlay: () => {
      if (window.photoCoverflow) {
         window.photoCoverflow.toggleAutoPlay();
      }
   }
};

// إضافة Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    // ... باقي الكود الموجود ...

    // Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // تحقق من الثيم المحفوظ أو تفضيل المتصفح
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.querySelector('.fa-sun').style.display = 'none';
        themeToggle.querySelector('.fa-moon').style.display = 'block';
    }
    
    // Toggle Theme
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        const isLight = body.classList.contains('light-mode');
        
        // تبديل الأيقونات
        const sunIcon = themeToggle.querySelector('.fa-sun');
        const moonIcon = themeToggle.querySelector('.fa-moon');
        
        if (isLight) {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
            localStorage.setItem('theme', 'light');
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
            localStorage.setItem('theme', 'dark');
        }
        
        // إضافة تأثير انتقال سلس
        document.documentElement.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    });
    
    // اتباع تفضيلات نظام المستخدم تلقائياً
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                body.classList.add('light-mode');
                themeToggle.querySelector('.fa-sun').style.display = 'none';
                themeToggle.querySelector('.fa-moon').style.display = 'block';
            } else {
                body.classList.remove('light-mode');
                themeToggle.querySelector('.fa-sun').style.display = 'block';
                themeToggle.querySelector('.fa-moon').style.display = 'none';
            }
        }
    });
});













