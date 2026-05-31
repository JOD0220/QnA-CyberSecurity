/* =========================================
   Security Interview QA — script.js
   ========================================= */

// Active category filter (default = show all)
let activeCat = 'all';

/**
 * filterCat — called when a filter button is clicked
 * @param {string} cat   - category key ('all' | 'net' | 'web' | 'api' | 'mob' | 'thk')
 * @param {HTMLElement} btn - the button that was clicked
 */
function filterCat(cat, btn) {
  activeCat = cat;

  // Toggle active class on filter buttons
  document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Re-run card filtering
  filterCards();
}

/**
 * filterCards — filters cards by active category AND search query
 * Called on every keypress in the search box, and after filterCat()
 */
function filterCards() {
  const query    = document.getElementById('search').value.toLowerCase();
  const sections = document.querySelectorAll('.section');
  let anyVisible = false;

  sections.forEach(section => {
    const sectionCat  = section.dataset.cat;
    const catMatches  = activeCat === 'all' || sectionCat === activeCat;
    let sectionHasCard = false;

    // Show / hide individual cards
    section.querySelectorAll('.card').forEach(card => {
      const textMatches = card.textContent.toLowerCase().includes(query);
      const show        = catMatches && textMatches;

      card.style.display = show ? '' : 'none';

      if (show) {
        sectionHasCard = true;
        anyVisible     = true;
      }
    });

    // Hide entire section if no cards are visible in it
    section.style.display = sectionHasCard ? '' : 'none';
  });

  // Show "no results" message if nothing is visible
  document.getElementById('noResults').style.display = anyVisible ? 'none' : 'block';
}
