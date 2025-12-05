    function fixTicker() {
        const track = document.querySelector(".ticker-track");
        const wrapper = document.querySelector(".ticker-wrapper");

        let trackWidth = track.scrollWidth;
        let wrapperWidth = wrapper.offsetWidth;

        while (trackWidth < wrapperWidth * 2) {
          track.querySelectorAll(".ticker-item").forEach((item) => {
            const clone = item.cloneNode(true);
            track.appendChild(clone);
          });
          trackWidth = track.scrollWidth;
        }
      }

      window.addEventListener("load", fixTicker);

      // navbar
      const nav = document.querySelector("nav");
      const originalHeight = nav.offsetHeight;
      const shrinkHeight = 70;

      nav.style.transition = "height .25s ease";

      window.addEventListener("scroll", () => {
        if (window.scrollY > 10) {
          nav.style.height = shrinkHeight + "px";
        } else {
          nav.style.height = originalHeight + "px";
        }
      });

      // dropdown
      const dropdowns = document.querySelectorAll(".dropdown");

      dropdowns.forEach((drop) => {
        const btn = drop.querySelector(".ddBtn");
        const menu = drop.querySelector(".ddMenu");

        // Show menu on hover
        btn.addEventListener("mouseenter", () => {
          menu.classList.remove("hidden");
        });

        // Keep open when hovering menu
        menu.addEventListener("mouseenter", () => {
          menu.classList.remove("hidden");
        });

        // Hide when leaving button
        btn.addEventListener("mouseleave", () => {
          setTimeout(() => {
            if (!menu.matches(":hover")) {
              menu.classList.add("hidden");
            }
          }, 100);
        });

        // Hide when leaving menu
        menu.addEventListener("mouseleave", () => {
          menu.classList.add("hidden");
        });
      });