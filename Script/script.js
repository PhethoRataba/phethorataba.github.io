/* ═══════════════════════════════════════════════════════════════
   PHETHO RATABA — Portfolio JavaScript (jQuery + Vanilla)
   ═══════════════════════════════════════════════════════════════ */

$(document).ready(function () {

  /* ─────────────────────────────────────────────
     1. CUSTOM CURSOR
  ───────────────────────────────────────────── */
  const $cursor = $('#cursor');
  const $follower = $('#cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  $(document).on('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    $cursor.css({ left: mouseX, top: mouseY });
  });

  // Smooth follower with requestAnimationFrame
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    $follower.css({ left: followerX, top: followerY });
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor grow on hoverable elements
  $('a, button, .pill, .project-card, .cert-card, .skill-group, .stat-card, .checkbox-label, .radio-label, select').on('mouseenter', function () {
    $cursor.css({ transform: 'translate(-50%,-50%) scale(2)', background: 'transparent', border: '1px solid #f5a623' });
    $follower.css({ transform: 'translate(-50%,-50%) scale(0.5)', opacity: 0.8 });
  }).on('mouseleave', function () {
    $cursor.css({ transform: 'translate(-50%,-50%) scale(1)', background: '#f5a623', border: 'none' });
    $follower.css({ transform: 'translate(-50%,-50%) scale(1)', opacity: 0.5 });
  });

  // Hide cursor on mobile
  if ('ontouchstart' in window) {
    $cursor.hide(); $follower.hide();
    $('body').css('cursor', 'auto');
  }


  /* ─────────────────────────────────────────────
     2. NAVBAR — scroll effect & active link
  ───────────────────────────────────────────── */
  const $navbar = $('#navbar');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }
    highlightNavLink();
    handleScrollReveal();
    handleProfBars();
  });

  // Highlight active nav link on scroll
  const sections = $('section');
  function highlightNavLink() {
    const scrollPos = $(window).scrollTop() + 120;
    sections.each(function () {
      const id = $(this).attr('id');
      const offsetTop = $(this).offset().top;
      const height = $(this).outerHeight();
      if (scrollPos >= offsetTop && scrollPos < offsetTop + height) {
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${id}"]`).addClass('active');
      }
    });
  }


  /* ─────────────────────────────────────────────
     3. HAMBURGER MENU
  ───────────────────────────────────────────── */
  const $hamburger = $('#hamburger');
  const $mobileMenu = $('#mobile-menu');

  $hamburger.on('click', function () {
    $(this).toggleClass('open');
    $mobileMenu.toggleClass('open');
    $('body').toggleClass('no-scroll');
  });

  $('.mobile-link').on('click', function () {
    $hamburger.removeClass('open');
    $mobileMenu.removeClass('open');
    $('body').removeClass('no-scroll');
  });


  /* ─────────────────────────────────────────────
     4. SMOOTH SCROLL for nav links
  ───────────────────────────────────────────── */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: target.offset().top - 70
      }, 700, 'swing');
    }
  });


  /* ─────────────────────────────────────────────
     5. SCROLL REVEAL (Intersection Observer)
  ───────────────────────────────────────────── */
  function handleScrollReveal() {
    $('.scroll-reveal').each(function () {
      const elemTop = $(this).offset().top;
      const viewBottom = $(window).scrollTop() + $(window).height();
      if (viewBottom > elemTop + 60) {
        $(this).addClass('revealed');
      }
    });
  }
  // Trigger once on load
  handleScrollReveal();


  /* ─────────────────────────────────────────────
     6. COUNTER ANIMATION (About stats)
  ───────────────────────────────────────────── */
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    const aboutSection = $('#about');
    if (!aboutSection.length) return;
    const offsetTop = aboutSection.offset().top;
    const viewBottom = $(window).scrollTop() + $(window).height();
    if (viewBottom > offsetTop + 100) {
      countersStarted = true;
      $('.counter').each(function () {
        const $el = $(this);
        const target = parseInt($el.data('target'), 10);
        $({ count: 0 }).animate({ count: target }, {
          duration: 1800,
          easing: 'swing',
          step: function () {
            $el.text(Math.floor(this.count));
          },
          complete: function () {
            $el.text(target);
          }
        });
      });
    }
  }
  $(window).on('scroll', startCounters);
  startCounters();


  /* ─────────────────────────────────────────────
     7. PROFICIENCY BARS ANIMATION
  ───────────────────────────────────────────── */
  let barsAnimated = false;
  function handleProfBars() {
    if (barsAnimated) return;
    const $section = $('#skills');
    if (!$section.length) return;
    const offsetTop = $section.offset().top;
    const viewBottom = $(window).scrollTop() + $(window).height();
    if (viewBottom > offsetTop + 300) {
      barsAnimated = true;
      $('.prof-fill').each(function () {
        const width = $(this).data('width') + '%';
        $(this).css('width', width);
      });
    }
  }
  handleProfBars();


  /* ─────────────────────────────────────────────
     8. SKILL PILLS — filter / highlight on hover
  ───────────────────────────────────────────── */
  $('.pill').on('mouseenter', function () {
    $('.pill').not(this).css('opacity', '0.3');
  }).on('mouseleave', function () {
    $('.pill').css('opacity', '1');
  });


  /* ─────────────────────────────────────────────
     9. PROJECT CARDS — tilt effect
  ───────────────────────────────────────────── */
  $('.project-card').on('mousemove', function (e) {
    const $card = $(this);
    const offset = $card.offset();
    const width = $card.width();
    const height = $card.height();
    const x = e.pageX - offset.left - width / 2;
    const y = e.pageY - offset.top - height / 2;
    const rotateX = (-y / height * 6).toFixed(2);
    const rotateY = (x / width * 6).toFixed(2);
    $card.css('transform', `translateY(-4px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  }).on('mouseleave', function () {
    $(this).css('transform', 'translateY(0) perspective(800px) rotateX(0) rotateY(0)');
  });


  /* ─────────────────────────────────────────────
     10. CONTACT FORM VALIDATION & SUBMISSION
  ───────────────────────────────────────────── */
  function showError(id, msg) {
    $(`#${id}`).addClass('error');
    $(`#${id}-error`).text(msg).addClass('visible');
  }
  function clearError(id) {
    $(`#${id}`).removeClass('error');
    $(`#${id}-error`).text('').removeClass('visible');
  }

  // Live validation
  $('#fname').on('input', function () {
    if ($(this).val().trim()) clearError('fname');
  });
  $('#lname').on('input', function () {
    if ($(this).val().trim()) clearError('lname');
  });
  $('#email').on('input', function () {
    if (isValidEmail($(this).val().trim())) clearError('email');
  });
  $('#subject').on('change', function () {
    if ($(this).val()) clearError('subject');
  });
  $('#message').on('input', function () {
    if ($(this).val().trim().length >= 10) clearError('message');
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const fname = $('#fname').val().trim();
    const lname = $('#lname').val().trim();
    const email = $('#email').val().trim();
    const subject = $('#subject').val();
    const message = $('#message').val().trim();

    // Clear all errors
    ['fname', 'lname', 'email', 'subject', 'message'].forEach(clearError);

    if (!fname) { showError('fname', 'First name is required.'); valid = false; }
    if (!lname) { showError('lname', 'Last name is required.'); valid = false; }
    if (!email) { showError('email', 'Email is required.'); valid = false; }
    else if (!isValidEmail(email)) { showError('email', 'Please enter a valid email address.'); valid = false; }
    if (!subject) { showError('subject', 'Please select a subject.'); valid = false; }
    if (!message) { showError('message', 'Message is required.'); valid = false; }
    else if (message.length < 10) { showError('message', 'Message must be at least 10 characters.'); valid = false; }

    if (!valid) return;

    const $btn = $('#submit-btn');
    const cvRequest = $('#attach-cv').is(':checked') ? 'Yes' : 'No';
    const contactPref = $('input[name="contact-pref"]:checked').val();

    const subjectLabel = {
      'internship':    'Internship Opportunity',
      'junior-dev':    'Junior Developer Role',
      'data-science':  'Data Science Role',
      'collaboration': 'Project Collaboration',
      'other':         'General Enquiry'
    }[subject] || subject;

    // Show loading state
    $btn.addClass('loading').find('.btn-text').text('Sending…');
    $btn.find('.btn-icon').text('⏳');

    // Submit to Formspree via AJAX
    $.ajax({
      url: 'https://formspree.io/f/xeedodnb',
      method: 'POST',
      dataType: 'json',
      data: {
        name:             fname + ' ' + lname,
        email:            email,
        subject:          '[Portfolio] ' + subjectLabel + ' — ' + fname + ' ' + lname,
        message:          message,
        topic:            subjectLabel,
        preferred_contact: contactPref,
        cv_requested:     cvRequest
      },
      success: function () {
        $btn.removeClass('loading').find('.btn-text').text('Sent!');
        $btn.find('.btn-icon').text('✓');
        $('#form-success').addClass('visible');
        $('#contact-form')[0].reset();

        setTimeout(function () {
          $btn.find('.btn-text').text('Send Message');
          $btn.find('.btn-icon').text('→');
          $('#form-success').removeClass('visible');
        }, 5000);
      },
      error: function () {
        $btn.removeClass('loading').find('.btn-text').text('Failed — try again');
        $btn.find('.btn-icon').text('✕');

        setTimeout(function () {
          $btn.find('.btn-text').text('Send Message');
          $btn.find('.btn-icon').text('→');
        }, 4000);
      }
    });
  });


  /* ─────────────────────────────────────────────
     11. BACK TO TOP button visibility
  ───────────────────────────────────────────── */
  const $backToTop = $('#back-to-top');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 400) {
      $backToTop.css('opacity', '1');
    } else {
      $backToTop.css('opacity', '0.3');
    }
  });


  /* ─────────────────────────────────────────────
     12. TYPING EFFECT for hero subtitle
  ───────────────────────────────────────────── */
  const phrases = [
    'Data Science · Machine Learning · Software Development',
    'Building ML Pipelines · Java Developer · Creative Thinker',
    '132+ hrs Training · NMU Computer Science · 3rd Year'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const $subtitle = $('.hero-subtitle');
  const typingSpeed = 55;
  const deletingSpeed = 28;
  const pauseBetween = 2400;

  function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      $subtitle.text(current.substring(0, charIndex - 1));
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 400);
        return;
      }
      setTimeout(typeEffect, deletingSpeed);
    } else {
      $subtitle.text(current.substring(0, charIndex + 1));
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, pauseBetween);
        return;
      }
      setTimeout(typeEffect, typingSpeed);
    }
  }

  // Start typing after initial reveal
  setTimeout(typeEffect, 1800);


  /* ─────────────────────────────────────────────
     13. STAGGERED card reveals
  ───────────────────────────────────────────── */
  // Add stagger delays to project cards, cert cards, skill groups
  $('.project-card').each(function (i) {
    $(this).css('transition-delay', (i * 0.08) + 's');
  });
  $('.cert-card').each(function (i) {
    $(this).css('transition-delay', (i * 0.06) + 's');
  });
  $('.skill-group').each(function (i) {
    $(this).css('transition-delay', (i * 0.05) + 's');
  });
  $('.stat-card').each(function (i) {
    $(this).css('transition-delay', (i * 0.1) + 's');
  });


  /* ─────────────────────────────────────────────
     14. HERO BG GRID parallax
  ───────────────────────────────────────────── */
  $(window).on('scroll', function () {
    const scrollY = $(this).scrollTop();
    $('.hero-bg-grid').css('transform', `translateY(${scrollY * 0.3}px)`);
  });


  /* ─────────────────────────────────────────────
     15. PILL active toggle on click
  ───────────────────────────────────────────── */
  $('.pill').on('click', function () {
    $(this).toggleClass('active');
  });


  /* ─────────────────────────────────────────────
     INIT — trigger scroll-based animations once
  ───────────────────────────────────────────── */
  $(window).trigger('scroll');

}); // end document.ready
