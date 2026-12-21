/**
 * RanSovie IT Agency & Technology
 * Live Global Search with Leadership & Founders Knowledge Panel
 * Features real-time indexing, bilingual support (EN/BN), and Google Knowledge-Graph style executive sidebar.
 */
(function () {
  'use strict';

  // Search Index Data
  const SEARCH_INDEX = [
    {
      id: 'agency-about',
      title: 'RanSovie IT Agency & Technology',
      titleBn: 'RanSovie আইটি এজেন্সি ও টেকনোলজি',
      category: 'Agency',
      categoryBn: 'এজেন্সি পরিচিতি',
      badge: 'Official',
      desc: 'Full-service digital agency focused on strategic design, advanced software engineering, and targeted business growth.',
      descBn: 'একটি পূর্ণাঙ্গ ডিজিটাল এজেন্সি যা স্ট্র্যাটেজিক ডিজাইন, আধুনিক সফটওয়্যার ইঞ্জিনিয়ারিং ও টেকসই বিজনেস গ্রোথ নিশ্চিত করে।',
      url: '/about',
      icon: 'fa-solid fa-building',
      tags: ['ransovie', 'agency', 'company', 'it', 'about', 'আমাদের সম্পর্কে', 'এজেন্সি', 'র‍্যানসোভি']
    },
    {
      id: 'leadership-ashraful',
      title: 'Md. Ashraful Alam – Chairman & Founder',
      titleBn: 'মুহাঃ আশরাফুল আলম – চেয়ারম্যান ও প্রতিষ্ঠাতা',
      category: 'Leadership',
      categoryBn: 'নেতৃত্ব',
      badge: 'Founder',
      desc: 'Chairman and Founder of RanSovie. Sets corporate vision, strategic roadmap, and long-term partnerships.',
      descBn: 'RanSovie-এর চেয়ারম্যান ও প্রতিষ্ঠাতা। দীর্ঘমেয়াদি রূপরেখা, কোম্পানির লক্ষ্য ও ক্লায়েন্ট পার্টনারশিপ নেতৃত্ব দেন।',
      url: '/about',
      icon: 'fa-solid fa-user-tie',
      tags: ['ashraful', 'alam', 'chairman', 'founder', 'leadership', 'আশরাফুল', 'আলম', 'চেয়ারম্যান', 'প্রতিষ্ঠাতা']
    },
    {
      id: 'leadership-nafis',
      title: 'Nafis Iqbal – CEO & Founder',
      titleBn: 'নাফিস ইকবাল – সিইও ও প্রতিষ্ঠাতা',
      category: 'Leadership',
      categoryBn: 'নেতৃত্ব',
      badge: 'Founder & CEO',
      desc: 'CEO and Founder of RanSovie. Leads executive operations, software development architecture, and project deliveries.',
      descBn: 'RanSovie-এর সিইও ও প্রতিষ্ঠাতা। প্রতিদিনের কার্যক্রম, সফটওয়্যার আর্কিটেকচার ও সময়মতো প্রজেক্ট ডেলিভারি নিশ্চিত করেন।',
      url: '/about',
      icon: 'fa-solid fa-user-gear',
      tags: ['nafis', 'iqbal', 'ceo', 'founder', 'leadership', 'নাফিস', 'ইকবাল', 'সিইও', 'প্রতিষ্ঠাতা']
    },
    {
      id: 'srv-web-dev',
      title: 'Web Development & Custom Systems',
      titleBn: 'ওয়েব ডেভেলপমেন্ট ও কাস্টম সফটওয়্যার',
      category: 'Services',
      categoryBn: 'সার্ভিসসমূহ',
      badge: 'Service',
      desc: 'Production-grade enterprise web applications, e-commerce stores, SaaS platforms, and responsive websites.',
      descBn: 'হাই-পারফরম্যান্স ওয়েব অ্যাপ্লিকেশন, ই-কমার্স স্টোর, সাস প্ল্যাটফর্ম এবং রেসপনসিভ ওয়েবসাইট ডেভেলপমেন্ট।',
      url: '/web-development',
      icon: 'fa-solid fa-code',
      tags: ['web', 'development', 'software', 'website', 'code', 'react', 'node', 'ওয়েব', 'ডেভেলপমেন্ট']
    },
    {
      id: 'srv-graphic-design',
      title: 'Graphic Design & Brand Identity',
      titleBn: 'গ্রাফিক ডিজাইন ও ব্র্যান্ড আইডেন্টিটি',
      category: 'Services',
      categoryBn: 'সার্ভিসসমূহ',
      badge: 'Service',
      desc: 'Brand visual identities, modern UI/UX design systems, logos, and high-impact marketing creatives.',
      descBn: 'ব্র্যান্ডের অনন্য ভিজ্যুয়াল পরিচিতি, মডার্ন ইউআই/ইউএক্স ডিজাইন, লোগো ও মার্কেটিং ব্যানার।',
      url: '/graphic-design',
      icon: 'fa-solid fa-pen-nib',
      tags: ['graphic', 'design', 'ui', 'ux', 'brand', 'logo', 'ডিজাইন', 'গ্রাফিক', 'লোগো']
    },
    {
      id: 'srv-digital-marketing',
      title: 'Digital Marketing & Growth',
      titleBn: 'ডিজিটাল মার্কেটিং ও গ্রোথ',
      category: 'Services',
      categoryBn: 'সার্ভিসসমূহ',
      badge: 'Service',
      desc: 'Search engine optimization (SEO), Meta & Google Ads campaigns, social media management, and conversion rate growth.',
      descBn: 'সার্চ ইঞ্জিন অপটিমাইজেশন (SEO), গুগল ও ফেসবুক অ্যাডস, সোশ্যাল মিডিয়া মার্কেটিং ও কাস্টমার গ্রোথ।',
      url: '/digital-marketing',
      icon: 'fa-solid fa-chart-line',
      tags: ['marketing', 'seo', 'ads', 'growth', 'social', 'মার্কেটিং', 'এসইও']
    },
    {
      id: 'srv-ai-automation',
      title: 'AI Automation & Autonomous Workflows',
      titleBn: 'এআই অটোমেশন ও স্মার্ট ওয়ার্কফ্লো',
      category: 'Services',
      categoryBn: 'সার্ভিসসমূহ',
      badge: 'Service',
      desc: 'Custom AI support agents, WhatsApp bots, CRM pipelines, n8n/Make workflows, and automated document parsing.',
      descBn: 'কাস্টম এআই চ্যাটবট, হোয়াটসঅ্যাপ ও ওয়েব এজেন্ট, সিআরএম পাইপলাইন এবং এপিআই ওয়ার্কফ্লো অটোমেশন।',
      url: '/ai-automation',
      icon: 'fa-solid fa-robot',
      tags: ['ai', 'automation', 'agent', 'bot', 'n8n', 'workflow', 'chatbot', 'crm', 'এআই', 'অটোমেশন']
    },
    {
      id: 'srv-motion-graphics',
      title: 'Motion Graphics & 2D/3D Animation',
      titleBn: 'মোশন গ্রাফিক্স ও ২ডি/৩ডি অ্যানিমেশন',
      category: 'Services',
      categoryBn: 'সার্ভিসসমূহ',
      badge: 'Service',
      desc: 'SaaS & product explainers, 2D/3D animations, logo stingers, Lottie UI animations, and high-CTR social video reels.',
      descBn: '২ডি/৩ডি প্রোডাক্ট অ্যানিমেশন, এক্সপ্লেইনার ভিডিও, লোগো ইন্ট্রো, লটি অ্যানিমেশন ও সোশ্যাল ভিডিও রিলস।',
      url: '/motion-graphics',
      icon: 'fa-solid fa-film',
      tags: ['motion', 'graphics', 'animation', 'video', 'reels', 'lottie', '3d', '2d', 'after effects', 'মোশন', 'অ্যানিমেশন', 'ভিডিও']
    },
    {
      id: 'port-attitude',
      title: 'Attitude Fashion DNJ (E-Commerce Platform)',
      titleBn: 'অ্যাটিটিউড ফ্যাশন ডিএনজে (ই-কমার্স প্ল্যাটফর্ম)',
      category: 'Portfolio',
      categoryBn: 'পোর্টফোলিও',
      badge: 'Case Study',
      desc: 'Flagship fashion retail e-commerce platform with smart filtering, instant search, and automated checkout.',
      descBn: 'র‍্যানসোভি নির্মিত ফ্যাশন ই-কমার্স প্ল্যাটফর্ম যাতে রয়েছে অ্যাডভান্সড ফিল্টারিং ও নিরাপদ পেমেন্ট গেটওয়ে।',
      url: '/portfolio',
      icon: 'fa-solid fa-bag-shopping',
      tags: ['portfolio', 'attitude', 'fashion', 'ecommerce', 'store', 'কেস স্টাডি']
    },
    {
      id: 'port-raiyan',
      title: 'Ar Raiyan Restaurant (Web App & Booking)',
      titleBn: 'আর রাইয়ান রেস্টুরেন্ট (ওয়েব অ্যাপ ও বুকিং)',
      category: 'Portfolio',
      categoryBn: 'পোর্টফোলিও',
      badge: 'Case Study',
      desc: 'Interactive dining web portal with live menu showcases, table reservations, and branch finder.',
      descBn: 'ইন্টারেক্টিভ ডাইনিং ও রেস্টুরেন্ট পোর্টাল যাতে রয়েছে অনলাইন টেবিল বুকিং ও ডিজিটাল মেনু।',
      url: '/portfolio',
      icon: 'fa-solid fa-utensils',
      tags: ['portfolio', 'raiyan', 'restaurant', 'booking', 'খাবার', 'রেস্টুরেন্ট']
    },
    {
      id: 'pricing-plans',
      title: 'Transparent Pricing & Monthly Retainers',
      titleBn: 'স্বচ্ছ প্রাইসিং ও মান্থলি রিটেইনার প্ল্যান',
      category: 'Pricing',
      categoryBn: 'প্রাইসিং',
      badge: 'Pricing',
      desc: 'Clear, milestone-based quotes and managed retainers starting at $499/mo with zero hidden fees.',
      descBn: 'নির্দিষ্ট মাইলস্টোন পেমেন্ট এবং ফ্লেক্সিবল মান্থলি রিটেইনার প্যাকেজ।',
      url: '/pricing',
      icon: 'fa-solid fa-tag',
      tags: ['pricing', 'cost', 'retainer', 'package', 'price', 'খরচ', 'প্যাকেজ']
    },
    {
      id: 'contact-help',
      title: 'Contact RanSovie & Request a Quote',
      titleBn: 'যোগাযোগ ও কোটেশন রিকোয়েস্ট',
      category: 'Contact',
      categoryBn: 'যোগাযোগ',
      badge: 'Support',
      desc: 'Get in touch with our team in Jamalpur, Bangladesh. Phone: +8809638661612 | 9am - 10pm.',
      descBn: 'আমাদের সাথে সরাসরি যোগাযোগ করুন। হটলাইন: +8809638661612, ইমেইল ও জামালপুর অফিস ঠিকানা।',
      url: '/contact',
      icon: 'fa-solid fa-phone',
      tags: ['contact', 'phone', 'location', 'jamalpur', 'email', 'help', 'যোগাযোগ', 'ঠিকানা']
    }
  ];

  // Current Language Helper
  function getLang() {
    return localStorage.lang || localStorage.preferred_lang || 'EN';
  }

  // Inject Search Modal Markup into DOM
  function injectSearchModal() {
    if (document.getElementById('ransovie-search-overlay')) return;

    const modalHTML = `
      <div id="ransovie-search-overlay" class="fixed inset-0 z-[100] bg-[#0A0D12]/65 backdrop-blur-md hidden opacity-0 transition-opacity duration-200 flex items-start justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto">
        
        <!-- Modal Card Container -->
        <div id="ransovie-search-card" class="relative w-full max-w-5xl bg-[#F4FBF8] text-[#0A0D12] rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-auto transform scale-95 transition-transform duration-150">
          
          <!-- Top Input Bar -->
          <div class="p-4 sm:p-6 bg-white border-b border-[#E2E8F0]">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-[#E6F4EA] text-[#006C4C] flex items-center justify-center shrink-0 text-base">
                <i class="fa-solid fa-magnifying-glass"></i>
              </div>
              
              <div class="flex-1 relative">
                <input 
                  type="text" 
                  id="ransovie-search-input" 
                  class="w-full bg-transparent text-[#0A0D12] placeholder-[#5C5E65] font-semibold text-base sm:text-lg focus:outline-none"
                  placeholder="Search RanSovie, services, founders, CEO..."
                  autocomplete="off"
                  spellcheck="false"
                />
              </div>

              <!-- Clear Query Button -->
              <button id="ransovie-search-clear" class="hidden text-[#5C5E65] hover:text-[#0A0D12] p-1 text-sm transition-colors" title="Clear">
                <i class="fa-solid fa-circle-xmark"></i>
              </button>

              <!-- Close Modal Button -->
              <button id="ransovie-search-close" class="p-2 sm:px-3 sm:py-1.5 rounded-lg border border-[#E2E8F0] hover:border-[#00A878] text-[#5C5E65] hover:text-[#006C4C] text-xs font-bold transition flex items-center gap-1.5" title="Close (Esc)">
                <span class="hidden sm:inline">ESC</span>
                <i class="fa-solid fa-xmark text-sm"></i>
              </button>
            </div>

            <!-- Quick Filter Controls -->
            <div class="mt-3 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              <span class="text-[#5C5E65] font-semibold uppercase tracking-wider text-[10px] shrink-0">Filter:</span>
              <button type="button" class="search-tag-pill active px-3 py-1 rounded-lg bg-[#0A0D12] text-white font-semibold shrink-0" data-filter="all">All</button>
              <button type="button" class="search-tag-pill px-3 py-1 rounded-lg bg-[#F4FBF8] hover:bg-[#E6F4EA] border border-[#E2E8F0] text-[#0A0D12] font-semibold shrink-0" data-filter="ransovie">RanSovie Agency</button>
              <button type="button" class="search-tag-pill px-3 py-1 rounded-lg bg-[#F4FBF8] hover:bg-[#E6F4EA] border border-[#E2E8F0] text-[#0A0D12] font-semibold shrink-0" data-filter="leadership">Founders &amp; Leadership</button>
              <button type="button" class="search-tag-pill px-3 py-1 rounded-lg bg-[#F4FBF8] hover:bg-[#E6F4EA] border border-[#E2E8F0] text-[#0A0D12] font-semibold shrink-0" data-filter="services">Services</button>
              <button type="button" class="search-tag-pill px-3 py-1 rounded-lg bg-[#F4FBF8] hover:bg-[#E6F4EA] border border-[#E2E8F0] text-[#0A0D12] font-semibold shrink-0" data-filter="portfolio">Projects</button>
            </div>
          </div>

          <!-- Main Layout: Results on Left (7 cols), Knowledge Panel on Right (5 cols) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] max-h-[70vh] overflow-y-auto">
            
            <!-- LEFT COLUMN: Matched Results -->
            <div class="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#E2E8F0] space-y-3">
              <div class="flex items-center justify-between text-xs text-[#5C5E65] mb-2">
                <span id="search-status-text" class="font-bold uppercase tracking-wider text-[11px] text-[#006C4C]">Featured Results</span>
                <span id="search-count-badge" class="text-[#5C5E65] font-medium tabular-nums text-[11px]">10 items</span>
              </div>

              <!-- Dynamic Results List -->
              <div id="ransovie-search-results" class="space-y-2.5">
                <!-- Injected via JavaScript -->
              </div>
            </div>

            <!-- RIGHT COLUMN: Official Knowledge Graph Panel for Founders & CEO -->
            <div class="lg:col-span-5 p-4 sm:p-6 bg-white space-y-5">
              
              <!-- Knowledge Panel Header -->
              <div class="border-b border-[#E2E8F0] pb-4">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-[10px] font-bold uppercase tracking-widest text-[#006C4C] flex items-center gap-1.5">
                    <i class="fa-solid fa-circle-check"></i>
                    <span id="kp-badge-label">Verified Knowledge Panel</span>
                  </span>
                  <span class="text-[10px] text-[#5C5E65]">Studio Directory</span>
                </div>
                
                <div class="flex items-center gap-3 mt-2">
                  <div class="w-12 h-12 rounded-xl bg-[#0A0D12] p-1.5 flex items-center justify-center border border-[#2E3036] shadow-sm shrink-0">
                    <img src="/images/ransovie-logo.svg" alt="RanSovie Logo" class="w-full h-full object-contain">
                  </div>
                  <div>
                    <h3 class="font-extrabold text-[#0A0D12] text-lg leading-tight tracking-tight">RanSovie IT Agency</h3>
                    <p class="text-xs text-[#5C5E65] font-medium">A Ar Raiyan International Group of Company</p>
                  </div>
                </div>
              </div>

              <!-- Key Leadership: Chairman & CEO Cards -->
              <div class="space-y-3">
                <h4 class="text-xs font-bold text-[#0A0D12] uppercase tracking-wider flex items-center gap-1.5">
                  <i class="fa-solid fa-users text-[#006C4C]"></i>
                  <span id="kp-leadership-heading">Company Founders &amp; Leadership</span>
                </h4>

                <!-- Person 1: Chairman & Founder -->
                <div class="p-3.5 rounded-xl bg-[#F4FBF8] border border-[#E2E8F0] hover:border-[#00A878] transition">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                      <h5 class="text-sm font-extrabold text-[#0A0D12] truncate" id="kp-chairman-name">Md. Ashraful Alam</h5>
                      <span class="text-[11px] text-[#006C4C] font-semibold">Chairman</span>
                    </div>
                    <p class="text-[11px] text-[#006C4C] font-bold mb-1" id="kp-chairman-role">Chairman &amp; Founder</p>
                    <p class="text-xs text-[#5C5E65] line-clamp-2 leading-relaxed" id="kp-chairman-bio">
                      Sets the company's long-term vision, direction, and executive business partnerships.
                    </p>
                    <p class="text-[11px] text-[#0A0D12] italic mt-1.5 font-medium border-t border-[#E2E8F0] pt-1" id="kp-chairman-quote">
                      “A good business is built on trust, and trust is built one project at a time.”
                    </p>
                  </div>
                </div>

                <!-- Person 2: CEO & Founder -->
                <div class="p-3.5 rounded-xl bg-[#F4FBF8] border border-[#E2E8F0] hover:border-[#00A878] transition">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                      <h5 class="text-sm font-extrabold text-[#0A0D12] truncate" id="kp-ceo-name">Nafis Iqbal</h5>
                      <span class="text-[11px] text-[#006C4C] font-semibold">CEO</span>
                    </div>
                    <p class="text-[11px] text-[#006C4C] font-bold mb-1" id="kp-ceo-role">CEO &amp; Founder</p>
                    <p class="text-xs text-[#5C5E65] line-clamp-2 leading-relaxed" id="kp-ceo-bio">
                      Leads day-to-day operations, technical system architecture, and timely project delivery.
                    </p>
                    <p class="text-[11px] text-[#0A0D12] italic mt-1.5 font-medium border-t border-[#E2E8F0] pt-1" id="kp-ceo-quote">
                      “We don’t just build websites, we build digital businesses.”
                    </p>
                  </div>
                </div>
              </div>

              <!-- Quick Agency Fast Facts -->
              <div class="pt-2 border-t border-[#E2E8F0] text-xs space-y-2 text-[#5C5E65] font-medium">
                <div class="flex items-center justify-between py-1 border-b border-[#E2E8F0]/70">
                  <span class="text-[#5C5E65]">Headquarters:</span>
                  <span class="font-semibold text-[#0A0D12] text-right">Jamalpur-2000, Bangladesh</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-[#E2E8F0]/70">
                  <span class="text-[#5C5E65]">Direct Helpline:</span>
                  <a href="tel:+8809638661612" class="font-bold text-[#006C4C] hover:underline tabular-nums">+8809638661612</a>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="text-[#5C5E65]">Primary Services:</span>
                  <span class="font-semibold text-[#0A0D12]">Web Dev, UI/UX, Growth SEO</span>
                </div>
              </div>

              <!-- Direct CTA Actions -->
              <div class="pt-2 flex flex-wrap items-center gap-2">
                <a href="/about" class="flex-1 text-center py-2.5 px-3 rounded-full bg-[#0A0D12] text-white hover:bg-[#191C21] text-xs font-bold transition shadow-sm">
                  <span id="kp-btn-leadership">Full About &amp; Team</span>
                </a>
                <a href="https://wa.me/8809638661612?text=Hello%20RanSovie%20IT%20Agency%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" class="flex-1 text-center py-2.5 px-3 rounded-full bg-[#00A878] text-[#0A0D12] hover:bg-[#008860] text-xs font-bold transition shadow-sm inline-flex items-center justify-center gap-1.5">
                  <i class="fa-brands fa-whatsapp text-sm"></i>
                  <span id="kp-btn-whatsapp">WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

          <!-- Bottom Footer -->
          <div class="p-3 bg-[#F4FBF8] border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#5C5E65] px-6">
            <span id="search-footer-hint">Tip: Type "RanSovie", "Founder", "CEO", or any service</span>
            <span class="hidden sm:inline font-medium">RanSovie Studio Search</span>
          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    bindModalEvents();
  }

  // Bind Open, Close & Input Events
  function bindModalEvents() {
    const overlay = document.getElementById('ransovie-search-overlay');
    const card = document.getElementById('ransovie-search-card');
    const input = document.getElementById('ransovie-search-input');
    const clearBtn = document.getElementById('ransovie-search-clear');
    const closeBtn = document.getElementById('ransovie-search-close');
    const filterPills = document.querySelectorAll('.search-tag-pill');

    function openModal() {
      overlay.classList.remove('hidden');
      setTimeout(() => {
        overlay.classList.remove('opacity-0');
        card.classList.remove('scale-95');
        input.focus();
      }, 10);
      syncBilingualKnowledgePanel();
      renderSearchResults(input.value.trim(), 'all');
    }

    function closeModal() {
      overlay.classList.add('opacity-0');
      card.classList.add('scale-95');
      setTimeout(() => {
        overlay.classList.add('hidden');
      }, 200);
    }

    // Attach trigger clicks
    document.querySelectorAll('#search-modal-trigger, #search-modal-trigger-mobile, #search-modal-trigger-drawer').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      // Cmd+K or Ctrl+K or /
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('hidden')) {
          openModal();
        } else {
          closeModal();
        }
      } else if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
        closeModal();
      } else if (e.key === '/' && overlay.classList.contains('hidden')) {
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          e.preventDefault();
          openModal();
        }
      }
    });

    // Input Search Live Filtering
    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      const query = input.value.trim();
      clearBtn.classList.toggle('hidden', query.length === 0);
      
      debounceTimer = setTimeout(() => {
        const activeFilter = document.querySelector('.search-tag-pill.active')?.getAttribute('data-filter') || 'all';
        renderSearchResults(query, activeFilter);
      }, 150);
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.classList.add('hidden');
      input.focus();
      const activeFilter = document.querySelector('.search-tag-pill.active')?.getAttribute('data-filter') || 'all';
      renderSearchResults('', activeFilter);
    });

    // Tag pills filtering
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => {
          p.classList.remove('active', 'bg-[#0A0D12]', 'text-white');
          p.classList.add('bg-[#F4FBF8]', 'text-[#5C5E65]', 'border', 'border-[#E2E8F0]');
        });
        pill.classList.add('active', 'bg-[#0A0D12]', 'text-white');
        pill.classList.remove('bg-[#F4FBF8]', 'text-[#5C5E65]', 'border', 'border-[#E2E8F0]');
        
        const filter = pill.getAttribute('data-filter');
        renderSearchResults(input.value.trim(), filter);
      });
    });
  }

  // Render Left Column Search Results
  function renderSearchResults(query, filter = 'all') {
    const isBn = getLang() === 'BN';
    const container = document.getElementById('ransovie-search-results');
    const statusText = document.getElementById('search-status-text');
    const countBadge = document.getElementById('search-count-badge');
    if (!container) return;

    const lowerQuery = query.toLowerCase();

    // Filter Logic
    const filtered = SEARCH_INDEX.filter(item => {
      // Category filter check
      if (filter !== 'all') {
        if (filter === 'ransovie' && item.id !== 'agency-about') return false;
        if (filter === 'leadership' && !item.id.startsWith('leadership')) return false;
        if (filter === 'services' && !item.id.startsWith('srv-')) return false;
        if (filter === 'portfolio' && !item.id.startsWith('port-')) return false;
      }

      if (!lowerQuery) return true;

      const titleMatch = (isBn ? item.titleBn : item.title).toLowerCase().includes(lowerQuery);
      const descMatch = (isBn ? item.descBn : item.desc).toLowerCase().includes(lowerQuery);
      const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(lowerQuery));

      return titleMatch || descMatch || tagMatch;
    });

    if (query) {
      statusText.textContent = isBn ? `"${query}" এর জন্য সার্চ ফলাফল` : `Results for "${query}"`;
    } else {
      statusText.textContent = isBn ? 'নির্বাচিত সার্চ আইটেমসমূহ' : 'Featured Results';
    }

    countBadge.textContent = `${filtered.length} ${isBn ? 'টি আইটেম' : 'items'}`;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 px-4 rounded-2xl bg-white border border-[#E2E8F0]">
          <div class="w-12 h-12 mx-auto rounded-full bg-[#F4FBF8] text-[#006C4C] flex items-center justify-center text-xl mb-3">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
          <h5 class="text-sm font-bold text-[#0A0D12] mb-1">${isBn ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No direct matches found'}</h5>
          <p class="text-xs text-[#5C5E65] max-w-sm mx-auto mb-4">${isBn ? 'অনুগ্রহ করে "RanSovie", "Founder", "CEO" অথবা "Web Development" লিখে সার্চ করে দেখুন।' : 'Try searching for "RanSovie", "Founder", "CEO", or "Web Development".'}</p>
          <a href="/contact" class="inline-flex items-center gap-2 bg-[#00A878] text-[#0A0D12] font-bold px-4 py-2 rounded-xl text-xs shadow-xs hover:bg-[#008860] transition">
            <span>${isBn ? 'কাস্টম কোটেশন চান?' : 'Need custom assistance?'}</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(item => {
      const title = isBn ? item.titleBn : item.title;
      const desc = isBn ? item.descBn : item.desc;
      const category = isBn ? item.categoryBn : item.category;

      return `
        <a href="${item.url}" class="group block p-3.5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#00A878] hover:shadow-md transition-all duration-150 text-left">
          <div class="flex items-start gap-3.5">
            <div class="w-10 h-10 rounded-xl bg-[#F4FBF8] text-[#006C4C] flex items-center justify-center text-sm shrink-0 group-hover:bg-[#00A878] group-hover:text-[#0A0D12] transition-colors">
              <i class="${item.icon}"></i>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between mb-1">
                <span class="text-[10px] font-bold uppercase tracking-wider text-[#006C4C]">${category}</span>
                <span class="text-[10px] bg-[#F4FBF8] text-[#5C5E65] border border-[#E2E8F0] px-2 py-0.5 rounded-md tabular-nums font-medium">${item.badge}</span>
              </div>
              <h5 class="text-sm font-bold text-[#0A0D12] group-hover:text-[#006C4C] truncate transition-colors">${title}</h5>
              <p class="text-xs text-[#5C5E65] line-clamp-2 mt-0.5 leading-relaxed">${desc}</p>
            </div>
            <div class="text-[#94A3B8] group-hover:text-[#00A878] group-hover:translate-x-1 transition-all pt-2">
              <i class="fa-solid fa-chevron-right text-xs"></i>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  // Update Knowledge Panel Language
  function syncBilingualKnowledgePanel() {
    const isBn = getLang() === 'BN';
    
    // Labels
    const kpBadgeLabel = document.getElementById('kp-badge-label');
    const kpHeading = document.getElementById('kp-leadership-heading');
    const kpChairmanName = document.getElementById('kp-chairman-name');
    const kpChairmanRole = document.getElementById('kp-chairman-role');
    const kpChairmanBio = document.getElementById('kp-chairman-bio');
    const kpChairmanQuote = document.getElementById('kp-chairman-quote');

    const kpCeoName = document.getElementById('kp-ceo-name');
    const kpCeoRole = document.getElementById('kp-ceo-role');
    const kpCeoBio = document.getElementById('kp-ceo-bio');
    const kpCeoQuote = document.getElementById('kp-ceo-quote');

    const kpBtnLeadership = document.getElementById('kp-btn-leadership');
    const kpBtnWhatsapp = document.getElementById('kp-btn-whatsapp');
    const searchFooterHint = document.getElementById('search-footer-hint');
    const searchInput = document.getElementById('ransovie-search-input');

    if (kpBadgeLabel) kpBadgeLabel.textContent = isBn ? 'ভেরিফায়েড নলেজ প্যানেল' : 'Verified Knowledge Panel';
    if (kpHeading) kpHeading.textContent = isBn ? 'কোম্পানি প্রতিষ্ঠাতা ও নেতৃত্ব' : 'Company Founders & Leadership';

    if (kpChairmanName) kpChairmanName.textContent = isBn ? 'মুহাঃ আশরাফুল আলম' : 'Md. Ashraful Alam';
    if (kpChairmanRole) kpChairmanRole.textContent = isBn ? 'চেয়ারম্যান ও প্রতিষ্ঠাতা' : 'Chairman & Founder';
    if (kpChairmanBio) kpChairmanBio.textContent = isBn 
      ? 'RanSovie-এর দীর্ঘমেয়াদি রূপরেখা, মূল লক্ষ্য এবং ক্লায়েন্ট পার্টনারশিপ প্রতিষ্ঠা করেন।' 
      : 'Sets corporate vision, long-term roadmap, and executive business partnerships.';
    if (kpChairmanQuote) kpChairmanQuote.textContent = isBn
      ? '“ভালো ব্যবসা দাঁড়ায় বিশ্বাসের ওপর, আর বিশ্বাস গড়ে ওঠে একটা একটা কাজের মধ্য দিয়ে।”'
      : '“A good business is built on trust, and trust is built one project at a time.”';

    if (kpCeoName) kpCeoName.textContent = isBn ? 'নাফিস ইকবাল' : 'Nafis Iqbal';
    if (kpCeoRole) kpCeoRole.textContent = isBn ? 'সিইও ও প্রতিষ্ঠাতা' : 'CEO & Founder';
    if (kpCeoBio) kpCeoBio.textContent = isBn
      ? 'প্রতিদিনের টেকনিক্যাল অপারেশন, সফটওয়্যার আর্কিটেকচার ও সময়মতো নির্ভুল ডেলিভারি নিশ্চিত করেন।'
      : 'Leads day-to-day operations, full-stack architecture, and client success delivery.';
    if (kpCeoQuote) kpCeoQuote.textContent = isBn
      ? '“আমরা শুধু ওয়েবসাইট তৈরি করি না, আমরা ডিজিটাল ব্যবসা তৈরি করি।”'
      : '“We don’t just build websites, we build digital businesses.”';

    if (kpBtnLeadership) kpBtnLeadership.textContent = isBn ? 'সম্পূর্ণ পরিচিতি দেখুন' : 'Full About & Team';
    if (kpBtnWhatsapp) kpBtnWhatsapp.textContent = isBn ? 'হোয়াটসঅ্যাপ' : 'WhatsApp';
    if (searchFooterHint) searchFooterHint.textContent = isBn ? 'পরামর্শ: "RanSovie", "Founder", "CEO" অথবা যেকোনো সার্ভিস সার্চ করুন' : 'Tip: Type "RanSovie", "Founder", "CEO", or any service';

    if (searchInput) {
      searchInput.placeholder = isBn ? 'RanSovie, সার্ভিস, প্রতিষ্ঠাতা, বা সিইও খুঁজুন...' : 'Search RanSovie, services, founders, CEO...';
    }
  }

  // Listen for language changes from theme-lang.js
  window.addEventListener('ransovieLangChanged', () => {
    syncBilingualKnowledgePanel();
    const input = document.getElementById('ransovie-search-input');
    const query = input ? input.value.trim() : '';
    const activeFilter = document.querySelector('.search-tag-pill.active')?.getAttribute('data-filter') || 'all';
    renderSearchResults(query, activeFilter);
  });

  // Initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSearchModal);
  } else {
    injectSearchModal();
  }
})();
