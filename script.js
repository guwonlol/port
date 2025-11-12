$(document).ready(function () {
  const body = $('body');
  const toggle = $('#themeToggle');


  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.addClass('dark-mode');
    toggle.text('Light Mode');
  } else {
    toggle.text('Dark Mode');
  }


  toggle.on('click', function () {
    body.toggleClass('dark-mode');
    const isDark = body.hasClass('dark-mode');
    toggle.text(isDark ? 'Light Mode' : 'Dark Mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });


  function fadeInOnScroll() {
    $('.fade-in').each(function () {
      const top = $(this).offset().top;
      const scroll = $(window).scrollTop() + $(window).height();
      if (scroll > top + 50) {
        $(this).addClass('visible');
      }
    });
  }

  $(window).on('scroll', fadeInOnScroll);

  $('#contactForm').on('submit', function (e) {
  e.preventDefault();
  const name = $('#name').val().trim();
  const email = $('#email').val().trim();
  const message = $('#message').val().trim();

  if (name && email && message && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $('#formSuccess').fadeIn().delay(3000).fadeOut();
    this.reset();
  } else {
    alert('Пожалуйста, заполните все поля корректно.');
  }
})
})