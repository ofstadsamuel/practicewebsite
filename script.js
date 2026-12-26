const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    tabButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    tabPanels.forEach(panel => {
      panel.classList.remove('active');
    });

    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');

    const targetId = button.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});
