
// Basic interactivity for the small personal site
document.addEventListener('DOMContentLoaded', function () {
	// Set current year in footer
	var yearEls = document.querySelectorAll('#year');
	var y = new Date().getFullYear();
	yearEls.forEach(function(el){ el.textContent = y; });

	// Fill page-url input with current location (works when opened via file:/// too)
	var pageUrlInput = document.getElementById('page-url');
	if (pageUrlInput) pageUrlInput.value = window.location.href;

	// Copy page URL
	var copyUrlBtn = document.getElementById('copy-url');
	if (copyUrlBtn) {
		copyUrlBtn.addEventListener('click', function () {
			if (!pageUrlInput) return;
			pageUrlInput.select();
			try {
				document.execCommand('copy');
				copyUrlBtn.textContent = 'Tersalin!';
				setTimeout(function(){ copyUrlBtn.textContent = 'Salin URL'; }, 2000);
			} catch (e) {
				alert('Tidak bisa menyalin otomatis — silakan salin manual.');
			}
		});
	}

	// Copy email
	var copyEmailBtn = document.getElementById('copy-email');
	if (copyEmailBtn) {
		copyEmailBtn.addEventListener('click', function () {
			var emailEl = document.getElementById('email');
			if (!emailEl) return;
			var range = document.createRange();
			range.selectNodeContents(emailEl);
			var sel = window.getSelection();
			sel.removeAllRanges();
			sel.addRange(range);
			try {
				document.execCommand('copy');
				copyEmailBtn.textContent = 'Tersalin!';
				setTimeout(function(){ copyEmailBtn.textContent = 'Salin'; }, 2000);
			} catch (e) {
				alert('Tidak bisa menyalin otomatis — silakan salin manual.');
			}
			sel.removeAllRanges();
		});
	}

	// Contact form handling (no backend) — show a simple message
	var form = document.getElementById('contact-form');
	if (form) {
		form.addEventListener('submit', function (ev) {
			ev.preventDefault();
			var name = form.querySelector('#name').value.trim();
			var email = form.querySelector('#email-field').value.trim();
			var message = form.querySelector('#message').value.trim();
			var result = document.getElementById('form-result');
			// simple validation
			if (!name || !email || !message) {
				if (result) { result.style.color = 'red'; result.textContent = 'Harap lengkapi semua kolom.'; }
				return;
			}
			// show a fake success message
			if (result) {
				result.style.color = 'green';
				result.textContent = 'Terima kasih, pesan Anda telah diterima (contoh statis).';
			}
			form.reset();
		});
	}

	// Simple nav toggle for mobile
	var navToggle = document.getElementById('nav-toggle');
	var navList = document.getElementById('nav-list');
	if (navToggle && navList) {
		navToggle.addEventListener('click', function () {
			var open = navList.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', String(open));
		});
	}

	// Smooth scroll for in-page links
	document.querySelectorAll('a[href^="#"]').forEach(function (a) {
		a.addEventListener('click', function (ev) {
			var target = a.getAttribute('href');
			if (target.length > 1) {
				var el = document.querySelector(target);
				if (el) {
					ev.preventDefault();
					el.scrollIntoView({ behavior: 'smooth', block: 'start' });
					// close mobile nav after click
					if (navList && navList.classList.contains('open')) {
						navList.classList.remove('open');
						if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
					}
				}
			}
		});
	});

});
