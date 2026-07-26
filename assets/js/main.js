document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".navbar__toggle");
  var menu = document.querySelector(".navbar__menu");
  var links = document.querySelectorAll(".navbar__link");

  if (!toggle || !menu) return;

  function closeMenu() {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    menu.classList.toggle("is-open", !isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      links.forEach(function (item) {
        item.classList.remove("is-active");
      });
      link.classList.add("is-active");
      closeMenu();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  // highlight the section currently in view
  var sections = [];
  links.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push(section);
  });

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        links.forEach(function (link) {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.classList.add("is-active");
          } else {
            link.classList.remove("is-active");
          }
        });
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
});
