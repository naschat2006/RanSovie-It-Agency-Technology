import re
import os

NAVBAR_HTML = """  <!-- Navigation Bar -->
  <nav id="navbar" class="bg-[#0B1528] sticky top-0 z-50 shadow-md border-b border-[#1E2E4A] transition-colors duration-300">
    <div class="w-full px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <a href="/" class="flex items-center gap-3 group">
          <div class="relative w-11 h-11 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <img src="/images/ransovie-logo.svg" alt="RanSovie Logo" class="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.45)]" />
          </div>
          <div class="flex flex-col">
            <span class="font-extrabold text-white text-lg tracking-tight leading-tight group-hover:text-brandGold transition-colors">RanSovie</span>
            <span class="text-[9px] font-semibold text-brandGold tracking-widest uppercase">IT Agency & Technology</span>
          </div>
        </a>
        
        <!-- Desktop Links -->
        <div class="hidden lg:flex items-center space-x-7">
          <a href="/" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">Home</a>
          
          <!-- Services Dropdown -->
          <div class="relative group" id="services-nav-group">
            <a href="/services" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition flex items-center gap-1.5 py-4">
              <span>Services</span>
              <i class="fa-solid fa-chevron-down text-[11px] transition-transform duration-200 group-hover:rotate-180 text-slate-400 group-hover:text-brandGold"></i>
            </a>
            
            <!-- Clean Dropdown Menu -->
            <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full w-72 bg-[#0B1528] border border-[#1E2E4A] rounded-2xl shadow-2xl p-3 z-50">
              <div class="space-y-1.5">
                
                <!-- 1. Web Development -->
                <a href="/web-development" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 group/item transition-colors">
                  <div class="w-9 h-9 rounded-lg bg-red-500/15 text-brandRed flex items-center justify-center text-sm shrink-0 group-hover/item:bg-brandRed group-hover/item:text-white transition-colors">
                    <i class="fa-solid fa-code"></i>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-white group-hover/item:text-brandRed transition-colors">Web Development</div>
                    <div class="text-[11px] text-slate-400">Custom Apps & Systems</div>
                  </div>
                </a>

                <!-- 2. Graphic Design -->
                <a href="/graphic-design" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 group/item transition-colors">
                  <div class="w-9 h-9 rounded-lg bg-yellow-500/15 text-brandGold flex items-center justify-center text-sm shrink-0 group-hover/item:bg-brandGold group-hover/item:text-brandNavyDark transition-colors">
                    <i class="fa-solid fa-pen-nib"></i>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-white group-hover/item:text-brandGold transition-colors">Graphic Design</div>
                    <div class="text-[11px] text-slate-400">Brand Identity & UI/UX</div>
                  </div>
                </a>

                <!-- 3. Digital Marketing -->
                <a href="/digital-marketing" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 group/item transition-colors">
                  <div class="w-9 h-9 rounded-lg bg-green-500/15 text-green-400 flex items-center justify-center text-sm shrink-0 group-hover/item:bg-green-500 group-hover/item:text-white transition-colors">
                    <i class="fa-solid fa-chart-line"></i>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-white group-hover/item:text-green-400 transition-colors">Digital Marketing</div>
                    <div class="text-[11px] text-slate-400">SEO, Ads & Growth</div>
                  </div>
                </a>

              </div>

              <!-- Dropdown Footer -->
              <div class="mt-2 pt-2 border-t border-[#1E2E4A]">
                <a href="/services" class="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-brandGold hover:bg-white/5 transition-colors">
                  <span>View Services Hub</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>

          <a href="/portfolio" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">Portfolio</a>
          <a href="/pricing" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">Pricing</a>
          <a href="/about" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">About Us</a>
          <a href="/contact" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">Contact Us</a>
          <a href="/blog" class="nav-link text-slate-100 font-semibold text-sm hover:text-brandGold transition">Blog</a>
        </div>
        
        <!-- Actions (Search + Language + CTA) -->
        <div class="hidden lg:flex items-center space-x-3">
          <!-- Search Modal Trigger Button -->
          <button id="search-modal-trigger" class="flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#1E2E4A] bg-[#111C32] hover:border-brandGold hover:text-brandGold text-xs font-semibold text-slate-200 transition shadow-sm group cursor-pointer" title="Search RanSovie & Leadership (Ctrl+K)">
            <i class="fa-solid fa-magnifying-glass text-brandGold group-hover:scale-110 transition-transform"></i>
            <span class="search-btn-label">Search...</span>
            <kbd class="text-[10px] bg-[#0B1528] text-slate-400 px-1.5 py-0.5 rounded border border-[#1E2E4A] font-mono">⌘K</kbd>
          </button>

          <!-- Language Toggle (EN / BN) -->
          <button id="lang-toggle" class="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1E2E4A] bg-[#111C32] text-xs font-bold transition-all shadow-sm hover:border-brandGold focus:outline-none" title="Switch Language / ভাষা পরিবর্তন (EN / BN)">
            <i class="fa-solid fa-globe text-[11px] text-brandGold"></i>
            <span id="lang-badge-en" class="text-brandGold font-black">EN</span>
            <span class="text-slate-500 text-[10px]">/</span>
            <span id="lang-badge-bn" class="text-slate-400 font-medium">BN</span>
          </button>

          <a href="/contact.html?type=quote" class="bg-brandGold hover:bg-yellow-400 text-brandNavyDark font-extrabold px-5 py-2.5 rounded-lg text-sm transition shadow-lg shadow-brandGold/20 flex items-center gap-2">
            Request a Quote
          </a>
        </div>
        
        <!-- Mobile Menu Toggle & Search -->
        <div class="lg:hidden flex items-center gap-2">
          <button id="search-modal-trigger-mobile" class="w-9 h-9 rounded-full border border-[#1E2E4A] bg-[#111C32] flex items-center justify-center text-xs text-slate-200 hover:border-brandGold hover:text-brandGold transition cursor-pointer" title="Search Agency">
            <i class="fa-solid fa-magnifying-glass text-brandGold"></i>
          </button>
          <button id="lang-toggle-mobile-header" class="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#1E2E4A] bg-[#111C32] text-xs font-bold hover:text-brandGold transition-colors text-slate-200" title="Switch Language (EN / BN)">
            <span id="lang-badge-en-mobile" class="text-brandGold font-black">EN</span>
            <span class="text-slate-500 text-[10px]">/</span>
            <span id="lang-badge-bn-mobile" class="text-slate-400 font-medium">BN</span>
          </button>
          <button id="mobile-menu-btn" class="p-1.5 text-2xl text-white focus:outline-none hover:text-brandGold transition-colors">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Dropdown -->
    <div id="mobile-menu" class="hidden lg:hidden bg-[#0B1528] border-b border-[#1E2E4A] shadow-2xl px-4 py-6 space-y-3 transition-all">
      <!-- Mobile Search Button -->
      <div class="px-2 pb-2">
        <button id="search-modal-trigger-drawer" class="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#111C32] hover:bg-[#162544] border border-[#1E2E4A] rounded-xl text-xs font-semibold text-slate-200 transition">
          <span class="flex items-center gap-2">
            <i class="fa-solid fa-magnifying-glass text-brandGold"></i>
            <span>Search Agency & Leadership...</span>
          </span>
          <span class="text-[10px] bg-[#0B1528] px-2 py-0.5 rounded border border-[#1E2E4A] font-mono text-slate-400">⌘K</span>
        </button>
      </div>
      <a href="/" class="block px-4 py-2 text-brandGold font-bold rounded-lg hover:bg-white/5">Home</a>
      <div class="px-4 py-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Services</span>
        <div class="mt-2 space-y-1 pl-2 border-l-2 border-brandGold/40">
          <a href="/web-development" class="block py-1 text-sm text-slate-200 hover:text-brandGold">Web Development</a>
          <a href="/graphic-design" class="block py-1 text-sm text-slate-200 hover:text-brandGold">Graphic Design</a>
          <a href="/digital-marketing" class="block py-1 text-sm text-slate-200 hover:text-brandGold">Digital Marketing</a>
          <a href="/services" class="block py-1 text-xs text-brandGold font-semibold">View All Services →</a>
        </div>
      </div>
      <a href="/portfolio" class="block px-4 py-2 font-semibold text-slate-200 hover:text-brandGold hover:bg-white/5 rounded-lg">Portfolio</a>
      <a href="/pricing" class="block px-4 py-2 font-semibold text-slate-200 hover:text-brandGold hover:bg-white/5 rounded-lg">Pricing</a>
      <a href="/about" class="block px-4 py-2 font-semibold text-slate-200 hover:text-brandGold hover:bg-white/5 rounded-lg">About Us</a>
      <a href="/contact" class="block px-4 py-2 font-semibold text-slate-200 hover:text-brandGold hover:bg-white/5 rounded-lg">Contact Us</a>
      <a href="/blog" class="block px-4 py-2 font-semibold text-slate-200 hover:text-brandGold hover:bg-white/5 rounded-lg">Blog</a>
      <div class="pt-3 border-t border-[#1E2E4A] flex items-center justify-between px-4">
        <button id="lang-toggle-mobile" class="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-brandGold">
          <i class="fa-solid fa-globe text-brandGold"></i>
          <span>Language:</span>
          <span id="lang-badge-drawer" class="font-bold text-brandGold">EN / BN</span>
        </button>
        <a href="/contact.html?type=quote" class="bg-brandGold text-brandNavyDark font-bold px-4 py-2 rounded text-xs shadow">Request Quote</a>
      </div>
    </div>
  </nav>"""

