/**
 * RanSovie Direct Project Brief & Document Intake Module
 * Mounts cleanly below the service workflow cards on all 5 service pages
 * and submits client details + attached documents directly to POST /api/service-inquiry.
 */
(function () {
  'use strict';

  var COUNTRIES = [
    { name: 'Bangladesh', code: '+880' },
    { name: 'United States', code: '+1' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'United Arab Emirates', code: '+971' },
    { name: 'Saudi Arabia', code: '+966' },
    { name: 'Canada', code: '+1' },
    { name: 'Australia', code: '+61' },
    { name: 'Singapore', code: '+65' },
    { name: 'Malaysia', code: '+60' },
    { name: 'India', code: '+91' },
    { name: 'Germany', code: '+49' },
    { name: 'France', code: '+33' },
    { name: 'Qatar', code: '+974' },
    { name: 'Kuwait', code: '+965' },
    { name: 'Oman', code: '+968' },
    { name: 'Bahrain', code: '+973' },
    { name: 'Netherlands', code: '+31' },
    { name: 'Switzerland', code: '+41' },
    { name: 'Italy', code: '+39' },
    { name: 'Spain', code: '+34' },
    { name: 'Japan', code: '+81' },
    { name: 'South Korea', code: '+82' },
    { name: 'Turkey', code: '+90' },
    { name: 'Other Country', code: '+' }
  ];

  var SERVICE_COPY = {
    brand: {
      label: 'Brand Design & Visual Identity',
      accent: '#006C4C',
      title: 'Send Your Brand Brief & Documents',
      desc: 'Ready to craft your brand identity, packaging, or guidelines? Share your details and reference files below—our studio backend logs your request instantly.'
    },
    web: {
      label: 'Web & Mobile App Engineering',
      accent: '#006C4C',
      title: 'Send Your Web or App Brief & Documents',
      desc: 'Planning a custom website, SaaS platform, or mobile app? Attach your scope or wireframe file and send your contact details directly to our engineering desk.'
    },
    marketing: {
      label: 'Digital Marketing & SEO',
      accent: '#006C4C',
      title: 'Send Your Growth Brief & Documents',
      desc: 'Looking to scale qualified traffic, SEO authority, or paid campaigns? Share your website details and documents below for an audited execution plan.'
    },
    ai: {
      label: 'AI Automation & Agents',
      accent: '#006C4C',
      title: 'Send Your AI Workflow Brief & Documents',
      desc: 'Want to automate support, WhatsApp CRM sync, or internal operations? Attach your workflow notes or SOP document and submit directly to our AI engineers.'
    },
    motion: {
      label: 'Motion Graphics & 4K Video',
      accent: '#006C4C',
      title: 'Send Your Motion & Video Brief & Documents',
      desc: 'Need a 4K product launch video, logo stinger, or Lottie web animation? Upload your script or brand assets below and our production desk will respond promptly.'
    }
  };

  function detectServiceKey() {
    var attr = document.body.getAttribute('data-rs-service');
    if (attr && SERVICE_COPY[attr]) return attr;
    var p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('graphic') !== -1) return 'brand';
    if (p.indexOf('web') !== -1) return 'web';
    if (p.indexOf('marketing') !== -1) return 'marketing';
    if (p.indexOf('ai') !== -1) return 'ai';
    if (p.indexOf('motion') !== -1) return 'motion';
    return 'brand';
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function initServiceIntake() {
    var mount = document.getElementById('rs-service-intake-mount');
    if (!mount) return;

    var key = detectServiceKey();
    var meta = SERVICE_COPY[key] || SERVICE_COPY.brand;

    var countryOptionsHtml = COUNTRIES.map(function (c, i) {
      return '<option value="' + c.name + '" data-dial="' + c.code + '"' + (i === 0 ? ' selected' : '') + '>' + c.name + ' (' + c.code + ')</option>';
    }).join('');

    mount.className = 'py-14 sm:py-16 bg-white border-b border-[#E2E8F0]';
    mount.innerHTML = [
      '<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">',
      '  <div class="bg-[#F4FBF8] border border-[#E2E8F0] rounded-2xl p-6 sm:p-9 shadow-[0_18px_40px_-28px_rgba(10,13,18,0.12)]">',
      '    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">',
      '      <div class="max-w-2xl">',
      '        <p class="text-xs font-semibold uppercase tracking-wider mb-1.5" style="color:' + meta.accent + '">Direct Project Desk · ' + meta.label + '</p>',
      '        <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-[#0A0D12] tracking-tight">' + meta.title + '</h2>',
      '        <p class="text-sm text-[#5C5E65] mt-2 leading-relaxed">' + meta.desc + '</p>',
      '      </div>',
      '      <div class="text-xs font-mono-tabular font-semibold text-[#5C5E65] shrink-0">',
      '        <i class="fa-solid fa-lock mr-1.5" style="color:' + meta.accent + '"></i>NDA Protected · 24h Response',
      '      </div>',
      '    </div>',
      '    <form id="rs-service-intake-form" class="space-y-5" enctype="multipart/form-data" novalidate>',
      '      <input type="hidden" name="service" value="' + meta.label + '" />',
      '      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">',
      '        <div>',
      '          <label for="rs-intake-name" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Full Name <span class="text-rose-600">*</span></label>',
      '          <input id="rs-intake-name" name="name" type="text" required placeholder="e.g. Tariq Hasan" class="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0A0D12] focus:outline-none focus:border-[#00A878]" />',
      '        </div>',
      '        <div>',
      '          <label for="rs-intake-country" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Select Country <span class="text-rose-600">*</span></label>',
      '          <select id="rs-intake-country" name="country" required class="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0A0D12] focus:outline-none focus:border-[#00A878]">',
                 countryOptionsHtml,
      '          </select>',
      '        </div>',
      '      </div>',
      '      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">',
      '        <div>',
      '          <label for="rs-intake-phone" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Phone / WhatsApp Number <span class="text-rose-600">*</span></label>',
      '          <div class="flex items-stretch rounded-lg border border-[#E2E8F0] bg-white overflow-hidden focus-within:border-[#00A878]">',
      '            <span id="rs-intake-dial-badge" class="px-3 flex items-center bg-[#E6F4EA] border-r border-[#E2E8F0] font-mono-tabular text-xs font-bold text-[#006C4C] shrink-0">+880</span>',
      '            <input id="rs-intake-phone" name="phone" type="tel" required placeholder="17XXXXXXXX" class="w-full px-3 py-2.5 text-sm text-[#0A0D12] bg-transparent focus:outline-none" />',
      '          </div>',
      '        </div>',
      '        <div>',
      '          <label for="rs-intake-email" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Gmail / Email Address <span class="text-rose-600">*</span></label>',
      '          <input id="rs-intake-email" name="email" type="email" required placeholder="yourname@gmail.com" class="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0A0D12] focus:outline-none focus:border-[#00A878]" />',
      '        </div>',
      '      </div>',
      '      <div>',
      '        <label for="rs-intake-doc" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Attach Project Document <span class="font-normal text-[#5C5E65]">(Optional · PDF, DOC, Image, ZIP up to 10MB)</span></label>',
      '        <label for="rs-intake-doc" class="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-lg border border-dashed border-[#CBD5E1] bg-white hover:border-[#00A878] transition cursor-pointer">',
      '          <div class="flex items-center gap-3 min-w-0">',
      '            <span class="w-9 h-9 rounded-md bg-[#E6F4EA] border border-[#E2E8F0] flex items-center justify-center shrink-0 text-[#006C4C]"><i class="fa-solid fa-paperclip text-sm"></i></span>',
      '            <div class="min-w-0">',
      '              <div id="rs-intake-file-label" class="text-xs font-bold text-[#0A0D12] truncate">Choose brief PDF, document, or reference image...</div>',
      '              <div id="rs-intake-file-meta" class="text-[11px] text-[#5C5E65]">Click to browse file from your device</div>',
      '            </div>',
      '          </div>',
      '          <span class="px-3 py-1.5 rounded-md bg-[#F4FBF8] border border-[#E2E8F0] text-xs font-semibold text-[#0A0D12] shrink-0">Browse File</span>',
      '          <input id="rs-intake-doc" name="document" type="file" accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.webp,.zip,.ai,.svg" class="hidden" />',
      '        </label>',
      '      </div>',
      '      <div>',
      '        <label for="rs-intake-desc" class="block text-xs font-bold text-[#0A0D12] mb-1.5">Short Project Description <span class="text-rose-600">*</span></label>',
      '        <textarea id="rs-intake-desc" name="description" rows="3" required placeholder="Briefly describe what you need us to design or build, timeline, and goals..." class="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0A0D12] focus:outline-none focus:border-[#00A878] resize-y"></textarea>',
      '      </div>',
      '      <div id="rs-intake-feedback" class="hidden rounded-lg px-4 py-3 text-xs font-semibold"></div>',
      '      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">',
      '        <p class="text-xs text-[#5C5E65]">Saved directly to RanSovie Studio Backend Inbox &amp; reviewed personally.</p>',
      '        <button type="submit" id="rs-intake-submit" class="rs-btn-gradient px-7 py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 cursor-pointer shrink-0">',
      '          <span>Send Project Brief</span>',
      '          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
      '        </button>',
      '      </div>',
      '    </form>',
      '  </div>',
      '</div>'
    ].join('\n');

    var form = document.getElementById('rs-service-intake-form');
    var countrySel = document.getElementById('rs-intake-country');
    var dialBadge = document.getElementById('rs-intake-dial-badge');
    var fileInput = document.getElementById('rs-intake-doc');
    var fileLabel = document.getElementById('rs-intake-file-label');
    var fileMeta = document.getElementById('rs-intake-file-meta');
    var feedbackEl = document.getElementById('rs-intake-feedback');
    var submitBtn = document.getElementById('rs-intake-submit');

    function syncDialCode() {
      var opt = countrySel.options[countrySel.selectedIndex];
      var dial = opt ? (opt.getAttribute('data-dial') || '+') : '+';
      dialBadge.textContent = dial;
    }
    countrySel.addEventListener('change', syncDialCode);
    syncDialCode();

    fileInput.addEventListener('change', function () {
      var f = fileInput.files && fileInput.files[0];
      if (f) {
        fileLabel.textContent = f.name;
        fileMeta.textContent = formatBytes(f.size) + ' ready to upload';
      } else {
        fileLabel.textContent = 'Choose brief PDF, document, or reference image...';
        fileMeta.textContent = 'Click to browse file from your device';
      }
    });

    function showFeedback(isError, msg) {
      feedbackEl.classList.remove('hidden', 'bg-rose-50', 'text-rose-700', 'border-rose-200', 'bg-emerald-50', 'text-emerald-800', 'border-emerald-200', 'border');
      feedbackEl.classList.add('border');
      if (isError) {
        feedbackEl.classList.add('bg-rose-50', 'text-rose-700', 'border-rose-200');
      } else {
        feedbackEl.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-200');
      }
      feedbackEl.textContent = msg;
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var nameVal = (document.getElementById('rs-intake-name').value || '').trim();
      var countryVal = countrySel.value || '';
      var phoneVal = (document.getElementById('rs-intake-phone').value || '').trim();
      var emailVal = (document.getElementById('rs-intake-email').value || '').trim();
      var descVal = (document.getElementById('rs-intake-desc').value || '').trim();

      if (!nameVal || !countryVal || !phoneVal || !emailVal || !descVal) {
        showFeedback(true, 'Please fill in your name, country, phone number, Gmail address, and short description.');
        return;
      }

      var formData = new FormData(form);
      formData.set('dialCode', dialBadge.textContent || '');

      submitBtn.disabled = true;
      var origHtml = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending to Backend...</span><i class="fa-solid fa-spinner fa-spin text-xs"></i>';
      feedbackEl.classList.add('hidden');

      try {
        var res = await fetch('/api/service-inquiry', { method: 'POST', body: formData });
        var data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Submission failed.');
        }

        var confirmMsg = 'Received! Reference #' + data.refCode + ' saved to our backend' + (data.attachmentName ? ' with document "' + data.attachmentName + '".' : '.');
        showFeedback(false, confirmMsg);

        if (typeof window.showSuccessToast === 'function') {
          window.showSuccessToast({
            title: 'Project Brief Sent (' + data.refCode + ')',
            message: 'Your details and document were delivered to our team.',
            type: 'general'
          });
        }

        form.reset();
        syncDialCode();
        fileLabel.textContent = 'Choose brief PDF, document, or reference image...';
        fileMeta.textContent = 'Click to browse file from your device';
      } catch (err) {
        showFeedback(true, err.message || 'Could not send brief. Please verify fields and try again.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServiceIntake);
  } else {
    initServiceIntake();
  }
})();
