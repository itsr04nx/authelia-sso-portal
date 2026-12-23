// Rohan Run Place - Unified SSO & Homelab Portal Experience
(function () {
  'use strict';

  function readPortalThemeCookie() {
    const m = document.cookie.match(/(?:^|;\s*)rui_theme=(dark|light)(?:;|$)/);
    return m ? m[1] : null;
  }
  function writePortalThemeCookie(t) {
    const h = location.hostname || '';
    const d = (h.endsWith('.rohan.run.place') || h === 'rohan.run.place') ? '; Domain=.rohan.run.place' : '';
    const sec = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `rui_theme=${t}; Path=/; Max-Age=31536000; SameSite=Lax${d}${sec}`;
  }
  function getPreferredPortalTheme() {
    let saved = readPortalThemeCookie();
    if (!saved) {
      try { saved = localStorage.getItem('rui-theme'); } catch (_) {}
    }
    if (saved === 'dark' || saved === 'light') return saved;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function applyPortalTheme(t) {
    const mode = (t === 'dark') ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    if (document.body) document.body.setAttribute('data-theme', mode);
    try { localStorage.setItem('rui-theme', mode); } catch (_) {}
    writePortalThemeCookie(mode);
    const btn = document.getElementById('portal-theme-btn');
    if (btn) {
      const sun = btn.querySelector('.pt-sun');
      const moon = btn.querySelector('.pt-moon');
      const lbl = btn.querySelector('.pt-lbl');
      if (sun) sun.style.display = mode === 'dark' ? 'inline-block' : 'none';
      if (moon) moon.style.display = mode === 'dark' ? 'none' : 'inline-block';
      if (lbl) lbl.textContent = mode === 'dark' ? 'Light' : 'Dark';
      btn.setAttribute('title', mode === 'dark' ? 'Switch to Light mode' : 'Switch to Matte Black dark mode');
      btn.setAttribute('aria-label', btn.getAttribute('title'));
    }
  }
  applyPortalTheme(getPreferredPortalTheme());


  const BRAND_NAME = 'Rohan Run Place';

  const BASE_APPS = [
    {
      id: 'myapps',
      name: 'MyApps',
      keywords: 'MyApps workspace',
      url: 'https://myapps.rohan.run.place/',
      subdomain: 'myapps.rohan.run.place',
      category: 'Development',
      logo: '/portal/icons/myapps.svg',
      isAllowed: (u) => u.isAdmin || u.groups.includes('apps-all') || u.groups.includes('ai-dev-core') || u.groups.includes('myapps') || u.groups.includes('app-myapps') || u.groups.includes('browser') || u.groups.includes('app-browser')
    },
    {
      id: 'portainer',
      name: 'Portainer',
      keywords: 'Portainer CE containers docker',
      url: 'https://portainer.rohan.run.place/',
      subdomain: 'portainer.rohan.run.place',
      category: 'Infrastructure',
      logo: '/portal/icons/portainer.svg',
      isAllowed: (u) => u.isAdmin || u.groups.includes('portainer') || u.groups.includes('app-portainer')
    },
    {
      id: 'firewall',
      name: 'Firewall',
      keywords: 'Firewall Traffic Limiter AdGuard DNS',
      url: 'https://firewall.rohan.run.place/',
      subdomain: 'firewall.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/firewall/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('firewall') || u.groups.includes('app-firewall')
    },
    {
      id: 'offboarding',
      name: 'Admin',
      keywords: 'User Administration offboarding',
      url: 'https://auth.rohan.run.place/admin/offboarding',
      subdomain: 'auth.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/user/icon-128.png',
      isAllowed: (u) => u.isAdmin
    },
    {
      id: 'metrics',
      name: 'Metrics',
      keywords: 'Cluster Metrics Netdata',
      url: 'https://metrics.rohan.run.place/',
      subdomain: 'metrics.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/metrics/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('metrics') || u.groups.includes('app-metrics')
    },
    {
      id: 'status',
      name: 'Status',
      keywords: 'System Status Uptime Kuma',
      url: 'https://status.rohan.run.place/',
      subdomain: 'status.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/status/icon-128.png',
      isAllowed: () => true
    },
    {
      id: 'jobs',
      name: 'Jobs',
      keywords: 'Scheduled Jobs Audit cron',
      url: 'https://jobs.rohan.run.place/',
      subdomain: 'jobs.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/jobs/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('jobs') || u.groups.includes('app-jobs')
    
    },
    {
      id: 'db',
      name: 'Databases',
      keywords: 'Firm DB Explorer database sql',
      url: 'https://db.rohan.run.place/',
      subdomain: 'db.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/db/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('dba') || u.groups.includes('db') || u.groups.includes('app-db-explorer')},
    {
      id: 'incidents',
      name: 'Incidents',
      keywords: 'Firm Incident Viewer alerts',
      url: 'https://incidents.rohan.run.place/',
      subdomain: 'incidents.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/incidents/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('internal') || u.groups.includes('incidents') || u.groups.includes('app-incidents') || u.groups.includes('apps-all')
    },
    {
      id: 'internal',
      name: 'Internal',
      keywords: 'Internal Homelab Hub docs',
      url: 'https://internal.rohan.run.place/',
      subdomain: 'internal.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/internal/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('internal') || u.groups.includes('app-internal-hub') || u.groups.includes('apps-all')
    },
    {
      id: 'goto',
      name: 'Gotos',
      keywords: 'In-House DNS Gotos shortcuts',
      url: 'https://goto.rohan.run.place/gotos',
      subdomain: 'goto.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/goto/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('goto') || u.groups.includes('app-gotos') || u.groups.includes('apps-all')
    },
    {
      id: 'koel',
      name: 'Koel',
      keywords: 'Koel Music audio',
      url: 'https://koel.rohan.run.place/',
      subdomain: 'koel.rohan.run.place',
      category: 'Media',
      logo: 'https://ui.rohan.run.place/brand/assets/koel/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('koel') || u.groups.includes('app-koel') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'paperclip',
      name: 'Paperclip',
      keywords: 'Paperclip AI Orchestrator agents',
      url: 'https://paperclip.rohan.run.place/',
      subdomain: 'paperclip.rohan.run.place',
      category: 'AI Tools',
      logo: 'https://ui.rohan.run.place/brand/assets/paperclip/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('paperclip') || u.groups.includes('app-paperclip') || u.groups.includes('ai') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'openhands',
      name: 'OpenHands',
      badge: 'Maintenance',
      badgeClass: 'warn',
      keywords: 'OpenHands AI Maintenance',
      url: 'https://openhands.rohan.run.place/',
      subdomain: 'openhands.rohan.run.place',
      category: 'AI Tools',
      logo: 'https://ui.rohan.run.place/brand/assets/openhands/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('ai-dev-core') || u.groups.includes('openhands') || u.groups.includes('app-openhands') || u.groups.includes('apps-all')
    },
    {
      id: 'snappymail',
      name: 'Mail',
      keywords: 'SnappyMail webmail email',
      url: 'https://mail.rohan.run.place/',
      subdomain: 'mail.rohan.run.place',
      category: 'Mail',
      logo: 'https://ui.rohan.run.place/brand/assets/mail/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('mail') || u.groups.includes('mail-all') || u.groups.includes('webmail') || u.groups.includes('app-webmail') || u.groups.includes('users') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'myai',
      name: 'MyAI',
      keywords: 'MyAI copilot chat',
      url: 'https://myai.rohan.run.place/',
      subdomain: 'myai.rohan.run.place',
      category: 'AI Tools',
      logo: 'https://ui.rohan.run.place/brand/assets/myai/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('myai') || u.groups.includes('app-myai') || u.groups.includes('users') || u.groups.includes('ai') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'repo',
      name: 'Repos',
      keywords: 'Repo Explorer git code',
      url: 'https://repo.rohan.run.place/',
      subdomain: 'repo.rohan.run.place',
      category: 'Development',
      logo: 'https://ui.rohan.run.place/brand/assets/repo/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('repo') || u.groups.includes('app-repo') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'ai',
      name: 'Gateway',
      keywords: 'Firm AI Gateway router llm',
      url: 'https://ai.rohan.run.place/',
      subdomain: 'ai.rohan.run.place',
      category: 'AI Tools',
      logo: 'https://ui.rohan.run.place/brand/assets/ai-gateway/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('ai') || u.groups.includes('app-ai-gateway') || u.groups.includes('ai-dev-core') || u.groups.includes('apps-all')
    },
    {
      id: 'opencode',
      name: 'OpenCode',
      keywords: 'OpenCode IDE',
      url: 'https://opencode.rohan.run.place/',
      subdomain: 'opencode.rohan.run.place',
      category: 'Development',
      logo: 'https://ui.rohan.run.place/brand/assets/opencode/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('ai-dev-core') || u.groups.includes('opencode') || u.groups.includes('app-opencode') || u.groups.includes('apps-all')
    },
    {
      id: 'opencode-host',
      name: 'OpenCode',
      badge: 'Host',
      badgeClass: 'info',
      keywords: 'OpenCode A1 Host',
      url: 'https://opencode-host.rohan.run.place/',
      subdomain: 'opencode-host.rohan.run.place',
      category: 'Development',
      logo: 'https://ui.rohan.run.place/brand/assets/opencode-host/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('admins') || u.groups.includes('opencode-host') || u.groups.includes('app-opencode-host') || u.groups.includes('apps-all')
    },
    {
      id: 'lldap',
      name: 'Directory',
      keywords: 'User Directory LLDAP ldap',
      url: 'https://user.rohan.run.place/',
      subdomain: 'user.rohan.run.place',
      category: 'Identity',
      logo: 'https://ui.rohan.run.place/brand/assets/user/icon-128.png',
      isAllowed: () => true
    },
    {
      id: 'cockpit',
      name: 'Cockpit',
      keywords: 'Cockpit Console linux',
      url: 'https://cockpit.rohan.run.place/',
      subdomain: 'cockpit.rohan.run.place',
      category: 'Infrastructure',
      logo: 'https://ui.rohan.run.place/brand/assets/cockpit/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('cockpit') || u.groups.includes('app-cockpit')
    },
    {
      id: 'mailpit',
      name: 'Mailpit',
      keywords: 'Mailpit Testing smtp',
      url: 'https://mailpit.rohan.run.place/',
      subdomain: 'mailpit.rohan.run.place',
      category: 'Mail',
      logo: 'https://ui.rohan.run.place/brand/assets/mailpit/icon-128.png',
      isAllowed: (u) => u.isAdmin || u.groups.includes('mailpit') || u.groups.includes('app-mailpit') || u.groups.includes('apps-all')
    }
  ];

  let APPS = [...BASE_APPS];

  function normalizeUrl(u) {
    if (!u) return '';
    try {
      const parsed = new URL(u);
      return (parsed.hostname + parsed.pathname).replace(/\/+$/, '').toLowerCase();
    } catch (e) {
      return u.replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase();
    }
  }

  async function loadDynamicApps() {
    try {
      const res = await fetch('/portal/api/apps', { credentials: 'same-origin' });
      if (res.ok) {
        const dynamicList = await res.json();
        if (Array.isArray(dynamicList) && dynamicList.length > 0) {
          const baseUrls = new Set(BASE_APPS.map(a => normalizeUrl(a.url)));
          const baseIds = new Set(BASE_APPS.map(a => a.id.toLowerCase()));
          const ignoredKeywords = new Set([
            'auth', 'go', 'goto', 'user', 'users', 'mail', 'webmail', 'snappymail', 'lldap',
            'browser', 'myapps', 'portainer', 'firewall', 'status', 'jobs', 'internal', 'koel', 'paperclip', 'openhands', 'opencode', 'cockpit', 'mailpit',
            'whoami'
          ]);

          const dynamicNewApps = [];
          for (const g of dynamicList) {
            const kw = (g.keyword || '').toLowerCase().trim();
            if (!kw || ignoredKeywords.has(kw) || baseIds.has(kw)) {
              continue;
            }
            const targetUrl = g.target_url || `https://${kw}.rohan.run.place/`;
            const norm = normalizeUrl(targetUrl);
            if (baseUrls.has(norm)) {
              continue;
            }
            if (dynamicNewApps.some(a => normalizeUrl(a.url) === norm || a.id === kw)) {
              continue;
            }

            const sub = (targetUrl.includes('//')) ? targetUrl.split('/')[2].split(':')[0] : `${kw}.rohan.run.place`;
            dynamicNewApps.push({
              id: kw,
              name: kw === 'load' ? 'Load' : (g.title || kw.toUpperCase()),
              url: targetUrl,
              subdomain: sub,
              category: g.category || 'Infrastructure',
              description: g.description || '',
              logo: kw === 'load' ? 'https://ui.rohan.run.place/brand/assets/metrics/icon-128.png' : `/portal/icons/${kw}.svg`,
              isAllowed: (u) => {
                if (u.isAdmin || u.groups.includes('apps-all') || u.groups.includes(kw)) return true;
                return false;
              }
            });
          }

          APPS = [...BASE_APPS, ...dynamicNewApps];
          return;
        }
      }
    } catch (e) {
      console.warn("Could not load dynamic apps from /portal/api/apps:", e);
    }
    APPS = [...BASE_APPS];
  }

  async function checkUserSession() {
    try {
      const res = await fetch('/portal-user.json', { credentials: 'same-origin' });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data.user) return null;
      const groupList = (data.groups || '').split(',').map((s) => s.trim().toLowerCase());
      const isAdmin = data.user === 'admin' || groupList.includes('admins') || groupList.includes('lldap_admin');
      return {
        username: data.user,
        name: data.name || data.user,
        email: data.email || `${data.user}@rohan.run.place`,
        groups: groupList,
        isAdmin: isAdmin
      };
    } catch (e) {
      return null;
    }
  }

  // -------------------------------------------------------------------------
  // 1. ENHANCE LOGIN PAGE (Step 1)
  // -------------------------------------------------------------------------
  function enhanceLoginPage() {
    const stage = document.getElementById('first-factor-stage');
    if (!stage) return;

    const cardContainer = stage.querySelector('.mx-auto.w-full') || stage.querySelector('.mx-auto');
    if (!cardContainer) return;

    if (document.title !== `Sign In — ${BRAND_NAME}`) {
      document.title = `Sign In — ${BRAND_NAME}`;
    }

    // Prepend Left Hero Panel with Unsplash Backdrop
    if (!document.getElementById('salesskip-hero-panel')) {
      const heroPanel = document.createElement('div');
      heroPanel.id = 'salesskip-hero-panel';
      heroPanel.className = 'salesskip-hero-panel';
      heroPanel.innerHTML = `
        <div class="salesskip-hero-top">
          <div class="salesskip-star-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#ffffff" stroke-width="7" stroke-linecap="round">
                <line x1="32" y1="10" x2="32" y2="54"/>
                <line x1="10" y1="32" x2="54" y2="32"/>
                <line x1="16.4" y1="16.4" x2="47.6" y2="47.6"/>
                <line x1="47.6" y1="16.4" x2="16.4" y2="47.6"/>
              </g>
            </svg>
          </div>
          <span class="salesskip-hero-badge">${BRAND_NAME}</span>
        </div>

        <div class="salesskip-hero-content">
          <h1 class="salesskip-hero-title">
            Infrastructure<br/>Access Portal
          </h1>
          <p class="salesskip-hero-desc">
            Authorized access to cloud workspaces, development environments, and internal operations. 🔒
          </p>
        </div>

        <div class="salesskip-hero-footer">
          © 2026 ${BRAND_NAME}
        </div>
      `;
      cardContainer.insertBefore(heroPanel, cardContainer.firstChild);
    }

    // Insert Right Panel Header above form
    const form = stage.querySelector('#form-login') || stage.querySelector('form');
    if (form && !document.getElementById('salesskip-right-header')) {
      const rightHeader = document.createElement('div');
      rightHeader.id = 'salesskip-right-header';
      rightHeader.innerHTML = `
        <div class="salesskip-right-brand">${BRAND_NAME}</div>
        <div class="salesskip-welcome-wrap">
          <h2 class="salesskip-welcome-title">Sign In</h2>
          <p class="salesskip-welcome-sub">Enter your credentials or authenticate with a registered passkey.</p>
        </div>
      `;
      form.parentNode.insertBefore(rightHeader, form);
    }

    // Customize Primary Button Text
    const signInBtn = stage.querySelector('#sign-in-button');
    if (signInBtn) {
      if (signInBtn.childNodes && signInBtn.childNodes.length > 0) {
        for (let i = 0; i < signInBtn.childNodes.length; i++) {
          if (signInBtn.childNodes[i].nodeType === Node.TEXT_NODE) {
            signInBtn.childNodes[i].nodeValue = 'Sign In';
            break;
          }
        }
      }
    }

    // Insert password reset link
    if (form && !document.getElementById('salesskip-footer-links')) {
      const footerLinks = document.createElement('div');
      footerLinks.id = 'salesskip-footer-links';
      footerLinks.innerHTML = `
        <div class="salesskip-forget-wrap">
          Forgot password? <span class="salesskip-click-here" id="salesskip-forget-link">Reset password</span>
        </div>
      `;
      form.parentNode.appendChild(footerLinks);

      const forgetLink = document.getElementById('salesskip-forget-link');
      if (forgetLink) {
        forgetLink.addEventListener('click', (e) => {
          e.preventDefault();
          window.location.href = '/reset-password/step1';
        });
      }
    }
  }

  // -------------------------------------------------------------------------
  // 2. ENHANCE FORGOT PASSWORD PAGE (Step 1: Enter Username)
  // -------------------------------------------------------------------------
  function enhanceResetPasswordStep1() {
    const stage = document.getElementById('reset-password-step1-stage');
    if (!stage) return;

    const cardContainer = stage.querySelector('.mx-auto.w-full') || stage.querySelector('.mx-auto');
    if (!cardContainer) return;

    if (!document.getElementById('reset-hero-panel')) {
      const heroPanel = document.createElement('div');
      heroPanel.id = 'reset-hero-panel';
      heroPanel.className = 'salesskip-hero-panel reset-hero';
      heroPanel.innerHTML = `
        <div class="salesskip-star-icon">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#ffffff" stroke-width="7" stroke-linecap="round">
              <line x1="32" y1="10" x2="32" y2="54"/>
              <line x1="10" y1="32" x2="54" y2="32"/>
              <line x1="16.4" y1="16.4" x2="47.6" y2="47.6"/>
              <line x1="47.6" y1="16.4" x2="16.4" y2="47.6"/>
            </g>
          </svg>
        </div>

        <div class="salesskip-hero-content">
          <h1 class="salesskip-hero-title">
            Reset<br/>Password 🔐
          </h1>
          <p class="salesskip-hero-desc">
            Forgot your password? No problem. Enter your username or email address and we'll help you securely verify your identity.
          </p>
        </div>

        <div class="salesskip-hero-footer">
          © 2026 ${BRAND_NAME}. All rights reserved.
        </div>
      `;
      cardContainer.insertBefore(heroPanel, cardContainer.firstChild);
    }

    const form = stage.querySelector('#form-reset-password-username') || stage.querySelector('form');
    if (form && !document.getElementById('reset-step1-header')) {
      const rightHeader = document.createElement('div');
      rightHeader.id = 'reset-step1-header';
      rightHeader.innerHTML = `
        <div class="salesskip-right-brand">${BRAND_NAME}</div>
        <div class="salesskip-welcome-wrap">
          <h2 class="salesskip-welcome-title">Forgot Password?</h2>
          <p class="salesskip-welcome-sub">
            Enter your account username below to receive a secure identity verification link.
          </p>
        </div>
      `;
      form.parentNode.insertBefore(rightHeader, form);
    }

    const resetBtn = stage.querySelector('#reset-button');
    if (resetBtn) {
      for (let i = 0; i < resetBtn.childNodes.length; i++) {
        if (resetBtn.childNodes[i].nodeType === Node.TEXT_NODE) {
          resetBtn.childNodes[i].nodeValue = 'Send Reset Link';
          break;
        }
      }
    }

    const cancelBtn = stage.querySelector('#cancel-button');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = '/';
      });
    }
  }

  // -------------------------------------------------------------------------
  // 3. ENHANCE FORGOT PASSWORD PAGE (Step 2: Enter New Password)
  // -------------------------------------------------------------------------
  function enhanceResetPasswordStep2() {
    const stage = document.getElementById('reset-password-step2-stage');
    if (!stage) return;

    const cardContainer = stage.querySelector('.mx-auto.w-full') || stage.querySelector('.mx-auto');
    if (!cardContainer) return;

    if (!document.getElementById('reset-step2-hero-panel')) {
      const heroPanel = document.createElement('div');
      heroPanel.id = 'reset-step2-hero-panel';
      heroPanel.className = 'salesskip-hero-panel reset-hero';
      heroPanel.innerHTML = `
        <div class="salesskip-star-icon">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#ffffff" stroke-width="7" stroke-linecap="round">
              <line x1="32" y1="10" x2="32" y2="54"/>
              <line x1="10" y1="32" x2="54" y2="32"/>
              <line x1="16.4" y1="16.4" x2="47.6" y2="47.6"/>
              <line x1="47.6" y1="16.4" x2="16.4" y2="47.6"/>
            </g>
          </svg>
        </div>

        <div class="salesskip-hero-content">
          <h1 class="salesskip-hero-title">
            Set New<br/>Password 🔑
          </h1>
          <p class="salesskip-hero-desc">
            Choose a strong, unique password for your ${BRAND_NAME} account to keep your services secure.
          </p>
        </div>

        <div class="salesskip-hero-footer">
          © 2026 ${BRAND_NAME}. All rights reserved.
        </div>
      `;
      cardContainer.insertBefore(heroPanel, cardContainer.firstChild);
    }

    const form = stage.querySelector('#form-reset-password') || stage.querySelector('form');
    if (form && !document.getElementById('reset-step2-header')) {
      const rightHeader = document.createElement('div');
      rightHeader.id = 'reset-step2-header';
      rightHeader.innerHTML = `
        <div class="salesskip-right-brand">${BRAND_NAME}</div>
        <div class="salesskip-welcome-wrap">
          <h2 class="salesskip-welcome-title">Set New Password</h2>
          <p class="salesskip-welcome-sub">
            Please enter and confirm your new password below.
          </p>
        </div>
      `;
      form.parentNode.insertBefore(rightHeader, form);
    }

    const resetBtn = stage.querySelector('#reset-button');
    if (resetBtn) {
      for (let i = 0; i < resetBtn.childNodes.length; i++) {
        if (resetBtn.childNodes[i].nodeType === Node.TEXT_NODE) {
          resetBtn.childNodes[i].nodeValue = 'Update Password';
          break;
        }
      }
    }

    const cancelBtn = stage.querySelector('#cancel-button');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = '/';
      });
    }
  }

  // -------------------------------------------------------------------------
  // -------------------------------------------------------------------------
  // DOM TEXT REWRITER: "2FA Authenticator App" & "Passkeys"
  // -------------------------------------------------------------------------
  const UI_REPLACEMENTS = [
    [/\bTime-based One-Time Password\b/gi, '2FA Authenticator App'],
    [/\bOne-Time Passwords\b/g, '2FA Authenticator Apps'],
    [/\bone-time passwords\b/g, '2FA authenticator apps'],
    [/\bOne-Time Password\b/g, '2FA Authenticator App'],
    [/\bone-time password\b/g, '2FA authenticator app'],
    [/\bWebAuthn Credentials\b/g, 'Passkeys'],
    [/\bwebauthn credentials\b/g, 'passkeys'],
    [/\bWebAuthn Credential\b/g, 'Passkey'],
    [/\bwebauthn credential\b/g, 'passkey'],
    [/\bSecurity Key - WebAuthn\b/gi, 'Passkeys'],
    [/\bSecurity Key\b/g, 'Passkey'],
    [/\bsecurity key\b/g, 'passkey'],
    [/\bWebAuthn\b/g, 'Passkeys'],
    [/\bwebauthn\b/g, 'passkeys'],
  ];

  function rewriteUIStrings(root = document.body) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'NOSCRIPT')) {
        continue;
      }
      let text = node.nodeValue;
      if (!text || !text.trim()) continue;

      let changed = false;
      for (const [pattern, replacement] of UI_REPLACEMENTS) {
        if (pattern.test(text)) {
          text = text.replace(pattern, replacement);
          changed = true;
        }
      }
      if (changed) {
        node.nodeValue = text;
      }
    }

    const elements = root.querySelectorAll ? root.querySelectorAll('[aria-label], [title], [placeholder]') : [];
    elements.forEach((el) => {
      for (const attr of ['aria-label', 'title', 'placeholder']) {
        const val = el.getAttribute(attr);
        if (val) {
          let newVal = val;
          for (const [pattern, replacement] of UI_REPLACEMENTS) {
            if (pattern.test(newVal)) {
              newVal = newVal.replace(pattern, replacement);
            }
          }
          if (newVal !== val) {
            el.setAttribute(attr, newVal);
          }
        }
      }
    });
  }

  // 4. ENHANCE SETTINGS PAGE (/settings)
  // -------------------------------------------------------------------------
  let whoamiRequest = null;

  function loadWhoami() {
    if (!whoamiRequest) {
      whoamiRequest = fetch('/api/whoami', {
        credentials: 'same-origin',
        headers: { Accept: 'application/json' }
      }).then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).catch((err) => {
        whoamiRequest = null;
        throw err;
      });
    }
    return whoamiRequest;
  }

  function humanTimestamp(value) {
    if (value === null || value === undefined || value === '') return '—';
    let date;
    if (typeof value === 'number' || /^\d+(\.\d+)?$/.test(String(value))) {
      let n = Number(value);
      if (n > 1e12) n = n / 1000;
      date = new Date(n * 1000);
    } else {
      date = new Date(String(value).replace(' ', 'T'));
    }
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleString(undefined, {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  function identityCardHtml(data) {
    const sso = data.sso || {};
    const lldap = data.lldap || {};
    const profile = lldap.profile || {};
    const groups = (Array.isArray(lldap.groups) && lldap.groups.length) ? lldap.groups : (sso.remote_groups || []);
    const gw = data.gateway || {};
    const session = gw.session || {};
    const offboarding = gw.offboarding || {};

    const user = sso.remote_user || 'user';
    const name = profile.display_name || sso.remote_name || user;
    const email = profile.email || sso.remote_email || '—';
    const isAdmin = groups.some((g) => String(g).toLowerCase() === 'admins');
    const role = (data && data.badge && data.badge.role) || profile.role || (isAdmin ? 'Administrator' : 'Team Member');
    const authMode = sso.ssl_client_verify === 'SUCCESS' ? 'Client Certificate (mTLS)' : 'Authelia SSO + 2FA';
    const accountState = (offboarding.state || 'active').replace(/^./, (c) => c.toUpperCase());
    const memberSince = humanTimestamp(profile.creation_date);
    const lastTs = session.last_seen || session.last_active;
    const lastActive = lastTs ? humanTimestamp(lastTs) : '—';
    const workspace = session.ip ? 'Online · ' + session.ip : 'Standby';

    const shownGroups = groups.slice(0, 8);
    const groupChips = shownGroups.map((g) =>
      `<span class="sec-id-group">${escapeHtml(g)}</span>`
    ).join('') + (groups.length > shownGroups.length
      ? `<span class="sec-id-group sec-id-group-more">+${groups.length - shownGroups.length} more</span>`
      : '');

    const stat = (label, value) => `
      <div class="sec-id-stat">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>`;

    return `
      <div class="sec-id-head">
        <img class="sec-id-avatar" src="/whoami/avatar" alt="${escapeHtml(name)} avatar" loading="lazy" onerror="this.style.display='none'">
        <div class="sec-id-intro">
          <h3 class="sec-id-name">${escapeHtml(name)}</h3>
          <p class="sec-id-sub"><strong>@${escapeHtml(user)}</strong> · ${escapeHtml(role)}<br>${escapeHtml(email)}</p>
          <div class="sec-id-groups">${groupChips || '<span class="sec-id-group sec-id-group-more">Standard User</span>'}</div>
        </div>
        <a class="sec-id-open" href="/whoami" target="_blank" rel="noopener noreferrer" title="Open the full WhoAmI profile">WhoAmI ↗</a>
      </div>
      <div class="sec-id-grid">
        ${stat('Access Role', role)}
        ${stat('Authentication', authMode)}
        ${stat('Account Standing', accountState)}
        ${stat('Cloud Workspace', workspace)}
        ${stat('Member Since', memberSince)}
        ${stat('Last Workspace Activity', lastActive)}
      </div>
      <div class="sec-id-foot">
        <span>Read-only summary from the firm directory, Authelia and gateway.</span>
        <a href="/whoami">Open WhoAmI →</a>
      </div>`;
  }

  function injectIdentityCard() {
    if (!document.getElementById('change-password-button')) return;
    if (document.getElementById('sec-identity-card')) return;

    const changeBtn = document.getElementById('change-password-button');
    const securityCard = changeBtn.closest('[data-slot="card"]') ||
      changeBtn.closest('div[class*="rounded"]') ||
      changeBtn.parentElement;
    if (!securityCard || !securityCard.parentElement) return;

    const card = document.createElement('section');
    card.id = 'sec-identity-card';
    card.className = 'sec-identity-card';
    card.setAttribute('aria-label', 'Identity overview');
    card.innerHTML = `
      <div class="sec-id-head">
        <div class="sec-id-avatar sec-id-avatar-loading"></div>
        <div class="sec-id-intro">
          <h3 class="sec-id-name">Loading identity…</h3>
          <p class="sec-id-sub">Fetching your directory and session details.</p>
        </div>
      </div>`;
    securityCard.parentElement.insertBefore(card, securityCard);

    loadWhoami().then((data) => {
      const live = document.getElementById('sec-identity-card');
      if (live) live.innerHTML = identityCardHtml(data);
      const sso = (data && data.sso) || {};
      const prof = (data && data.lldap && data.lldap.profile) || {};
      const resolvedName = prof.display_name || sso.remote_name || sso.remote_user || '';
      const resolvedEmail = prof.email || sso.remote_email || '';
      const nameEl = document.getElementById('sec-field-name-val');
      if (nameEl && resolvedName && (nameEl.textContent.trim() === '—' || !nameEl.textContent.trim())) {
        nameEl.textContent = resolvedName;
      }
      const emailEl = document.getElementById('sec-field-email-val');
      if (emailEl && resolvedEmail && (emailEl.textContent.trim() === '—' || !emailEl.textContent.trim())) {
        emailEl.textContent = resolvedEmail;
      }
    }).catch(() => {
      const live = document.getElementById('sec-identity-card');
      if (!live) return;
      live.innerHTML = `
        <div class="sec-id-head">
          <div class="sec-id-avatar sec-id-avatar-loading">!</div>
          <div class="sec-id-intro">
            <h3 class="sec-id-name">Identity details unavailable</h3>
            <p class="sec-id-sub">The directory summary could not be loaded right now.</p>
          </div>
          <a class="sec-id-open" href="/whoami">Open WhoAmI ↗</a>
        </div>`;
    });
  }

  // 4b. ACTIVE SESSIONS CARD (/settings/two-factor-authentication & /settings/security)
  function sessDeviceIcon(type) {
    if (type === 'mobile') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>';
    }
    if (type === 'tablet') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect><line x1="12" x2="12.01" y1="18" y2="18"></line></svg>';
    }
    if (type === 'cli') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line></svg>';
    }
    if (type === 'desktop') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>';
    }
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';
  }

  function sessRelTime(ts) {
    if (!ts) return '—';
    const diff = Math.max(0, Math.floor(Date.now() / 1000 - Number(ts)));
    if (diff < 45) return 'Just now';
    if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    return Math.floor(diff / 86400) + 'd ago';
  }

  function sessTtlLabel(sec) {
    if (!sec || sec <= 0) return '—';
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (d > 0) return 'in ' + d + 'd' + (h ? ' ' + h + 'h' : '');
    if (h > 0) return 'in ' + h + 'h' + (m ? ' ' + m + 'm' : '');
    return 'in ' + Math.max(1, m) + 'm';
  }

  let __sessPendingRevoke = null;
  let __sessPendingOthers = false;
  let __sessBanner = null;
  let __sessData = null;
  let __sessLoading = false;

  function renderSessionsCardInner(card) {
    const I_PIN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';
    const I_GLOBE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';
    const I_CLK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>';
    const I_CAL = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>';
    const I_EXP = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path></svg>';
    const I_APP = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>';
    const I_REF = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>';

    const list = (__sessData && __sessData.sessions) || [];
    const othersCount = list.filter((s) => !s.is_current).length;

    const othersBtn = othersCount > 0 ? (
      __sessPendingOthers
        ? '<button type="button" class="sess-btn sess-btn-confirm" data-act="confirm-others">Confirm sign out (' + othersCount + ')</button><button type="button" class="sess-btn" data-act="cancel-others">Cancel</button>'
        : '<button type="button" class="sess-btn sess-btn-danger" data-act="ask-others">Sign out others (' + othersCount + ')</button>'
    ) : '';

    const bannerHtml = __sessBanner
      ? '<div class="sess-banner ' + (__sessBanner.ok ? 'sess-banner-ok' : 'sess-banner-err') + '">' + escapeHtml(__sessBanner.msg) + '</div>'
      : '';

    let bodyHtml = '';
    if (__sessLoading && !__sessData) {
      bodyHtml = '<div class="sess-empty">Loading active sessions…</div>';
    } else if (!list.length) {
      bodyHtml = '<div class="sess-empty">No active sessions recorded yet. Refresh after signing in.</div>';
    } else {
      bodyHtml = list.map((s) => {
        const iconCls = s.is_current ? 'sess-icon sess-icon-current' : ('sess-icon sess-icon-' + escapeHtml(s.device_type || 'unknown'));
        const ccHtml = s.country_code ? '<span class="sess-cc">' + escapeHtml(s.country_code) + '</span>' : '';
        const ispTitle = s.isp ? ' title="' + escapeHtml(s.isp) + '"' : '';
        const revBtn = s.is_current ? '' : (
          __sessPendingRevoke === s.id
            ? '<div class="sess-actions"><button type="button" class="sess-btn sess-btn-confirm" data-act="confirm-rev" data-id="' + escapeHtml(s.id) + '">Confirm</button><button type="button" class="sess-btn" data-act="cancel-rev">Cancel</button></div>'
            : '<button type="button" class="sess-btn sess-btn-danger" data-act="ask-rev" data-id="' + escapeHtml(s.id) + '">Revoke</button>'
        );
        return (
          '<div class="sess-item ' + (s.is_current ? 'sess-item-current' : '') + '">' +
            '<div class="' + iconCls + '" title="' + escapeHtml(s.device_type || 'device') + '">' + sessDeviceIcon(s.device_type) + '</div>' +
            '<div class="sess-body">' +
              '<div class="sess-top">' +
                '<div class="sess-device-line">' +
                  '<span class="sess-device-name">' + escapeHtml(s.device_label || 'Unknown Device') + '</span>' +
                  (s.is_current ? '<span class="sess-pill sess-pill-current">● This device</span>' : '') +
                  '<span class="sess-pill">' + escapeHtml(s.device_type || 'unknown') + '</span>' +
                '</div>' +
                revBtn +
              '</div>' +
              '<div class="sess-meta">' +
                '<div class="sess-meta-row" title="' + escapeHtml(s.location || '') + '">' + I_PIN + '<span>' + escapeHtml(s.location || 'Unknown location') + '</span>' + ccHtml + '</div>' +
                '<div class="sess-meta-row"' + ispTitle + '>' + I_GLOBE + '<span class="sess-ip">' + escapeHtml(s.ip || 'Unknown') + '</span></div>' +
                '<div class="sess-meta-row" title="Last active: ' + escapeHtml(humanTimestamp(s.last_seen_at)) + '">' + I_CLK + '<span>Active ' + escapeHtml(sessRelTime(s.last_seen_at)) + ' · ' + escapeHtml(humanTimestamp(s.last_seen_at)) + '</span></div>' +
                '<div class="sess-meta-row" title="Signed in: ' + escapeHtml(humanTimestamp(s.created_at)) + '">' + I_CAL + '<span>Since ' + escapeHtml(humanTimestamp(s.created_at)) + '</span></div>' +
                '<div class="sess-meta-row">' + I_EXP + '<span>Expires ' + escapeHtml(sessTtlLabel(s.ttl_sec)) + '</span></div>' +
                '<div class="sess-meta-row" title="' + escapeHtml(s.user_agent || '') + '">' + I_APP + '<span>' + escapeHtml(s.last_host || 'auth.rohan.run.place') + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    card.innerHTML =
      '<div class="sess-head">' +
        '<div>' +
          '<div class="sess-title-row">' +
            '<h3 class="sess-title">Active Sessions</h3>' +
            '<span class="sess-count-pill">' + list.length + ' active</span>' +
          '</div>' +
          '<p class="sess-subtitle">Devices currently signed in to your Rohan Run Place account.</p>' +
        '</div>' +
        '<div class="sess-actions">' +
          '<button type="button" class="sess-btn" data-act="refresh"' + (__sessLoading ? ' disabled' : '') + '>' + I_REF + 'Refresh</button>' +
          othersBtn +
        '</div>' +
      '</div>' +
      bannerHtml +
      '<div class="sess-list">' + bodyHtml + '</div>' +
      '<div class="sess-foot">' +
        '<span>Locations are derived from IP address.</span>' +
        '<span>Revoking invalidates the session immediately across all apps.</span>' +
      '</div>';

    card.querySelectorAll('button[data-act]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.act;
        const id = btn.dataset.id || '';
        if (act === 'refresh') { __sessBanner = null; await fetchSessions(card); return; }
        if (act === 'ask-rev') { __sessPendingRevoke = id; __sessPendingOthers = false; renderSessionsCardInner(card); return; }
        if (act === 'cancel-rev') { __sessPendingRevoke = null; renderSessionsCardInner(card); return; }
        if (act === 'ask-others') { __sessPendingOthers = true; __sessPendingRevoke = null; renderSessionsCardInner(card); return; }
        if (act === 'cancel-others') { __sessPendingOthers = false; renderSessionsCardInner(card); return; }
        if (act === 'confirm-rev' && id) {
          btn.disabled = true;
          try {
            const res = await fetch('/portal/api/sessions/' + encodeURIComponent(id), { method: 'DELETE', credentials: 'same-origin' });
            const out = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(out.error || ('HTTP ' + res.status));
            __sessPendingRevoke = null;
            __sessBanner = { ok: true, msg: 'Session revoked immediately.' };
            if (out.revoked_current) { window.location.href = '/'; return; }
            await fetchSessions(card);
          } catch (e) {
            __sessBanner = { ok: false, msg: 'Could not revoke session: ' + e.message };
            renderSessionsCardInner(card);
          }
          return;
        }
        if (act === 'confirm-others') {
          btn.disabled = true;
          try {
            const res = await fetch('/portal/api/sessions/revoke-others', { method: 'POST', credentials: 'same-origin' });
            const out = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(out.error || ('HTTP ' + res.status));
            __sessPendingOthers = false;
            __sessBanner = { ok: true, msg: 'Signed out ' + (out.revoked_count || 0) + ' other session(s).' };
            await fetchSessions(card);
          } catch (e) {
            __sessBanner = { ok: false, msg: 'Could not revoke sessions: ' + e.message };
            renderSessionsCardInner(card);
          }
        }
      });
    });
  }

  async function fetchSessions(card) {
    __sessLoading = true;
    renderSessionsCardInner(card);
    try {
      const res = await fetch('/portal/api/sessions', { credentials: 'same-origin', headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      __sessData = await res.json();
    } catch (e) {
      __sessBanner = { ok: false, msg: 'Unable to load sessions: ' + e.message };
    } finally {
      __sessLoading = false;
      const live = document.getElementById('sec-sessions-card');
      if (live) renderSessionsCardInner(live);
    }
  }

  function injectSessionsCard() {
    const path = window.location.pathname || '';
    if (!path.startsWith('/settings/two-factor') && !path.startsWith('/settings/security')) {
      const old = document.getElementById('sec-sessions-card');
      if (old) old.remove();
      return;
    }
    if (document.getElementById('sec-sessions-card')) return;
    const idCard = document.getElementById('sec-identity-card');
    const secCard = (document.getElementById('change-password-button') || {}).closest && document.getElementById('change-password-button').closest('[data-slot="card"]');
    const main = document.querySelector('main') || document.querySelector('[role="main"]') || (idCard && idCard.parentElement) || document.body;
    const card = document.createElement('section');
    card.id = 'sec-sessions-card';
    card.className = 'sec-sessions-card';
    card.setAttribute('aria-label', 'Active sessions');
    if (secCard && secCard.parentElement) {
      secCard.parentElement.insertBefore(card, secCard.nextSibling);
    } else if (idCard && idCard.parentElement) {
      idCard.parentElement.appendChild(card);
    } else if (main) {
      main.appendChild(card);
    } else {
      return;
    }
    fetchSessions(card);
  }

  function enhanceSettingsPage() {
    function runSettingsEnhancements() {
      injectIdentityCard();
      injectSessionsCard();
      // 1. Top nav Back button
      const nav = document.querySelector('nav.fixed.top-0');
      if (nav && !document.getElementById('btn-settings-portal-back')) {
        const wrap = nav.querySelector('.flex.items-center') || nav;
        const backBtn = document.createElement('a');
        backBtn.id = 'btn-settings-portal-back';
        backBtn.className = 'btn-portal-back';
        backBtn.href = '/';
        backBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Back to Portal
        `;
        wrap.appendChild(backBtn);
      }

      // 2. Account Security & Password (/settings/security)
      const changeBtn = document.getElementById('change-password-button');
      if (changeBtn) {
        const cardContent = changeBtn.closest('.p-2.md\\:p-6') || changeBtn.closest('.p-2') || changeBtn.parentElement;
        if (cardContent) {
          if (!document.getElementById('sec-card-header')) {
            const header = document.createElement('div');
            header.id = 'sec-card-header';
            header.className = 'sec-card-header';
            header.innerHTML = `
              <div class="sec-card-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 12 11 14 15 10"></polyline>
                </svg>
                <span>Account Security</span>
              </div>
              <h3 class="sec-card-title">Identity & Password</h3>
              <p class="sec-card-subtitle">Manage your verified profile identity and central authentication password.</p>
            `;
            cardContent.insertBefore(header, cardContent.firstChild);
          }

          const rows = cardContent.querySelectorAll('div.border.rounded');
          rows.forEach((row) => {
            if (row.dataset.enhanced === 'true') return;
            const text = row.innerText || '';
            if (text.includes('Name:')) {
              const val = text.replace(/^.*?Name:\s*/is, '').trim();
              if (!val && !whoamiRequest) return;
              row.dataset.enhanced = 'true';
              row.className += ' sec-field-row';
              row.innerHTML = `
                <div class="sec-field-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>Full Name</span>
                </div>
                <div class="sec-field-val" id="sec-field-name-val">${escapeHtml(val) || '—'}</div>
              `;
              loadWhoami().then((d) => {
                const el = document.getElementById('sec-field-name-val');
                const v = (d && d.lldap && d.lldap.profile && d.lldap.profile.display_name) || (d && d.sso && d.sso.remote_name) || '';
                if (el && v && (el.textContent.trim() === '—' || !el.textContent.trim())) el.textContent = v;
              }).catch(() => {});
            } else if (text.includes('Email:')) {
              const val = text.replace(/^.*?Email:\s*/is, '').trim();
              if (!val && !whoamiRequest) return;
              row.dataset.enhanced = 'true';
              row.className += ' sec-field-row';
              row.innerHTML = `
                <div class="sec-field-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                  <span>Email Address</span>
                </div>
                <div class="sec-field-val" id="sec-field-email-val">${escapeHtml(val) || '—'}</div>
              `;
              loadWhoami().then((d) => {
                const el = document.getElementById('sec-field-email-val');
                const v = (d && d.lldap && d.lldap.profile && d.lldap.profile.email) || (d && d.sso && d.sso.remote_email) || '';
                if (el && v && (el.textContent.trim() === '—' || !el.textContent.trim())) el.textContent = v;
              }).catch(() => {});
            } else if (text.includes('Password:')) {
              row.dataset.enhanced = 'true';
              row.className += ' sec-field-row';
              row.innerHTML = `
                <div class="sec-field-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>Password</span>
                </div>
                <div class="sec-field-val sec-dots">••••••••</div>
              `;
            }
          });
        }
      }
    }

    if (document.title !== `Account & 2FA Settings — ${BRAND_NAME}`) {
      document.title = `Account & 2FA Settings — ${BRAND_NAME}`;
    }
    runSettingsEnhancements();
    rewriteUIStrings(document.body);

    // Authelia renders the settings view client-side and can remount it when
    // switching between 2FA tabs, so keep the identity summary in sync without
    // rewriting page strings on every mutation.
    if (!window.__settingsObserverInstalled) {
      window.__settingsObserverInstalled = true;
      const settingsObserver = new MutationObserver(() => {
        runSettingsEnhancements();
      });
      settingsObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  // -------------------------------------------------------------------------
  // 5. APPLICATION LAUNCHER (AUTHENTICATED)
  // -------------------------------------------------------------------------
  async function renderPortal(user) {
    if (window.location.pathname.startsWith('/settings')) {
      enhanceSettingsPage();
      return;
    }

    document.title = `${BRAND_NAME} Portal`;
    const [, whoamiData] = await Promise.all([
      loadDynamicApps(),
      loadWhoami().catch(() => null),
    ]);
    const badgeInfo = (whoamiData && whoamiData.badge) || {};
    const lldapProf = (whoamiData && whoamiData.lldap && whoamiData.lldap.profile) || {};
    const fullName =
      badgeInfo.full_name ||
      lldapProf.display_name ||
      [lldapProf.first_name, lldapProf.last_name].filter(Boolean).join(' ') ||
      user.name ||
      user.username;
    const dynamicRole =
      badgeInfo.role ||
      lldapProf.role ||
      (user.isAdmin ? 'Administrator' : 'Team Member');
    const avatarUrl = badgeInfo.avatar_url || '/whoami/avatar';
    const whoamiUrl = badgeInfo.whoami_url || '/whoami';
    const displayEmail = badgeInfo.email || lldapProf.email || user.email || '';
    user.name = fullName;
    user.role = dynamicRole;
    const root = document.getElementById('root');
    if (root) {
      root.style.display = 'none';
    }

    let existing = document.getElementById('rohan-homelab-portal');
    if (existing) {
      existing.remove();
    }

    const seenUrls = new Set();
    const seenNames = new Set();
    const allowedApps = APPS.filter((app) => {
      if (!app.isAllowed(user)) return false;
      const normUrl = normalizeUrl(app.url);
      const normName = (app.name || '').toLowerCase().trim();
      const canonicalHost = normUrl.replace(/^users\.rohan\.run\.place/, 'user.rohan.run.place')
                                   .replace(/^webmail\.rohan\.run\.place/, 'mail.rohan.run.place');
      if (seenUrls.has(canonicalHost) || seenNames.has(normName)) {
        return false;
      }
      seenUrls.add(canonicalHost);
      seenNames.add(normName);
      return true;
    });

    const portal = document.createElement('div');
    portal.id = 'rohan-homelab-portal';

    const roleBadgeClass = user.isAdmin ? 'role-admin' : 'role-user';
    const roleTitle = user.role || (user.isAdmin ? 'Administrator' : 'Team Member');

    portal.innerHTML = `
      <nav class="portal-navbar">
        <div class="portal-brand">
          <div class="portal-brand-logo" style="background:transparent!important;border:none!important;padding:0!important;box-shadow:none!important;width:36px;height:36px;">
            <img src="https://ui.rohan.run.place/brand/assets/auth/icon-128.png" width="36" height="36" alt="Portal" style="display:block;width:36px;height:36px;object-fit:contain;" />
          </div>
          <div class="portal-brand-text">
            <h1>${BRAND_NAME} Portal</h1>
            <p><span class="status-dot-pulse"></span> SSO Active</p>
          </div>
        </div>

        <div class="portal-user-section">
          <a class="user-badge-card" href="${escapeHtml(whoamiUrl)}" title="${escapeHtml(user.name)} — ${escapeHtml(roleTitle)} (${escapeHtml(displayEmail)})" aria-label="View your identity details in WhoAmI">
            <img class="user-avatar-bubble ${roleBadgeClass}" src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(user.name)}">
            <div class="user-info-text">
              <span class="user-display-name">${escapeHtml(user.name)}</span>
              <span class="user-role-label">${escapeHtml(roleTitle)}</span>
            </div>
            <svg class="user-badge-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
          <button type="button" class="btn-theme-toggle" id="portal-theme-btn" title="Toggle Dark / Light mode" aria-label="Toggle Dark / Light mode">
            <svg class="pt-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            <svg class="pt-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            <span class="pt-lbl">Dark</span>
          </button>
          <a class="btn-settings" href="/settings" title="2FA & Account Settings">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            2FA / Settings
          </a>
          <button class="btn-signout" id="portal-logout-btn" title="Sign out of SSO">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sign Out
          </button>
        </div>
      </nav>

      <main class="portal-content">
        <div class="portal-controls">
          <div class="portal-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" id="portal-search-input" class="portal-search-input" placeholder="Search applications..." autocomplete="off" />
          </div>
          <div class="category-filter-group" id="portal-category-filters">
            <button class="category-filter-btn active" data-cat="all">All (${allowedApps.length})</button>
            <button class="category-filter-btn" data-cat="Infrastructure">Infrastructure</button>
            <button class="category-filter-btn" data-cat="Development">Development</button>
            <button class="category-filter-btn" data-cat="AI Tools">AI Tools</button>
            <button class="category-filter-btn" data-cat="Mail">Mail</button>
            <button class="category-filter-btn" data-cat="Media">Media</button>
            <button class="category-filter-btn" data-cat="Identity">Identity</button>
          </div>
          <div class="portal-layout-switch" id="portal-layout-switch" role="group" aria-label="Card layout">
            <button type="button" class="portal-layout-btn" data-layout="grid" title="Grid cards" aria-label="Grid layout" aria-pressed="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </button>
            <button type="button" class="portal-layout-btn" data-layout="tiles" title="Icon launchpad" aria-label="Launchpad icon layout" aria-pressed="false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="4.5" height="4.5" rx="1"/><rect x="9.75" y="3" width="4.5" height="4.5" rx="1"/><rect x="16.5" y="3" width="4.5" height="4.5" rx="1"/><rect x="3" y="9.75" width="4.5" height="4.5" rx="1"/><rect x="9.75" y="9.75" width="4.5" height="4.5" rx="1"/><rect x="16.5" y="9.75" width="4.5" height="4.5" rx="1"/><rect x="3" y="16.5" width="4.5" height="4.5" rx="1"/><rect x="9.75" y="16.5" width="4.5" height="4.5" rx="1"/><rect x="16.5" y="16.5" width="4.5" height="4.5" rx="1"/></svg>
            </button>
            <button type="button" class="portal-layout-btn" data-layout="list" title="Compact list" aria-label="List layout" aria-pressed="false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>
            </button>
          </div>
        </div>

        <div class="portal-app-grid" id="portal-app-grid" data-layout="grid">
          ${allowedApps.map((app) => renderCardHtml(app)).join('')}
        </div>
      </main>
    `;

    document.body.appendChild(portal);
    applyPortalTheme(getPreferredPortalTheme());
    const ptBtn = document.getElementById('portal-theme-btn');
    if (ptBtn) {
      ptBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyPortalTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }
    wireWorkspaceCard();
    if (!document.getElementById('firm-copilot-widget-script')) {
      const ws = document.createElement('script');
      ws.id = 'firm-copilot-widget-script';
      ws.src = '/myai-embed/widget.js';
      ws.defer = true;
      document.body.appendChild(ws);
    }

    // Logout action
    document.getElementById('portal-logout-btn').addEventListener('click', async () => {
      try {
        await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
      } catch (e) {}
      window.location.reload();
    });

    // Search and filter handling
    const searchInput = document.getElementById('portal-search-input');
    const filterButtons = document.querySelectorAll('.category-filter-btn');
    let activeCategory = 'all';

    function applyFilters() {
      const query = (searchInput.value || '').toLowerCase().trim();
      const cards = document.querySelectorAll('.app-card');
      let visibleCount = 0;

      cards.forEach((card) => {
        const text = (card.dataset.searchText || '').toLowerCase();
        const category = card.dataset.category;
        const matchesQuery = !query || text.includes(query);
        const matchesCategory = activeCategory === 'all' || category === activeCategory;

        if (matchesQuery && matchesCategory) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      let emptyEl = document.getElementById('portal-empty-message');
      if (visibleCount === 0) {
        if (!emptyEl) {
          emptyEl = document.createElement('div');
          emptyEl.id = 'portal-empty-message';
          emptyEl.className = 'portal-empty-search';
          emptyEl.innerHTML = `<h3>No applications found</h3><p>Try searching for a different keyword or select "All".</p>`;
          document.getElementById('portal-app-grid').appendChild(emptyEl);
        }
      } else if (emptyEl) {
        emptyEl.remove();
      }
    }

    searchInput.addEventListener('input', applyFilters);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.cat;
        applyFilters();
      });
    });

    // Card layout switcher (grid / tiles / list), persisted in localStorage
    const LAYOUT_KEY = 'portal_card_layout';
    const gridEl = document.getElementById('portal-app-grid');
    const layoutBtns = document.querySelectorAll('.portal-layout-btn');
    function applyLayout(mode) {
      const m = (mode === 'tiles' || mode === 'list') ? mode : 'grid';
      if (gridEl) gridEl.setAttribute('data-layout', m);
      layoutBtns.forEach((b) => {
        const on = b.dataset.layout === m;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      try { localStorage.setItem(LAYOUT_KEY, m); } catch (_) {}
    }
    let savedLayout = 'grid';
    try { savedLayout = localStorage.getItem(LAYOUT_KEY) || 'grid'; } catch (_) {}
    applyLayout(savedLayout);
    layoutBtns.forEach((b) => {
      b.addEventListener('click', () => applyLayout(b.dataset.layout));
    });

    // OpenCode card: for admins (or opencode-host members), show Host vs Workspace picker
    const canUseOpenCodeHost = !!(user.isAdmin || (Array.isArray(user.groups) && (user.groups.includes('admins') || user.groups.includes('opencode-host') || user.groups.includes('app-opencode-host'))));
    function openOpenCodePicker() {
      const prev = document.getElementById('oc-picker-modal');
      if (prev) prev.remove();
      const wrap = document.createElement('div');
      wrap.id = 'oc-picker-modal';
      wrap.className = 'oc-picker-modal';
      wrap.innerHTML = `
        <div class="oc-picker-backdrop" data-oc-close></div>
        <div class="oc-picker-panel" role="dialog" aria-modal="true" aria-labelledby="oc-picker-title">
          <div class="oc-picker-head">
            <div class="oc-picker-brand">
              <img src="https://ui.rohan.run.place/brand/assets/opencode/icon-128.png" width="32" height="32" alt="OpenCode" />
              <div>
                <h2 id="oc-picker-title">Open OpenCode</h2>
                <p>Choose which OpenCode environment to launch</p>
              </div>
            </div>
            <button type="button" class="oc-picker-close" data-oc-close aria-label="Close">&times;</button>
          </div>
          <div class="oc-picker-grid">
            <a class="oc-picker-opt" href="https://opencode.rohan.run.place/">
              <img src="https://ui.rohan.run.place/brand/assets/opencode/icon-128.png" width="40" height="40" alt="" />
              <div class="oc-picker-opt-body">
                <div class="oc-picker-opt-title">Workspace IDE <span class="oc-pill oc-pill-ws">Sandbox</span></div>
                <div class="oc-picker-opt-desc">Isolated container workspace at opencode.rohan.run.place</div>
              </div>
              <span class="oc-picker-arrow">→</span>
            </a>
            <a class="oc-picker-opt" href="https://opencode-host.rohan.run.place/">
              <img src="https://ui.rohan.run.place/brand/assets/opencode-host/icon-128.png" width="40" height="40" alt="" />
              <div class="oc-picker-opt-body">
                <div class="oc-picker-opt-title">A1 Host <span class="oc-pill oc-pill-host">Admin</span></div>
                <div class="oc-picker-opt-desc">Direct A1 host runner at opencode-host.rohan.run.place</div>
              </div>
              <span class="oc-picker-arrow">→</span>
            </a>
          </div>
        </div>`;
      const close = () => {
        wrap.remove();
        document.removeEventListener('keydown', onKey);
      };
      const onKey = (e) => { if (e.key === 'Escape') close(); };
      wrap.addEventListener('click', (e) => {
        if (e.target.closest('[data-oc-close]')) close();
      });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(wrap);
    }
    if (canUseOpenCodeHost) {
      const ocCard = document.querySelector('.app-card[href*="opencode.rohan.run.place"]');
      if (ocCard) {
        ocCard.addEventListener('click', (ev) => {
          if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
          ev.preventDefault();
          ev.stopPropagation();
          openOpenCodePicker();
        });
      }
    }

    // MyApps three-dot dropdown menu toggle
    const kebabBtn = document.getElementById('ws-kebab-btn');
    const wsMenu = document.getElementById('ws-dropdown-menu');
    function closeWsMenu() {
      if (wsMenu) wsMenu.classList.remove('open');
      if (kebabBtn) kebabBtn.setAttribute('aria-expanded', 'false');
      const card = document.querySelector('.app-card-workspace');
      if (card) card.classList.remove('menu-open');
    }
    if (kebabBtn && wsMenu) {
      kebabBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const willOpen = !wsMenu.classList.contains('open');
        if (willOpen) {
          const r = kebabBtn.getBoundingClientRect();
          const menuW = 192;
          if (r.right - menuW < 12) {
            wsMenu.style.left = '0';
            wsMenu.style.right = 'auto';
          } else {
            wsMenu.style.left = 'auto';
            wsMenu.style.right = '0';
          }
          wsMenu.classList.add('open');
          kebabBtn.setAttribute('aria-expanded', 'true');
          const card = document.querySelector('.app-card-workspace');
          if (card) card.classList.add('menu-open');
        } else {
          closeWsMenu();
        }
      });
      wsMenu.addEventListener('click', (ev) => {
        if (ev.target.closest('.ws-menu-item')) {
          setTimeout(closeWsMenu, 40);
        }
      });
      document.addEventListener('click', (ev) => {
        if (!ev.target.closest('.ws-menu-wrap')) closeWsMenu();
      });
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') closeWsMenu();
      });
    }
  }

  function renderCardHtml(app) {
    const searchText = `${app.name} ${app.keywords || ''} ${app.badge || ''} ${app.category} ${app.subdomain}`;
    const icon = `
        <div class="app-icon-wrapper">
          <img class="app-real-logo" src="${escapeHtml(app.logo)}" alt="${escapeHtml(app.name)} logo" loading="lazy" onerror="this.onerror=null;this.src='/portal/icons/lldap.svg';" />
        </div>`;

    if (app.id !== 'myapps') {
      return `
      <a class="app-card" href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" data-category="${escapeHtml(app.category)}" data-search-text="${escapeHtml(searchText)}" title="Open ${escapeHtml(app.name)}">
        ${icon}
        <div class="app-meta app-meta-stack">
          <div class="app-name-row">
            <h2 class="app-name">${escapeHtml(app.name)}</h2>
            ${app.badge ? `<span class="app-card-label app-card-label-${escapeHtml(app.badgeClass || 'warn')}">${escapeHtml(app.badge)}</span>` : ''}
          </div>
          <span class="app-list-sub">${escapeHtml(app.subdomain || '')}</span>
        </div>
        <span class="app-list-cat">${escapeHtml(app.category || '')}</span>
        <svg class="app-list-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
      </a>
    `;
    }

    return `
      <div class="app-card app-card-workspace" data-category="${escapeHtml(app.category)}" data-search-text="${escapeHtml(searchText)}">
        <a class="app-card-main" href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" title="Open ${escapeHtml(app.name)}">
          ${icon}
          <div class="app-meta app-meta-workspace">
            <h2 class="app-name">${escapeHtml(app.name)}</h2>
            <span class="ws-state" data-ws-state="unknown" title="Workspace status"><span class="ws-state-text">checking&hellip;</span></span>
            <span class="app-list-sub">${escapeHtml(app.subdomain || '')}</span>
          </div>
        </a>
        <div class="ws-menu-wrap">
          <button type="button" class="ws-kebab-btn" id="ws-kebab-btn" aria-haspopup="menu" aria-expanded="false" title="More workspace options" aria-label="More workspace options">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/>
            </svg>
          </button>
          <div class="ws-dropdown-menu" id="ws-dropdown-menu" role="menu" aria-label="MyApps workspace actions">
            <button type="button" class="ws-btn ws-menu-item ws-icon-share" role="menuitem" data-ws-action="share" title="Share this workspace">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
              <span class="ws-item-label">Share workspace</span>
            </button>
            <button type="button" class="ws-btn ws-menu-item ws-icon-pause" role="menuitem" data-ws-action="pause" title="Pause the workspace">
              <svg class="ws-ico ws-ico-pause" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="10" y1="4" x2="10" y2="20"/><line x1="14" y1="4" x2="14" y2="20"/>
              </svg>
              <svg class="ws-ico ws-ico-resume" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="6 3 20 12 6 21 6 3"/>
              </svg>
              <span class="ws-item-label">Pause</span>
            </button>
            <button type="button" class="ws-btn ws-menu-item ws-icon-stop" role="menuitem" data-ws-action="stop" title="Stop the workspace">
              <svg class="ws-ico ws-ico-stop" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="5" y="5" width="14" height="14" rx="2"/>
              </svg>
              <svg class="ws-ico ws-ico-start" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="6 3 20 12 6 21 6 3"/>
              </svg>
              <span class="ws-item-label">Stop</span>
            </button>
            <div class="ws-menu-sep" role="separator"></div>
            <button type="button" class="ws-btn ws-menu-item ws-icon-restart" role="menuitem" data-ws-action="restart" title="Restart the workspace">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>
              </svg>
              <span class="ws-item-label">Restart</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // MyApps workspace controls (pause / stop / restart)
  // -------------------------------------------------------------------------
  let wsState = 'unknown';
  let wsBusy = false;

  function wsApi(path, method, body) {
    const opts = {
      method: method || 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' }
    };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    return fetch('/portal/api/workspace' + path, opts).then(async (res) => {
      let data = null;
      try { data = await res.json(); } catch (e) {}
      if (!res.ok) {
        throw new Error((data && (data.detail || data.error)) || ('HTTP ' + res.status));
      }
      return data || {};
    });
  }

  function applyWorkspaceState(state) {
    wsState = state || 'unknown';
    const label = document.querySelector('[data-ws-state]');
    const pause = document.querySelector('.ws-btn[data-ws-action="pause"], .ws-btn[data-ws-action="resume"]');
    const stop = document.querySelector('.ws-btn[data-ws-action="stop"], .ws-btn[data-ws-action="start"]');
    const restart = document.querySelector('.ws-btn[data-ws-action="restart"]');
    const names = {
      running: ['Running', 'ok'],
      paused: ['Paused', 'warn'],
      exited: ['Stopped', 'off'],
      created: ['Stopped', 'off'],
      absent: ['Not provisioned', 'off'],
      dead: ['Error', 'bad'],
      unknown: ['Unavailable', 'off']
    };
    const info = names[wsState] || [wsState, 'off'];
    if (label) {
      const text = label.querySelector('.ws-state-text');
      if (text) {
        text.textContent = info[0];
      } else {
        label.textContent = info[0];
      }
      label.dataset.wsState = info[1];
      label.title = 'Workspace status: ' + info[0];
    }
    if (pause) {
      const paused = wsState === 'paused';
      const pauseTitle = paused ? 'Resume the workspace' : 'Pause the workspace (freezes it, keeps memory)';
      pause.dataset.wsAction = paused ? 'resume' : 'pause';
      pause.title = pauseTitle;
      pause.setAttribute('aria-label', pauseTitle);
      pause.disabled = wsBusy || !(wsState === 'running' || wsState === 'paused');
      const pl = pause.querySelector('.ws-item-label'); if (pl) pl.textContent = paused ? 'Resume' : 'Pause';
    }
    if (stop) {
      const stopped = wsState !== 'running' && wsState !== 'paused';
      const stopTitle = stopped ? 'Start the workspace' : 'Stop the workspace (frees memory, keeps your files)';
      stop.dataset.wsAction = stopped ? 'start' : 'stop';
      stop.title = stopTitle;
      stop.setAttribute('aria-label', stopTitle);
      stop.disabled = wsBusy;
      const sl = stop.querySelector('.ws-item-label'); if (sl) sl.textContent = stopped ? 'Start' : 'Stop';
    }
    if (restart) {
      restart.title = 'Restart the workspace (fresh desktop and Firefox)';
      restart.disabled = wsBusy;
    }
    const share = document.querySelector('.ws-btn[data-ws-action="share"]');
    if (share) {
      const canShare = wsState === 'running' || wsState === 'paused';
      share.disabled = wsBusy || !canShare;
      share.title = canShare
        ? 'Share this workspace'
        : 'Start the workspace before creating a share link';
    }
  }

  async function refreshWorkspaceState() {
    if (wsBusy) return;
    try {
      const data = await wsApi('');
      applyWorkspaceState(data.state);
    } catch (e) {
      applyWorkspaceState('unknown');
    }
  }

  async function runWorkspaceAction(action) {
    if (wsBusy) return;
    wsBusy = true;
    const label = document.querySelector('[data-ws-state]');
    if (label) { label.textContent = action + '\u2026'; label.dataset.wsState = 'busy'; }
    document.querySelectorAll('.ws-btn').forEach((b) => { b.disabled = true; });
    try {
      const data = await wsApi('/' + action, 'POST');
      wsState = data.state || 'running';
    } catch (e) {
      wsState = 'unknown';
      if (label) { label.textContent = 'Failed'; label.dataset.wsState = 'bad'; }
    } finally {
      wsBusy = false;
      applyWorkspaceState(wsState);
      if (wsState === 'unknown') setTimeout(refreshWorkspaceState, 3000);
    }
  }

  // -------------------------------------------------------------------------
  // MyApps public share links
  // -------------------------------------------------------------------------
  let shareDialog = null;
  let currentShare = null;

  function shareModeOptions() {
    return [
      { id: 'viewer', label: 'View only', desc: 'They watch the screen. No keyboard or mouse.' },
      { id: 'controller', label: 'Collaborate', desc: 'They watch and can type or click alongside you.' },
      { id: 'take', label: 'Take control', desc: 'They control the keyboard and mouse; you watch until they leave or you revoke.' }
    ];
  }

  function shareModeById(id) {
    return shareModeOptions().find((m) => m.id === id) || shareModeOptions()[0];
  }

  function shareDialogKey(e) {
    if (e.key === 'Escape') closeShareDialog();
  }

  function closeShareDialog() {
    if (shareDialog) { shareDialog.remove(); shareDialog = null; }
    document.removeEventListener('keydown', shareDialogKey);
  }

  function openShareDialog() {
    if (shareDialog) return;
    shareDialog = document.createElement('div');
    shareDialog.className = 'share-modal';
    shareDialog.innerHTML = `
      <div class="share-backdrop" data-share-close></div>
      <div class="share-panel" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <div class="share-head">
          <div>
            <h2 id="share-title">Share this workspace</h2>
            <p>Create a public link to send over XMPP, email, or chat.</p>
          </div>
          <button type="button" class="share-close" data-share-close aria-label="Close">&times;</button>
        </div>
        <div class="share-body">
          <div class="share-modes">
            ${shareModeOptions().map((m, i) => `
              <label class="share-mode${i === 0 ? ' selected' : ''}">
                <input type="radio" name="share-mode" value="${m.id}" ${i === 0 ? 'checked' : ''}>
                <span class="share-mode-name">${escapeHtml(m.label)}</span>
                <span class="share-mode-desc">${escapeHtml(m.desc)}</span>
              </label>`).join('')}
          </div>
          <div class="share-row">
            <label class="share-field">
              <span>Expires after</span>
              <select id="share-ttl">
                <option value="900">15 minutes</option>
                <option value="3600" selected>1 hour</option>
                <option value="14400">4 hours</option>
                <option value="28800">8 hours</option>
                <option value="86400">24 hours</option>
              </select>
            </label>
            <label class="share-field">
              <span>Label <em>(optional)</em></span>
              <input id="share-label" type="text" maxlength="80" placeholder="e.g. Priya, support call">
            </label>
          </div>
          <div class="share-warning" id="share-warning"></div>
          <div class="share-actions">
            <button type="button" class="ws-btn ws-btn-primary" id="share-create">Create link</button>
            <button type="button" class="ws-btn" id="share-email-invite">Email</button>
            <span class="share-status" id="share-status"></span>
          </div>
          <div class="share-result" id="share-result" hidden></div>
          <div class="share-list-wrap">
            <h3>Active links</h3>
            <div id="share-list" class="share-list">Loading&hellip;</div>
          </div>
          <p class="share-email-note">A copy of every new link is emailed to your inbox.</p>
        </div>
      </div>
    `;
    document.body.appendChild(shareDialog);
    document.addEventListener('keydown', shareDialogKey);
    shareDialog.addEventListener('click', (e) => {
      if (e.target.closest('[data-share-close]')) closeShareDialog();
    });
    shareDialog.querySelectorAll('input[name="share-mode"]').forEach((input) => {
      input.addEventListener('change', updateShareWarning);
    });
    shareDialog.querySelector('#share-create').addEventListener('click', createShare);
    shareDialog.querySelector('#share-email-invite').addEventListener('click', async (e) => {
      const result = shareDialog.querySelector('#share-result');
      const input = result && result.querySelector('#share-link-value');
      const url = input && input.value;
      if (!url) {
        setShareStatus('Create the link first, then use the Email button to send it.', true);
        return;
      }
      const share = currentShare;
      const mailto = `mailto:?subject=${encodeURIComponent(`Join my MyApps workspace - ${share.mode_label}`)}&body=${encodeURIComponent(`Hi,\n\nJoin my workspace here:\n${url}\n\nThis link gives ${share.mode_label.toLowerCase()} access and expires ${new Date(share.expires_at * 1000).toLocaleString()}.`)}`;
      window.location.href = mailto;
    });
    shareDialog.querySelector('#share-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-share-revoke]');
      if (!btn) return;
      btn.disabled = true;
      try {
        await wsApi('/share/' + encodeURIComponent(btn.dataset.shareRevoke), 'DELETE');
        await loadShares();
      } catch (err) {
        setShareStatus(err.message, true);
        btn.disabled = false;
      }
    });
    updateShareWarning();
    loadShares();
  }

  function updateShareWarning() {
    const el = shareDialog && shareDialog.querySelector('#share-warning');
    const mode = shareDialog && shareDialog.querySelector('input[name="share-mode"]:checked');
    if (!el || !mode) return;
    const info = shareModeById(mode.value);
    el.textContent = info.id === 'viewer'
      ? 'The guest can see everything on this desktop but cannot type, click, or change settings.'
      : info.id === 'controller'
        ? 'The guest can type and click alongside you. Treat it like handing over your logged-in browser.'
        : 'The guest takes the keyboard and mouse. Your own input pauses while their tab is open, and returns when it closes.';
    el.dataset.kind = info.id;
    shareDialog.querySelectorAll('.share-mode').forEach((label) => {
      label.classList.toggle('selected', label.querySelector('input').checked);
    });
  }

  function setShareStatus(text, isError) {
    const el = shareDialog && shareDialog.querySelector('#share-status');
    if (!el) return;
    el.textContent = text || '';
    el.dataset.kind = isError ? 'error' : '';
  }

  async function createShare() {
    if (!shareDialog) return;
    const create = shareDialog.querySelector('#share-create');
    const mode = shareDialog.querySelector('input[name="share-mode"]:checked').value;
    const ttl = Number(shareDialog.querySelector('#share-ttl').value) || 3600;
    const label = shareDialog.querySelector('#share-label').value.trim();
    create.disabled = true;
    setShareStatus('Creating link\u2026');
    try {
      const data = await wsApi('/share', 'POST', { mode, ttl, label });
      currentShare = data.share;
      renderShareResult(data.share);
      await loadShares();
      setShareStatus('Link created. Use the Email button to send it, or copy the link.');
    } catch (err) {
      setShareStatus(err.message, true);
    } finally {
      create.disabled = false;
    }
  }

  function renderShareResult(share) {
    const box = shareDialog && shareDialog.querySelector('#share-result');
    if (!box || !share) return;
    box.hidden = false;
    box.innerHTML = `
      <div class="share-result-head">
        <strong>${escapeHtml(share.mode_label)} link</strong>
        <span>expires ${escapeHtml(new Date(share.expires_at * 1000).toLocaleString())}</span>
      </div>
      <div class="share-link-row">
        <input id="share-link-value" type="text" readonly value="${escapeHtml(share.url)}">
        <button type="button" class="ws-btn ws-btn-primary" id="share-copy">Copy</button>
        <a class="ws-btn" id="share-email-invite" href="mailto:?subject=${encodeURIComponent('Join my MyApps desktop')}&amp;body=${encodeURIComponent('Hi,\n\nJoin my desktop here:\n' + share.url + '\n\nThis link expires ' + new Date(share.expires_at * 1000).toLocaleString() + '.\n')}">Email</a>
      </div>
      <p class="share-result-hint">Send the whole link. The part after # is the key; without it the page cannot connect.</p>
    `;
    box.querySelector('#share-copy').addEventListener('click', async () => {
      const input = box.querySelector('#share-link-value');
      const button = box.querySelector('#share-copy');
      try {
        await navigator.clipboard.writeText(input.value);
      } catch (e) {
        input.select();
        try { document.execCommand('copy'); } catch (e2) {}
      }
      button.textContent = 'Copied';
      setTimeout(() => { if (button) button.textContent = 'Copy'; }, 1800);
    });
  }

  async function loadShares() {
    const list = shareDialog && shareDialog.querySelector('#share-list');
    if (!list) return;
    try {
      const data = await wsApi('/share');
      const shares = (data && data.shares) || [];
      if (!shares.length) {
        list.innerHTML = '<p class="share-empty">No active links.</p>';
        return;
      }
      list.innerHTML = shares.map((s) => `
        <div class="share-item">
          <div class="share-item-main">
            <strong>${escapeHtml(s.mode_label)}${s.label ? ' \u00b7 ' + escapeHtml(s.label) : ''}</strong>
            <span>expires ${escapeHtml(new Date(s.expires_at * 1000).toLocaleString())} \u00b7 used ${s.uses} time${s.uses === 1 ? '' : 's'}</span>
          </div>
          <button type="button" class="ws-btn ws-btn-danger" data-share-revoke="${escapeHtml(s.id)}">Revoke</button>
        </div>`).join('');
    } catch (err) {
      list.innerHTML = `<p class="share-empty">Could not load links: ${escapeHtml(err.message)}</p>`;
    }
  }

  function wireWorkspaceCard() {
    const card = document.querySelector('.app-card-workspace');
    if (!card) return;
    card.addEventListener('click', (e) => {
      const btn = e.target.closest('.ws-btn');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      if (btn.dataset.wsAction === 'share') {
        openShareDialog();
        return;
      }
      runWorkspaceAction(btn.dataset.wsAction);
    });
    refreshWorkspaceState();
    setInterval(() => {
      if (!document.hidden) refreshWorkspaceState();
    }, 15000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshWorkspaceState();
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // -------------------------------------------------------------------------
  // 6. LIFECYCLE & MUTATION OBSERVER
  // -------------------------------------------------------------------------
  function dispatchEnhancement() {
    rewriteUIStrings(document.body);
    if (document.getElementById('first-factor-stage')) {
      enhanceLoginPage();
    } else if (document.getElementById('second-factor-stage')) {
      if (document.title !== `Two-Factor Verification — ${BRAND_NAME}`) {
        document.title = `Two-Factor Verification — ${BRAND_NAME}`;
      }
    } else if (document.getElementById('reset-password-step1-stage')) {
      if (document.title !== `Reset Password — ${BRAND_NAME}`) {
        document.title = `Reset Password — ${BRAND_NAME}`;
      }
      enhanceResetPasswordStep1();
    } else if (document.getElementById('reset-password-step2-stage')) {
      if (document.title !== `Set New Password — ${BRAND_NAME}`) {
        document.title = `Set New Password — ${BRAND_NAME}`;
      }
      enhanceResetPasswordStep2();
    }
  }

  let isCheckingSession = false;
  let portalRendered = false;
  const origHistory = {
    pushState: history.pushState.bind(history),
    replaceState: history.replaceState.bind(history)
  };

  function isAutheliaTransientPath(pathname) {
    return pathname.startsWith('/2fa') || pathname === '/authenticated';
  }

  function restorePortalUrl() {
    if (isAutheliaTransientPath(window.location.pathname)) {
      origHistory.replaceState(null, '', '/' + (window.location.search || ''));
    }
  }

  async function syncPortalView() {
    if (portalRendered && !window.location.pathname.startsWith('/settings')) {
      restorePortalUrl();
      return;
    }

    const authStage = document.getElementById('authenticated-stage');
    if (authStage && !window.location.pathname.startsWith('/settings')) {
      if (!isCheckingSession && !portalRendered) {
        isCheckingSession = true;
        const u = await checkUserSession();
        isCheckingSession = false;
        if (u) {
          portalRendered = true;
          restorePortalUrl();
          await renderPortal(u);
          return;
        }
      }
      return;
    }

    const hasAuthForm = Boolean(
      document.getElementById('first-factor-stage') ||
      document.getElementById('second-factor-stage') ||
      document.getElementById('reset-password-step1-stage') ||
      document.getElementById('reset-password-step2-stage')
    );

    if (hasAuthForm) {
      const existingPortal = document.getElementById('rohan-homelab-portal');
      if (existingPortal) existingPortal.remove();
      const root = document.getElementById('root');
      if (root) root.style.display = '';
      portalRendered = false;
      dispatchEnhancement();
      return;
    }

    if (window.location.pathname.startsWith('/settings')) {
      const existingPortal = document.getElementById('rohan-homelab-portal');
      if (existingPortal) existingPortal.remove();
      const root = document.getElementById('root');
      if (root) root.style.display = '';
      portalRendered = false;
      enhanceSettingsPage();
      return;
    }
  }

  function installHistoryHooks() {
    if (window.__portalHistoryHooked) return;
    window.__portalHistoryHooked = true;
    for (const method of ['pushState', 'replaceState']) {
      const orig = origHistory[method];
      history[method] = function (state, unused, url) {
        if (portalRendered && typeof url === 'string') {
          try {
            const parsed = new URL(url, window.location.origin);
            if (isAutheliaTransientPath(parsed.pathname)) {
              return undefined;
            }
          } catch (e) {}
        }
        const res = orig.apply(history, arguments);
        setTimeout(() => { syncPortalView(); }, 0);
        return res;
      };
    }
    window.addEventListener('popstate', () => { syncPortalView(); });
  }

  async function start() {
    installHistoryHooks();

    if (!window.location.pathname.startsWith('/settings')) {
      const user = await checkUserSession();
      if (user) {
        portalRendered = true;
        restorePortalUrl();
        await renderPortal(user);
        return;
      }
    }

    await syncPortalView();

    const observer = new MutationObserver(() => {
      syncPortalView();
    });

    const root = document.getElementById('root') || document.body;
    if (root) {
      observer.observe(root, { childList: true, subtree: true });
    }

    const titleEl = document.querySelector('title');
    if (titleEl) {
      new MutationObserver(() => {
        if (document.getElementById('first-factor-stage')) {
          if (document.title !== `Sign In — ${BRAND_NAME}`) {
            document.title = `Sign In — ${BRAND_NAME}`;
          }
        } else if (document.getElementById('second-factor-stage')) {
          if (document.title !== `Two-Factor Verification — ${BRAND_NAME}`) {
            document.title = `Two-Factor Verification — ${BRAND_NAME}`;
          }
        } else if (portalRendered && document.title !== `${BRAND_NAME} Portal`) {
          document.title = `${BRAND_NAME} Portal`;
        }
      }).observe(titleEl, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