FOOTER_HTML = """  <!-- Comprehensive Footer -->
  <footer class="bg-[#0B1528] text-white pt-24 border-t border-[#1E2E4A] overflow-hidden relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Newsletter Subscription -->
      <div class="bg-[#111C32] border border-[#1E2E4A] rounded-2xl p-8 md:p-14 mb-20 flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl">
        <div class="absolute inset-0 bg-gradient-to-r from-brandGold/5 to-transparent pointer-events-none"></div>
        <div class="relative z-10 lg:w-1/2 text-center lg:text-left">
          <h3 class="text-3xl md:text-4xl font-bold mb-4 text-white">Stay ahead of the curve.</h3>
          <p class="text-slate-300 font-medium text-lg">Subscribe to our newsletter for the latest insights in strategy, tech, and design.</p>
        </div>
        <div class="relative z-10 lg:w-1/2 w-full">
          <form action="https://formspree.io/f/placeholder" method="POST" class="flex flex-col sm:flex-row gap-3">
            <input type="email" name="email" placeholder="Enter your email address" required class="flex-1 bg-[#0B1528] border border-[#1E2E4A] focus:border-brandGold focus:ring-1 focus:ring-brandGold rounded-lg px-5 py-4 text-white outline-none transition-colors font-medium placeholder-slate-400">
            <button type="submit" class="bg-brandRed hover:bg-red-600 text-white px-8 py-4 rounded-lg font-bold transition-colors shadow-lg shadow-brandRed/20 whitespace-nowrap">Subscribe Now</button>
          </form>
        </div>
      </div>
      
      <!-- Footer Columns -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
        
        <!-- Column 1: Brand -->
        <div class="lg:col-span-4">
          <a href="/" class="flex items-center gap-3 mb-6 group">
            <div class="relative w-12 h-12 flex items-center justify-center">
              <img src="/images/ransovie-logo.svg" alt="RanSovie Logo" class="w-full h-full object-contain filter drop-shadow-[0_2px_12px_rgba(212,175,55,0.4)]" />
            </div>
            <div class="flex flex-col">
              <span class="font-bold text-2xl tracking-tight text-white leading-tight">RanSovie</span>
              <span class="text-xs text-brandGold font-semibold uppercase tracking-widest">IT Agency & Technology</span>
            </div>
          </a>
          <p class="text-slate-300 mb-8 leading-relaxed font-medium pr-4">
            Strategic Design, Advanced Tech & Targeted Growth. We partner with ambitious leaders to build exceptional digital experiences.
          </p>
          <div class="flex space-x-4">
            <a href="#" aria-label="LinkedIn" class="w-11 h-11 rounded-full bg-[#111C32] flex items-center justify-center text-slate-300 hover:text-brandGold hover:bg-[#162544] transition-all border border-[#1E2E4A] hover:border-brandGold"><i class="fa-brands fa-linkedin-in text-lg"></i></a>
            <a href="#" aria-label="Twitter" class="w-11 h-11 rounded-full bg-[#111C32] flex items-center justify-center text-slate-300 hover:text-brandGold hover:bg-[#162544] transition-all border border-[#1E2E4A] hover:border-brandGold"><i class="fa-brands fa-twitter text-lg"></i></a>
            <a href="#" aria-label="Instagram" class="w-11 h-11 rounded-full bg-[#111C32] flex items-center justify-center text-slate-300 hover:text-brandGold hover:bg-[#162544] transition-all border border-[#1E2E4A] hover:border-brandGold"><i class="fa-brands fa-instagram text-lg"></i></a>
            <a href="#" aria-label="Facebook" class="w-11 h-11 rounded-full bg-[#111C32] flex items-center justify-center text-slate-300 hover:text-brandGold hover:bg-[#162544] transition-all border border-[#1E2E4A] hover:border-brandGold"><i class="fa-brands fa-facebook-f text-lg"></i></a>
          </div>
        </div>
        
        <!-- Column 2: Quick Links -->
        <div class="lg:col-span-2 lg:col-start-6">
          <h4 class="text-lg font-bold mb-6 text-white uppercase tracking-wider">Explore</h4>
          <ul class="space-y-4 text-slate-300 font-medium">
            <li><a href="/" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Home</a></li>
            <li><a href="/services" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Services</a></li>
            <li><a href="/about" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">About</a></li>
            <li><a href="/portfolio" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Portfolio</a></li>
            <li><a href="/blog" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Blog</a></li>
            <li><a href="/contact" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Contact</a></li>
          </ul>
        </div>
        
        <!-- Column 3: Legal -->
        <div class="lg:col-span-2">
          <h4 class="text-lg font-bold mb-6 text-white uppercase tracking-wider">Legal</h4>
          <ul class="space-y-4 text-slate-300 font-medium">
            <li><a href="/privacy" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Privacy Policy</a></li>
            <li><a href="/terms" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Terms of Service</a></li>
            <li><a href="/refund" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Refund Policy</a></li>
            <li><a href="#" class="hover:text-brandGold transition-colors inline-block hover:translate-x-1 transform duration-200">Cookie Policy</a></li>
          </ul>
        </div>
        
        <!-- Column 4: Contact -->
        <div class="lg:col-span-3" id="contact">
          <h4 class="text-lg font-bold mb-6 text-white uppercase tracking-wider">Get in Touch</h4>
          <ul class="space-y-5 text-slate-300 mb-8 font-medium">
            <li class="flex items-start gap-4">
              <i class="fa-solid fa-location-dot mt-1 text-brandGold text-lg"></i>
              <span class="leading-relaxed">IMUM Madani Chattar, BGB Battalion-35, Pathalia, Jamalpur-2000.</span>
            </li>
            <li class="flex items-center gap-4">
              <i class="fa-solid fa-envelope text-brandGold text-lg"></i>
              <a href="mailto:ransovieiatechnologybd@gmail.com" class="hover:text-brandGold transition-colors">ransovieiatechnologybd@gmail.com</a>
            </li>
            <li class="flex items-center gap-4">
              <i class="fa-solid fa-phone text-brandGold text-lg"></i>
              <a href="tel:+8809638661612" class="hover:text-brandGold transition-colors">+8809638661612</a>
            </li>
            <li class="flex items-center gap-4">
              <i class="fa-solid fa-clock text-brandGold text-lg"></i>
              <span>9am - 10pm</span>
            </li>
          </ul>
          <a href="https://calendly.com/placeholder" target="_blank" rel="noopener noreferrer" class="inline-block border-2 border-brandGold text-brandGold hover:bg-brandGold hover:text-brandNavyDark px-8 py-3 rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
            Book a 15-Min Call
          </a>
        </div>
      </div>
      
      <!-- Bottom Bar -->
      <div class="border-t border-[#1E2E4A] py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm font-medium">
        <p>&copy; 2026 RanSovie It Agency & Technology. All rights reserved.</p>
        <p class="tracking-wide flex items-center gap-2 text-brandGold">
          <i class="fa-solid fa-gem text-brandGold"></i>
          A Ar Raiyan International Group of Company
        </p>
      </div>
    </div>
  </footer>"""

