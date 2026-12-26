/* ==========================================================================
   BCSL504 Web Technology Lab — Assignment 1
   Akshata PM | Interactive jQuery Behavior
   ========================================================================== */

$(function () {
  // 1. Active Navigation Highlighting
  var path = window.location.pathname;
  var currentPage = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  $('.nav-link').each(function () {
    var linkPage = $(this).data('page') || $(this).attr('href');
    if (linkPage === currentPage) {
      $(this).addClass('active').attr('aria-current', 'page');
    } else {
      $(this).removeClass('active').removeAttr('aria-current');
    }
  });

  // 2. Mobile Menu Toggle
  var $navToggle = $('#nav-toggle');
  var $navLinks = $('#nav-links');

  $navToggle.on('click', function () {
    var isOpen = $navLinks.hasClass('open');
    $navLinks.stop(true, true).slideToggle(220, function () {
      if (!$navLinks.hasClass('open')) {
        $navLinks.css('display', '');
      }
    });
    $navLinks.toggleClass('open');
    $(this).toggleClass('open').attr('aria-expanded', String(!isOpen));
  });

  // Close mobile menu when a nav link is clicked
  $('.nav-link').on('click', function () {
    if ($navLinks.hasClass('open')) {
      $navLinks.removeClass('open').css('display', '');
      $navToggle.removeClass('open').attr('aria-expanded', 'false');
    }
  });

  // 3. Smooth Section & Card Reveals
  var $revealEls = $('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    $revealEls.each(function (index) {
      var $el = $(this);
      $el.css('transition-delay', Math.min((index % 3) * 80, 160) + 'ms');
      observer.observe(this);
    });
  } else {
    $revealEls.addClass('is-visible');
  }

  // 4. Print / Save as PDF Handlers
  $('.js-print-btn, #print-resume-btn, #print-biodata-btn').on('click', function (e) {
    e.preventDefault();
    window.print();
  });

  // 5. Smooth Scrolling for In-Page Anchor Links
  $('a[href^="#"]').on('click', function (e) {
    var targetId = $(this).attr('href');
    if (targetId && targetId.length > 1) {
      var $target = $(targetId);
      if ($target.length) {
        e.preventDefault();
        $('html, body').animate(
          { scrollTop: $target.offset().top - 72 },
          450
        );
      }
    }
  });
});
