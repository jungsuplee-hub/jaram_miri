(() => {
  // One date-ordered list; the type and year controls only narrow it down.
  const controls = Array.from(document.querySelectorAll('.archive-filter'));
  const yearSelect = document.querySelector('#archive-year');
  const section = document.querySelector('.archive-section');
  const cards = Array.from(document.querySelectorAll('.archive-section [data-gallery-card]'));
  const heading = document.querySelector('#archive-section-title');
  const description = document.querySelector('#archive-section-description');
  const count = document.querySelector('.archive-section-count');
  const output = document.querySelector('#archive-result');
  const empty = document.querySelector('#archive-empty');
  if (!controls.length || !section) return;

  let selectedCategory = 'all';
  const update = () => {
    let total = 0;
    const selectedYear = yearSelect?.value || 'all';
    controls.forEach(button => {
      const isSelected = button.dataset.category === selectedCategory;
      button.classList.toggle('is-active', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
      if (!isSelected) return;
      if (heading) heading.textContent = button.dataset.label;
      if (description) description.textContent = button.dataset.description;
    });
    cards.forEach(card => {
      const match = (selectedCategory === 'all' || card.dataset.galleryCategory === selectedCategory)
        && (selectedYear === 'all' || card.dataset.galleryYear === selectedYear);
      card.hidden = !match;
      if (match) {
        total += 1;
        card.classList.add('is-visible');
      }
    });
    section.hidden = total === 0;
    if (count) count.firstChild.textContent = String(total);
    if (empty) empty.hidden = total > 0;
    if (output) {
      const everything = selectedCategory === 'all' && selectedYear === 'all';
      output.textContent = (everything ? '전체 활동 사례 ' : '선택한 조건의 활동 사례 ') + total + '건 · 최신순';
    }
  };
  controls.forEach(button => button.addEventListener('click', () => {
    selectedCategory = button.dataset.category;
    update();
  }));
  yearSelect?.addEventListener('change', update);
  update();
})();
