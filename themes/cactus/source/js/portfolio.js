(function() {
  "use strict";

  var filters = document.querySelectorAll(".portfolio-filter");
  var cards = document.querySelectorAll(".portfolio-card");
  var grid = document.querySelector(".portfolio-grid");
  var wechat = document.querySelector(".portfolio-wechat");

  if (wechat) {
    document.addEventListener("click", function(event) {
      if (wechat.open && !wechat.contains(event.target)) {
        wechat.open = false;
      }
    });
  }

  if (!filters.length || !cards.length) return;

  if (window.ResizeObserver) {
    var updateSpans = function() {
      var style = getComputedStyle(grid);
      var gap = parseFloat(style.columnGap);
      var columns = style.gridTemplateColumns.split(" ").length;
      var visibleIndex = 0;
      cards.forEach(function(card) {
        if (!card.hidden) {
          var span = Math.ceil(card.getBoundingClientRect().height + gap);
          card.style.gridColumnStart = (visibleIndex++ % columns) + 1;
          card.style.gridRowEnd = "span " + span;
        }
      });
    };
    updateSpans();
    grid.classList.add("is-masonry");
    var observer = new ResizeObserver(updateSpans);
    cards.forEach(function(card) { observer.observe(card); });
  }

  filters.forEach(function(filter) {
    filter.addEventListener("click", function() {
      var selectedCategory = filter.getAttribute("data-filter");

      filters.forEach(function(item) {
        var isSelected = item === filter;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });

      cards.forEach(function(card) {
        var categories = card.getAttribute("data-category").split(" ");
        var isVisible = selectedCategory === "all" || categories.includes(selectedCategory);
        card.hidden = !isVisible;
      });
      if (updateSpans) updateSpans();
    });
  });
})();