def fix_malformed_classes(content):
    content = content.replace('hover:bg-gray-50:bg-gray-800', 'hover:bg-gray-100')
    content = content.replace('hover:border-brandGold:border-brandGold', 'hover:border-brandGold')
    content = content.replace('hover:text-brandGold:text-brandGold', 'hover:text-brandGold')
    content = content.replace('hover:text-gray-900:text-white', 'hover:text-brandNavyDark')
    return content

def set_active_nav_link(nav_html, page_filename):
    # Remove active from all nav-links
    res = nav_html.replace('nav-link active text-brandGold font-bold', 'nav-link text-slate-100 font-semibold')
    res = res.replace('nav-link active', 'nav-link')
    
    mapping = {
        'index.html': ('href="/" class="nav-link', 'href="/" class="nav-link active text-brandGold font-bold'),
        'services.html': ('href="/services" class="nav-link', 'href="/services" class="nav-link active text-brandGold font-bold'),
        'web-development.html': ('href="/services" class="nav-link', 'href="/services" class="nav-link active text-brandGold font-bold'),
        'graphic-design.html': ('href="/services" class="nav-link', 'href="/services" class="nav-link active text-brandGold font-bold'),
        'digital-marketing.html': ('href="/services" class="nav-link', 'href="/services" class="nav-link active text-brandGold font-bold'),
        'portfolio.html': ('href="/portfolio" class="nav-link', 'href="/portfolio" class="nav-link active text-brandGold font-bold'),
        'pricing.html': ('href="/pricing" class="nav-link', 'href="/pricing" class="nav-link active text-brandGold font-bold'),
        'about.html': ('href="/about" class="nav-link', 'href="/about" class="nav-link active text-brandGold font-bold'),
        'contact.html': ('href="/contact" class="nav-link', 'href="/contact" class="nav-link active text-brandGold font-bold'),
        'blog.html': ('href="/blog" class="nav-link', 'href="/blog" class="nav-link active text-brandGold font-bold'),
    }
    
    if page_filename in mapping:
        target, replacement = mapping[page_filename]
        res = res.replace(target, replacement, 1)
        
    return res

