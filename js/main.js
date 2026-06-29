(function(){
    'use strict';

    // --- Nav scroll shadow ---
    var nav = document.getElementById('navbar');
    window.addEventListener('scroll', function(){
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // --- Mobile menu ---
    var toggle = document.getElementById('menuToggle');
    var links = document.getElementById('navLinks');
    toggle.addEventListener('click', function(){
        toggle.classList.toggle('open');
        links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){
            toggle.classList.remove('open');
            links.classList.remove('open');
        });
    });

    // --- Scroll reveal (Intersection Observer) ---
    var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (revealEls.length) {
        var obs = new IntersectionObserver(function(entries){
            entries.forEach(function(e){
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(function(el){ obs.observe(el); });
    }

    // --- Back to top ---
    var backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', function(){
        backBtn.classList.toggle('show', window.scrollY > 400);
    });
    backBtn.addEventListener('click', function(){
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Trial form with localStorage persistence ---
    var trialForm = document.getElementById('trialForm');
    var successEl = document.getElementById('trialSuccess');
    if (trialForm) {
        // Restore saved form data
        var saved = localStorage.getItem('lunea_trial_form');
        if (saved) {
            try {
                var data = JSON.parse(saved);
                Object.keys(data).forEach(function(key){
                    var el = document.getElementById(key);
                    if (el) el.value = data[key];
                });
            } catch(e) {}
        }

        // Save on input
        var formInputs = trialForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(function(el){
            el.addEventListener('input', function(){
                var formData = {};
                formInputs.forEach(function(inp){
                    formData[inp.id] = inp.value;
                });
                localStorage.setItem('lunea_trial_form', JSON.stringify(formData));
            });
        });

        // Handle submit
        trialForm.addEventListener('submit', function(e){
            e.preventDefault();

            var name = document.getElementById('tName').value.trim();
            var email = document.getElementById('tEmail').value.trim();

            if (!name || !email) {
                alert('Please fill in your name and email.');
                return;
            }

            // Build submission data
            var submission = {};
            formInputs.forEach(function(inp){
                submission[inp.id] = inp.value;
            });
            submission.submittedAt = new Date().toISOString();

            // Store in localStorage (trial requests array)
            var requests = [];
            try {
                requests = JSON.parse(localStorage.getItem('lunea_trial_requests') || '[]');
            } catch(e) {}
            requests.push(submission);
            localStorage.setItem('lunea_trial_requests', JSON.stringify(requests));

            // Show success, hide form
            trialForm.style.display = 'none';
            successEl.style.display = 'block';

            // Scroll to success
            successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // --- Smooth scroll for anchor links (offset nav height) ---
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
        a.addEventListener('click', function(e){
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = 80;
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });
})();
