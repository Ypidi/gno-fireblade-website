/* ==========================================
   GNO FIREBLADE - Main Site JavaScript
   Animations, Interactivity, Booking, Admin
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {

  'use strict';

  // ============================
  // 1. HEADER SCROLL EFFECT
  // ============================
  const header = document.querySelector('.main-header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ============================
  // 2. MOBILE HAMBURGER MENU
  // ============================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close nav on link click
    navMenu.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ============================
  // 3. SMOOTH SCROLL
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      var target = document.querySelector(href);
      if (target) {
        var headerOffset = 80;
        var elementPosition = target.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // ============================
  // 4. SCROLL ANIMATIONS
  // ============================
  var animateElements = document.querySelectorAll('.animate-on-scroll, .fade-in');
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  animateElements.forEach(function(el) {
    observer.observe(el);
  });

  // ============================
  // 5. TOAST NOTIFICATION SYSTEM
  // ============================
  window.showToast = function(message, type) {
    if (!type) type = 'success';
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(function() { toast.remove(); }, 300);
    }, 4000);
  };

  // ============================
  // 6. CONTACT FORM HANDLER
  // ============================
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var data = {
        name: document.getElementById('contactName') ? document.getElementById('contactName').value : '',
        email: document.getElementById('contactEmail') ? document.getElementById('contactEmail').value : '',
        phone: document.getElementById('contactPhone') ? document.getElementById('contactPhone').value : '',
        message: document.getElementById('contactMessage') ? document.getElementById('contactMessage').value : '',
        date: new Date().toISOString()
      };
      var messages = JSON.parse(localStorage.getItem('gnf_contact_messages') || '[]');
      messages.push(data);
      localStorage.setItem('gnf_contact_messages', JSON.stringify(messages));
      contactForm.reset();
      window.showToast('Message sent! We will contact you shortly.', 'success');
    });
  }

  // ============================
  // 7. BOOKING SYSTEM
  // ============================
  var bookingEl = document.getElementById('bookingApp');
  if (bookingEl) {
    var currentStep = 1;
    var totalSteps = 4;
    var bookingData = {};

    // Load booking data from URL params
    var urlParams = new URLSearchParams(window.location.search);
    var preselectService = urlParams.get('service');

    var services = [
      { id: 'haircut', name: 'Signature Haircut', price: '$35', desc: 'Classic cut, scissor work, or modern skin fade.' },
      { id: 'beard', name: 'Master Beard Trim', price: '$20', desc: 'Beard sculpting, outlining, hot towel prep.' },
      { id: 'combo', name: 'The Royal Combo', price: '$50', desc: 'Haircut + Beard. Complete with hot towel.' },
      { id: 'kids', name: 'Young Gentlemen', price: '$25', desc: 'Professional styling for kids under 12.' },
      { id: 'grooming', name: 'Premium Executive', price: '$60', desc: 'Haircut, beard, face mask, head massage.' },
      { id: 'mobile', name: 'VIP Mobile Barber', price: '+$25', desc: 'Barber arrives at your location.' }
    ];

    var timeSlots = [];
    for (var h = 9; h <= 18; h++) {
      var ampm = h >= 12 ? 'PM' : 'AM';
      var hour12 = h > 12 ? h - 12 : h;
      if (h === 12) hour12 = 12;
      if (h === 0) hour12 = 12;
      timeSlots.push(hour12 + ':00 ' + ampm);
    }

    function renderStep(step) {
      var stepEl = document.getElementById('step' + step);
      if (!stepEl) return;
      document.querySelectorAll('.booking-step').forEach(function(s) { s.classList.remove('active'); });
      stepEl.classList.add('active');
      document.querySelectorAll('.progress-step').forEach(function(ps, i) {
        ps.classList.remove('active', 'completed');
        if (i + 1 < step) ps.classList.add('completed');
        if (i + 1 === step) ps.classList.add('active');
      });
      currentStep = step;
    }

    // Render service options
    var servicesContainer = document.getElementById('step1');
    if (servicesContainer) {
      var optsDiv = servicesContainer.querySelector('.service-options');
      if (optsDiv) {
        var html = '';
        services.forEach(function(svc) {
          var selected = preselectService === svc.id ? 'selected' : '';
          html += '<div class="service-option ' + selected + '" data-service=\'' + JSON.stringify(svc) + '\'>';
          html += '<h3>' + svc.name + '</h3>';
          html += '<div class="price-tag">' + svc.price + '</div>';
          html += '<p style="font-size:0.8rem;color:#888;margin-top:4px;">' + svc.desc + '</p>';
          html += '</div>';
        });
        optsDiv.innerHTML = html;

        optsDiv.addEventListener('click', function(e) {
          var opt = e.target.closest('.service-option');
          if (!opt) return;
          optsDiv.querySelectorAll('.service-option').forEach(function(o) { o.classList.remove('selected'); });
          opt.classList.add('selected');
          bookingData.service = JSON.parse(opt.dataset.service);
        });
      }

      var next1 = servicesContainer.querySelector('.btn-next');
      if (next1) {
        next1.addEventListener('click', function() {
          if (!bookingData.service) {
            window.showToast('Please select a service first.', 'success');
            return;
          }
          renderStep(2);
        });
      }
    }

    // Step 2 - Date
    var step2 = document.getElementById('step2');
    if (step2) {
      var dateInput = step2.querySelector('input[type="date"]');
      if (dateInput) {
        // Set min date to today
        var today = new Date();
        var yyyy = today.getFullYear();
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var dd = String(today.getDate()).padStart(2, '0');
        dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
        dateInput.value = yyyy + '-' + mm + '-' + dd;

        dateInput.addEventListener('change', function() {
          bookingData.date = this.value;
        });
        bookingData.date = dateInput.value;
      }

      var prev2 = step2.querySelector('.btn-prev');
      var next2 = step2.querySelector('.btn-next');
      if (prev2) prev2.addEventListener('click', function() { renderStep(1); });
      if (next2) next2.addEventListener('click', function() { renderStep(3); });
    }

    // Step 3 - Time
    var step3 = document.getElementById('step3');
    if (step3) {
      var timeContainer = step3.querySelector('.time-slots');
      if (timeContainer) {
        var timeHtml = '';
        timeSlots.forEach(function(slot) {
          timeHtml += '<label class="service-option time-slot"><input type="radio" name="time" value="' + slot + '" style="display:none;"><h3>' + slot + '</h3></label>';
        });
        timeContainer.innerHTML = timeHtml;

        timeContainer.addEventListener('click', function(e) {
          var label = e.target.closest('.time-slot');
          if (!label) return;
          timeContainer.querySelectorAll('.time-slot').forEach(function(t) { t.classList.remove('selected'); });
          label.classList.add('selected');
          bookingData.time = label.querySelector('input').value;
        });
      }

      var prev3 = step3.querySelector('.btn-prev');
      var next3 = step3.querySelector('.btn-next');
      if (prev3) prev3.addEventListener('click', function() { renderStep(2); });
      if (next3) next3.addEventListener('click', function() {
        if (!bookingData.time) {
          window.showToast('Please select a time slot.', 'success');
          return;
        }
        renderStep(4);
      });
    }

    // Step 4 - Customer Info
    var step4 = document.getElementById('step4');
    if (step4) {
      var form4 = step4.querySelector('form');
      if (form4) {
        form4.addEventListener('submit', function(e) {
          e.preventDefault();
          bookingData.firstName = document.getElementById('bkFname').value;
          bookingData.lastName = document.getElementById('bkLname').value;
          bookingData.phone = document.getElementById('bkPhone').value;
          bookingData.email = document.getElementById('bkEmail').value;
          bookingData.notes = document.getElementById('bkNotes') ? document.getElementById('bkNotes').value : '';
          bookingData.id = 'GNF-' + Date.now().toString(36).toUpperCase();
          bookingData.status = 'pending';
          bookingData.createdAt = new Date().toISOString();

          if (!bookingData.firstName || !bookingData.lastName || !bookingData.phone || !bookingData.email) {
            window.showToast('Please fill in all required fields.', 'success');
            return;
          }

          // Save booking
          var bookings = JSON.parse(localStorage.getItem('gnf_bookings') || '[]');
          bookings.push(bookingData);
          localStorage.setItem('gnf_bookings', JSON.stringify(bookings));

          // Show confirmation
          var confirmDiv = document.getElementById('bookingConfirm');
          var wizard = document.getElementById('bookingWizard');
          if (confirmDiv && wizard) {
            wizard.style.display = 'none';
            confirmDiv.style.display = 'block';
            confirmDiv.querySelector('.bk-id').textContent = bookingData.id;
            confirmDiv.querySelector('.bk-service').textContent = bookingData.service ? bookingData.service.name : '';
            confirmDiv.querySelector('.bk-date').textContent = bookingData.date;
            confirmDiv.querySelector('.bk-time').textContent = bookingData.time;
            confirmDiv.querySelector('.bk-name').textContent = bookingData.firstName + ' ' + bookingData.lastName;
            confirmDiv.querySelector('.bk-email').textContent = bookingData.email;
            confirmDiv.querySelector('.bk-phone').textContent = bookingData.phone;
          }

          // Toast notifications for emails
          setTimeout(function() {
            window.showToast('✓ Confirmation email sent to ' + bookingData.email, 'success');
          }, 500);
          setTimeout(function() {
            window.showToast('✓ Booking notification sent to GNO FIREBLADE', 'success');
          }, 1000);
        });
      }

      var prev4 = step4.querySelector('.btn-prev');
      if (prev4) prev4.addEventListener('click', function() { renderStep(3); });
    }
  }

  // ============================
  // 8. ADMIN DASHBOARD
  // ============================
  var adminLogin = document.getElementById('adminLogin');
  var adminDash = document.getElementById('adminDashboard');
  var loginForm = document.getElementById('loginForm');

  if (adminLogin && adminDash) {
    // Check if already logged in
    if (localStorage.getItem('gnf_admin_logged_in') === 'true') {
      adminLogin.style.display = 'none';
      adminDash.classList.add('active');
    }

    if (loginForm) {
      loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var pwd = document.getElementById('adminPass').value;
        if (pwd === 'fireblade123') {
          localStorage.setItem('gnf_admin_logged_in', 'true');
          adminLogin.style.display = 'none';
          adminDash.classList.add('active');
          loadAdminBookings();
          window.showToast('Welcome to GNO FIREBLADE Admin', 'success');
        } else {
          window.showToast('Invalid password. Try again.', 'success');
        }
      });
    }

    function loadAdminBookings() {
      var bookings = JSON.parse(localStorage.getItem('gnf_bookings') || '[]');
      var tbody = document.querySelector('.admin-table tbody');
      if (!tbody) return;

      // Update stats
      var total = bookings.length;
      var pending = bookings.filter(function(b) { return b.status === 'pending'; }).length;
      var approved = bookings.filter(function(b) { return b.status === 'approved'; }).length;
      var cancelled = bookings.filter(function(b) { return b.status === 'cancelled'; }).length;

      var totalEl = document.getElementById('statTotal');
      var pendEl = document.getElementById('statPending');
      var apprEl = document.getElementById('statApproved');
      var cancEl = document.getElementById('statCancelled');
      if (totalEl) totalEl.textContent = total;
      if (pendEl) pendEl.textContent = pending;
      if (apprEl) apprEl.textContent = approved;
      if (cancEl) cancEl.textContent = cancelled;

      if (bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:#888;">No appointments yet. Bookings will appear here.</td></tr>';
        return;
      }

      var html = '';
      bookings.reverse().forEach(function(b) {
        var bClass = b.status === 'approved' ? 'approved' : (b.status === 'cancelled' ? 'cancelled' : 'pending');
        html += '<tr>';
        html += '<td>' + (b.id || 'N/A') + '</td>';
        html += '<td>' + (b.firstName || '') + ' ' + (b.lastName || '') + '</td>';
        html += '<td>' + (b.service ? b.service.name : 'N/A') + '</td>';
        html += '<td>' + (b.date || '') + ' ' + (b.time || '') + '</td>';
        html += '<td>' + (b.email || '') + '<br><small>' + (b.phone || '') + '</small></td>';
        html += '<td><span class="status-badge ' + bClass + '">' + b.status + '</span></td>';
        html += '<td class="admin-actions">';
        if (b.status === 'pending') {
          html += '<button class="btn-small btn-approve" data-id="' + b.id + '" data-action="approve">Approve</button>';
          html += '<button class="btn-small btn-cancel" data-id="' + b.id + '" data-action="cancel">Cancel</button>';
        } else {
          html += '<span style="color:#666;font-size:0.8rem;">Done</span>';
        }
        html += '</td></tr>';
      });
      tbody.innerHTML = html;

      // Add event listeners for approve/cancel
      tbody.querySelectorAll('.btn-approve, .btn-cancel').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var id = this.dataset.id;
          var action = this.dataset.action;
          updateBookingStatus(id, action);
        });
      });
    }

    function updateBookingStatus(id, action) {
      var bookings = JSON.parse(localStorage.getItem('gnf_bookings') || '[]');
      var found = false;
      bookings = bookings.map(function(b) {
        if (b.id === id) {
          found = true;
          b.status = action === 'approve' ? 'approved' : 'cancelled';
        }
        return b;
      });
      if (found) {
        localStorage.setItem('gnf_bookings', JSON.stringify(bookings));
        loadAdminBookings();
        window.showToast('Booking ' + (action === 'approve' ? 'approved' : 'cancelled') + ' successfully!', 'success');
      }
    }

    // Expose for logout
    window.adminLogout = function() {
      localStorage.removeItem('gnf_admin_logged_in');
      adminLogin.style.display = 'flex';
      adminDash.classList.remove('active');
      window.showToast('Logged out', 'success');
    };

    // Load bookings if dashboard visible
    if (adminDash.classList.contains('active')) {
      loadAdminBookings();
    }
  }
});