def process_file(filepath):
    filename = os.path.basename(filepath)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update Navigation Bar
    page_nav = set_active_nav_link(NAVBAR_HTML, filename)
    nav_pattern = r'<!-- Navigation Bar -->.*?<nav id="navbar".*?</nav>'
    if re.search(nav_pattern, content, flags=re.DOTALL):
        content = re.sub(nav_pattern, page_nav, content, flags=re.DOTALL)
    else:
        # Check without comment
        nav_pattern2 = r'<nav id="navbar".*?</nav>'
        if re.search(nav_pattern2, content, flags=re.DOTALL):
            content = re.sub(nav_pattern2, page_nav, content, flags=re.DOTALL)

    # 2. Update Footer
    # Check if there is a Footer CTA section
    cta_pattern = r'<section class="relative bg-brandNavyDark pt-24 pb-16 overflow-hidden">.*?</section>'
    # Replace CTA button with high-contrast gold button
    new_cta_btn = '<a href="/contact" class="inline-flex items-center gap-2 bg-brandGold hover:bg-yellow-400 text-brandNavyDark font-extrabold px-10 py-3.5 rounded-lg transition duration-300 shadow-xl shadow-brandGold/20">'
    content = re.sub(r'<a href="/contact"[^>]*class="[^"]*border-2 border-brandGold[^"]*"', new_cta_btn, content)

    footer_pattern = r'<!-- Comprehensive Footer -->.*?</footer>'
    if re.search(footer_pattern, content, flags=re.DOTALL):
        content = re.sub(footer_pattern, FOOTER_HTML, content, flags=re.DOTALL)
    else:
        # Check without comment, e.g. <footer ...> ... </footer>
        footer_pattern2 = r'<footer[^>]*>.*?</footer>'
        if re.search(footer_pattern2, content, flags=re.DOTALL):
            content = re.sub(footer_pattern2, FOOTER_HTML, content, flags=re.DOTALL)

    # 3. Clean malformed classes
    content = fix_malformed_classes(content)

    # 4. Page-specific contrast fixes
    if filename == 'about.html':
        # Fix white text on white section
        content = content.replace(
            '<section class="py-32 px-4 sm:px-8 lg:px-16 relative z-10 bg-white min-h-screen pt-40">',
            '<section class="py-32 px-4 sm:px-8 lg:px-16 relative z-10 bg-[#FAF9F6] min-h-screen pt-40">'
        )
        content = content.replace(
            '<h1 class="text-4xl sm:text-5xl font-black text-white">',
            '<h1 class="text-4xl sm:text-5xl font-black text-brandNavyDark">'
        )
        content = content.replace(
            '<p class="text-gray-300 text-base leading-relaxed">',
            '<p class="text-gray-700 text-base leading-relaxed font-medium">'
        )
        content = content.replace(
            '<h2 class="text-3xl font-black text-white">',
            '<h2 class="text-3xl font-black text-brandNavyDark">'
        )
        # Fix Leadership cards
        content = content.replace('bg-gray-50 p-8 rounded-2xl border border-gray-200 text-center space-y-4 shadow-xl flex flex-col items-center',
                                  'bg-white p-8 rounded-3xl border border-gray-200/90 text-center space-y-4 shadow-xl flex flex-col items-center card-hover transition-all duration-300')
        content = content.replace('text-brandGold font-semibold text-base', 'text-brandGold font-bold text-base')
        content = content.replace('text-gray-800 italic text-sm font-medium pt-2 border-t border-gray-200 w-full',
                                  'text-gray-800 italic text-sm font-medium pt-3 border-t border-gray-100 w-full')

    elif filename == 'pricing.html':
        # Fix buttons on pricing cards
        content = re.sub(
            r'<a href="/contact\.html\?type=quote&plan=Basic"[^>]*>Choose Plan</a>',
            '<a href="/contact.html?type=quote&plan=Basic" class="block w-full bg-brandGold hover:bg-yellow-400 text-brandNavyDark font-bold py-3.5 rounded-lg shadow-md transition text-center">Choose Plan</a>',
            content
        )
        content = re.sub(
            r'<a href="/contact\.html\?type=quote&plan=Professional"[^>]*>Choose Plan</a>',
            '<a href="/contact.html?type=quote&plan=Professional" class="block w-full bg-brandGold hover:bg-yellow-400 text-brandNavyDark font-bold py-3.5 rounded-lg shadow-lg transition text-center">Choose Plan</a>',
            content
        )
        content = re.sub(
            r'<a href="/contact\.html\?type=quote&plan=Enterprise"[^>]*>Contact Us</a>',
            '<a href="/contact.html?type=quote&plan=Enterprise" class="block w-full bg-brandGold hover:bg-yellow-400 text-brandNavyDark font-bold py-3.5 rounded-lg shadow-md transition text-center">Contact Us</a>',
            content
        )
        # Update Professional card bg to deep Navy Blue
        content = content.replace('bg-brandNavyDark p-10 rounded-xl shadow-xl border-2 border-brandGold transform md:-translate-y-4 relative',
                                  'bg-[#0B1528] p-10 rounded-xl shadow-2xl border-2 border-brandGold transform md:-translate-y-4 relative text-white')

    elif filename == 'contact.html':
        # Fix tabs in HTML
        content = content.replace(
            '<button type="button" id="tab-btn-quote" class="py-2.5 px-4 text-xs sm:text-sm font-bold rounded-lg transition-all text-gray-700 hover:text-white bg-gray-200 flex items-center justify-center gap-2" role="tab">Request a Quote</button>',
            '<button type="button" id="tab-btn-quote" class="py-2.5 px-4 text-xs sm:text-sm font-bold rounded-lg transition-all text-gray-800 hover:text-brandNavyDark bg-gray-100 hover:bg-gray-200 border border-gray-200 flex items-center justify-center gap-2" role="tab">Request a Quote</button>'
        )
        content = content.replace(
            '<button type="button" id="tab-btn-feedback" class="py-2.5 px-4 text-xs sm:text-sm font-bold rounded-lg transition-all text-gray-700 hover:text-white bg-gray-200 flex items-center justify-center gap-2" role="tab">Feedback/Suggestion</button>',
            '<button type="button" id="tab-btn-feedback" class="py-2.5 px-4 text-xs sm:text-sm font-bold rounded-lg transition-all text-gray-800 hover:text-brandNavyDark bg-gray-100 hover:bg-gray-200 border border-gray-200 flex items-center justify-center gap-2" role="tab">Feedback/Suggestion</button>'
        )
        # Fix JS switchTab tab styling so inactive tabs remain readable on hover
        content = content.replace(
            "text-gray-700 hover:text-white bg-gray-200 flex items-center justify-center gap-2",
            "text-gray-800 hover:text-brandNavyDark bg-gray-100 hover:bg-gray-200 border border-gray-200 flex items-center justify-center gap-2"
        )

    elif filename == 'web-development.html':
        content = content.replace(
            '<button id="tab-btn-delivered" class="px-6 py-2.5 rounded-lg text-sm font-bold transition-all text-gray-500 hover:text-gray-900:text-white" onclick="switchTab(\'delivered\')">',
            '<button id="tab-btn-delivered" class="px-6 py-2.5 rounded-lg text-sm font-bold transition-all text-gray-700 hover:text-brandNavyDark hover:bg-gray-200" onclick="switchTab(\'delivered\')">'
        )
        content = content.replace(
            '<a href="/portfolio" class="px-8 py-4 border border-gray-300 hover:border-brandRed rounded-xl font-bold text-base transition-all">',
            '<a href="/portfolio" class="px-8 py-4 bg-white border-2 border-gray-300 hover:border-brandRed hover:text-brandRed text-gray-900 rounded-xl font-bold text-base transition-all shadow-sm">'
        )

    elif filename == 'graphic-design.html':
        content = content.replace(
            '<a href="/portfolio" class="px-8 py-4 border border-gray-300 hover:border-brandGold rounded-xl font-bold text-base transition-all">',
            '<a href="/portfolio" class="px-8 py-4 bg-white border-2 border-gray-300 hover:border-brandGold hover:text-brandGold text-gray-900 rounded-xl font-bold text-base transition-all shadow-sm">'
        )

    elif filename == 'digital-marketing.html':
        content = content.replace(
            '<a href="/portfolio" class="px-8 py-4 border border-gray-300 hover:border-green-500 rounded-xl font-bold text-base transition-all">',
            '<a href="/portfolio" class="px-8 py-4 bg-white border-2 border-gray-300 hover:border-green-600 hover:text-green-600 text-gray-900 rounded-xl font-bold text-base transition-all shadow-sm">'
        )

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully processed {filepath}")

html_files = [
    'index.html',
    'about.html',
    'services.html',
    'web-development.html',
    'graphic-design.html',
    'digital-marketing.html',
    'portfolio.html',
    'pricing.html',
    'contact.html',
    'blog.html'
]

for hf in html_files:
    if os.path.exists(hf):
        process_file(hf)
