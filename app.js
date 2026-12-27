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
      title: 'Lite cPanel — Single-Server, Cluster & DevOps Edition',
      desc: 'Best when you manage your own VPS or multi-server fleet. Includes LAMP/LEMP/Hybrid stacks, Multi-Server Cluster Management, S3 File Manager (AWS, R2, Spaces, MinIO), Git CI/CD, Redis, Migration, and OS Updates.',
      href: 'lite-cpanel.html',
      cta: 'Explore Lite cPanel',
      repo: 'https://github.com/litecpanel/Lite-cPanel',
    },
    'shared-host': {
      badge: 'Recommended: Lite cPanel Shared',
      title: 'Lite cPanel Shared — Multi-Tenant Hosting Edition',
      desc: 'Built for agencies and shared hosting providers on Ubuntu 20.04–26.04 & Debian 11–12. Includes Hosting Plans, cgroups v2 & Kernel Disk/Inode Quotas, AppArmor Isolation, Account Suspend, White-Label Branding, and 1-Click Fail2ban.',
      href: 'lite-cpanel-shared.html',
      cta: 'Explore Lite cPanel Shared',
      repo: 'https://github.com/litecpanel/Lite-cPanel-Shared',
    },
    'cicd-dev': {
      badge: 'Recommended: Lite cPanel',
      title: 'Lite cPanel — Git CI/CD, S3 Browser & Redis',
      desc: 'Push-to-deploy Next.js, Docker Compose, or PHP/Laravel via webhooks, browse & sync S3/R2/Spaces buckets in-panel, and deploy Redis + Redis Commander alongside Server Migration.',
      href: 'lite-cpanel.html#cluster',
      cta: 'See Cluster, S3 & CI/CD',
      repo: 'https://github.com/litecpanel/Lite-cPanel',
    },
    'multi-php-dns': {
      badge: 'Recommended: Lite cPanel Shared',
      title: 'Lite cPanel Shared — DNS, Multi-PHP & Observability',
      desc: 'Run isolated client accounts with Multi-PHP 7.0–8.5, BIND9 authoritative DNS, Uptime & SSL Monitor, MySQL Live Queries & Slow Query Digest, Live Log Streaming, and Tenant Self-Service Backups.',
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

