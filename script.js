
/* =========================================
   01. DOM ELEMENTS
========================================= */

const body = document.body;

const introLoader = document.getElementById("introLoader");
const loadingPercent = document.getElementById("loadingPercent");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");


/* =========================================
   02. INTRO LOADING SCREEN
========================================= */

function startIntro() {

  let progress = 0;

  const loadingDuration = 2300;
  const startTime = performance.now();

  function updateLoading(currentTime) {

    const elapsed = currentTime - startTime;

    progress = Math.min(
      Math.floor((elapsed / loadingDuration) * 100),
      100
    );

    if (loadingPercent) {

      loadingPercent.textContent =
        String(progress).padStart(2, "0") + "%";

    }

    if (progress < 100) {

      requestAnimationFrame(updateLoading);

    } else {

      setTimeout(() => {

        if (introLoader) {
          introLoader.classList.add("is-leaving");
        }

        body.classList.remove("is-loading");
        body.classList.add("is-entered");

        setTimeout(() => {

          if (introLoader) {
            introLoader.style.display = "none";
          }

        }, 1000);

      }, 300);

    }

  }

  requestAnimationFrame(updateLoading);

}

window.addEventListener("load", startIntro);


/* =========================================
   03. MOBILE NAVIGATION
========================================= */

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  // Tutup menu setelah link dipilih

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

  // Tutup menu jika klik di luar navigasi

  document.addEventListener("click", event => {

    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {

      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

}


/* =========================================
   04. PORTFOLIO TAB SYSTEM
========================================= */

const tabButtons = document.querySelectorAll(".tab");

const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(button => {

  button.addEventListener("click", () => {

    const targetTab = button.dataset.tab;

    // Hapus status aktif dari seluruh tombol

    tabButtons.forEach(tab => {

      tab.classList.remove("active");

      tab.setAttribute(
        "aria-selected",
        "false"
      );

    });

    // Hapus panel aktif

    tabPanels.forEach(panel => {

      panel.classList.remove("active");

    });

    // Aktifkan tombol yang dipilih

    button.classList.add("active");

    button.setAttribute(
      "aria-selected",
      "true"
    );

    // Aktifkan panel tujuan

    const selectedPanel = document.getElementById(targetTab);

    if (selectedPanel) {

      selectedPanel.classList.remove("active");

      // Memicu ulang animasi panel

      void selectedPanel.offsetWidth;

      selectedPanel.classList.add("active");

    }

  });

});


/* =========================================
   05. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  }

);

revealElements.forEach(element => {

  revealObserver.observe(element);

});


/* =========================================
   06. ACTIVE NAVIGATION ON SCROLL
========================================= */

const pageSections = document.querySelectorAll(
  "main section[id]"
);

const navigationLinks = document.querySelectorAll(
  ".nav-links a"
);

const sectionObserver = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const currentId = entry.target.id;

        navigationLinks.forEach(link => {

          link.classList.remove("active");

          if (
            link.getAttribute("href") === "#" + currentId
          ) {

            link.classList.add("active");

          }

        });

      }

    });

  },

  {
    rootMargin: "-35% 0px -55% 0px"
  }

);

pageSections.forEach(section => {

  sectionObserver.observe(section);

});


/* =========================================
   07. CONTACT FORM
========================================= */

/*
  Form menggunakan mailto.
  Saat tombol diklik, aplikasi email pengguna
  akan terbuka dengan pesan yang sudah diisi.

  Ganti EMAIL_TUJUAN dengan alamat email kamu.
*/

const destinationEmail = "EMAIL_TUJUAN@gmail.com";

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Validasi sederhana

    if (!name || !email || !message) {

      if (formNote) {

        formNote.textContent =
          "Mohon lengkapi seluruh kolom terlebih dahulu.";

      }

      return;

    }

    // Membuat isi email

    const subject = encodeURIComponent(
      "Portfolio Contact - " + name
    );

    const bodyMessage = encodeURIComponent(
      "Halo Nesa,\n\n" +
      message +
      "\n\nNama: " + name +
      "\nEmail pengirim: " + email
    );

    const mailtoLink =
      "mailto:" + destinationEmail +
      "?subject=" + subject +
      "&body=" + bodyMessage;

    if (formNote) {

      formNote.textContent =
        "Membuka aplikasi email untuk mengirim pesan...";

    }

    // Membuka aplikasi email

    window.location.href = mailtoLink;

  });

}


/* =========================================
   08. SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {

      event.preventDefault();

      targetElement.scrollIntoView({

        behavior: "smooth",
        block: "start"

      });

      history.replaceState(null, "", targetId);

    }

  });

});


/* =========================================
   09. IMAGE LOADING CHECK
========================================= */

const profileImage = document.querySelector(
  ".portrait-placeholder img"
);

if (profileImage) {

  profileImage.addEventListener("error", () => {

    console.warn(
      "Foto profil tidak ditemukan. Periksa folder assets."
    );

  });

}


/* =========================================
   10. FOOTER YEAR
========================================= */

const footerYear = document.querySelector(
  ".footer-bottom span:first-child"
);

if (footerYear) {

  footerYear.textContent =
    "© " + new Date().getFullYear() + " NESA NOVARITA";

}


/* =========================================
   11. CARD CURSOR SPOTLIGHT
   ABOUT + ASSIGNMENTS + TECH STACK
========================================= */

const interactiveCards = document.querySelectorAll(

  ".about-main, " +
  ".stat-card, " +
  ".assignment-card, " +
  ".tech-grid > div"

);

interactiveCards.forEach(card => {

  card.addEventListener("mousemove", event => {

    const rect = card.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    card.style.setProperty(
      "--mouse-x",
      `${mouseX}px`
    );

    card.style.setProperty(
      "--mouse-y",
      `${mouseY}px`
    );

  });

  card.addEventListener("mouseleave", () => {

    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");

  });

});


/* =========================================
   12. PAGE READY
========================================= */

console.log(
  "Nesa Novarita Portfolio Website Loaded Successfully."
);
