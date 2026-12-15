document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  if (header && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Copy-to-Clipboard for Code Blocks
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const codeEl = targetId
        ? document.getElementById(targetId)
        : btn.closest('.code-block')?.querySelector('code');
      if (!codeEl) return;

      const text = codeEl.innerText.replace(/^\$\s?/gm, '').trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.innerHTML;
        btn.classList.add('copied');
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = orig;
        }, 1800);
      } catch {
        btn.textContent = 'Copy manually';
      }
    });
  });

  // Hero Terminal Switcher (Lite cPanel vs Lite cPanel Shared)
  const termTabs = document.querySelectorAll('.terminal-tab');
  const termPanels = document.querySelectorAll('.terminal-pane');
  termTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-terminal');
      termTabs.forEach((t) => t.classList.toggle('active', t === tab));
      termPanels.forEach((p) => {
        p.style.display = p.getAttribute('data-terminal-pane') === target ? 'block' : 'none';
      });
    });
  });

  // Feature Category Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      tabPanels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-tab-panel') === target));
    });
  });

  // Edition Advisor Interactive Selector
  const advisorMap = {
    'single-app': {
      badge: 'Recommended: Lite cPanel',
      title: 'Lite cPanel — Single-Server & DevOps Edition',
      desc: 'Best when you control the VPS/dedicated server yourself and want LAMP, LEMP, or Hybrid stacks plus Git CI/CD auto-deploys, Redis & Redis Commander, Docker Compose, and Next.js PM2.',
      href: 'lite-cpanel.html',
      cta: 'Explore Lite cPanel',
      repo: 'https://github.com/litecpanel/Lite-cPanel',
    },
    'shared-host': {
      badge: 'Recommended: Lite cPanel Shared',
      title: 'Lite cPanel Shared — Multi-Tenant Hosting Edition',
      desc: 'Purpose-built for agencies, resellers, and shared hosting servers. Includes Hosting Plans, cgroups v2 limits, Kernel & AppArmor Isolation, BIND9 DNS & Root Nameservers, and Multi-PHP 7.0–8.5.',
      href: 'lite-cpanel-shared.html',
      cta: 'Explore Lite cPanel Shared',
      repo: 'https://github.com/litecpanel/Lite-cPanel-Shared',
    },
    'cicd-dev': {
      badge: 'Recommended: Lite cPanel',
      title: 'Lite cPanel — Vercel-like Push-to-Deploy',
      desc: 'Connect GitHub or GitLab via SSH Deploy Keys or PAT, verify HMAC-SHA256 webhooks, stream live build logs, and auto-deploy Next.js, Docker Compose, or Laravel apps.',
      href: 'lite-cpanel.html#cicd',
      cta: 'See Git CI/CD Workflow',
      repo: 'https://github.com/litecpanel/Lite-cPanel',
    },
    'multi-php-dns': {
      badge: 'Recommended: Lite cPanel Shared',
      title: 'Lite cPanel Shared — DNS + Multi-PHP + Isolation',
      desc: 'Run isolated client accounts with per-domain PHP 7.0–8.5 via Sury APT pinning, authoritative BIND9 DNS zones, jailed SFTP, and Ace Code Editor in File Manager.',
      href: 'lite-cpanel-shared.html#isolation',
      cta: 'See Isolation & DNS',
      repo: 'https://github.com/litecpanel/Lite-cPanel-Shared',
    },
  };

  const advisorOpts = document.querySelectorAll('.advisor-option');
  const advBadge = document.getElementById('advisor-badge');
  const advTitle = document.getElementById('advisor-title');
  const advDesc = document.getElementById('advisor-desc');
  const advLink = document.getElementById('advisor-link');
  const advRepo = document.getElementById('advisor-repo');

  advisorOpts.forEach((opt) => {
    opt.addEventListener('click', () => {
      const key = opt.getAttribute('data-advisor');
      const data = advisorMap[key];
      if (!data) return;

      advisorOpts.forEach((o) => o.classList.toggle('active', o === opt));
      if (advBadge) advBadge.textContent = data.badge;
      if (advTitle) advTitle.textContent = data.title;
      if (advDesc) advDesc.textContent = data.desc;
      if (advLink) {
        advLink.href = data.href;
        advLink.textContent = data.cta;
      }
      if (advRepo) advRepo.href = data.repo;
    });
  });

  // FAQ Accordions
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
});

