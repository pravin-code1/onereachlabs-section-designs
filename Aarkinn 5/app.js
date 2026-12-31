/**
 * AARK INNOVATIONS & ONEREACH LABS — INTERACTIVE SERVICES CONTROLLER
 * Architecture: Vanilla Modular JS (matches OneReach Labs Live standard)
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initModeSwitcher();
  initServiceRowInteractions();
});

/* --------------------------------------------------------------------------
   1. THEME CONTROLLER (Dark / Light Theme Toggle)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const currentTheme = localStorage.getItem('onereach_theme') || 'light';
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('onereach_theme', nextTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  if (theme === 'dark') {
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    themeToggle.setAttribute('title', 'Switch to Light paper mode');
  } else {
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `;
    themeToggle.setAttribute('title', 'Switch to Dark navy mode');
  }
}

/* --------------------------------------------------------------------------
   2. DATASET DEFINITIONS (Endcap Studio vs. AARK Innovations Enterprise)
   -------------------------------------------------------------------------- */
const DATASETS = {
  endcap: {
    eyebrow: "WHAT WE DO",
    title: "SERVICES.",
    lead: "Websites and AI automation for businesses of every kind, with branding and marketing materials when you need them.",
    more: 'In real estate we design <a href="#brokerage-websites">brokerage websites</a>, <a href="#property-websites">property websites</a>, <a href="#shopping-center-websites">shopping center websites</a>, and <a href="#property-management-websites">property management websites</a>, and we published a review of the websites of <a href="#shopping-centers-review">298 Orange County shopping centers</a>.',
    items: [
      {
        index: "01",
        title: "Websites",
        desc: "Custom websites, designed and built for your business, with hosting and care after launch.",
        link: "#website-design",
        svgClass: "mo-icon mo-icon-1",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="6" y="6" width="148" height="98" rx="8" class="mo-i-frame"/>
            <path d="M6 26 H154" class="mo-i-line"/>
            <circle cx="18" cy="16" r="3" class="mo-i-dot"/>
            <circle cx="28" cy="16" r="3" class="mo-i-dot"/>
            <circle cx="38" cy="16" r="3" class="mo-i-dot"/>
            <rect x="58" y="12" width="84" height="8" rx="4" class="mo-i-line"/>
            <clipPath id="mo-clip-browser"><rect x="8" y="28" width="144" height="74" rx="6"/></clipPath>
            <g clip-path="url(#mo-clip-browser)">
              <g class="mo-i-scroll">
                <g><rect x="16" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="16" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M20 58 h22 M20 63 h14" class="mo-i-line"/></g>
                <g><rect x="61" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="61" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M65 58 h22 M65 63 h14" class="mo-i-line"/></g>
                <g><rect x="106" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="106" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M110 58 h22 M110 63 h14" class="mo-i-line"/></g>
                <g><rect x="16" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="16" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M20 96 h22 M20 101 h14" class="mo-i-line"/></g>
                <g><rect x="61" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="61" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M65 96 h22 M65 101 h14" class="mo-i-line"/></g>
                <g><rect x="106" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="106" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M110 96 h22 M110 101 h14" class="mo-i-line"/></g>
                <g><rect x="16" y="112" width="38" height="30" rx="2" class="mo-i-card"/><rect x="16" y="112" width="38" height="16" rx="2" class="mo-acc"/><path d="M20 134 h22 M20 139 h14" class="mo-i-line"/></g>
                <g><rect x="61" y="112" width="38" height="30" rx="2" class="mo-i-card"/><rect x="61" y="112" width="38" height="16" rx="2" class="mo-acc"/><path d="M65 134 h22 M65 139 h14" class="mo-i-line"/></g>
                <g><rect x="106" y="112" width="38" height="30" rx="2" class="mo-i-card"/><rect x="106" y="112" width="38" height="16" rx="2" class="mo-acc"/><path d="M110 134 h22 M110 139 h14" class="mo-i-line"/></g>
              </g>
            </g>
            <path class="mo-i-pointer" d="M0 0 L0 17 L5 12 L9 20 L12 18.5 L8 11 L14 11Z"/>
          </svg>
        `
      },
      {
        index: "02",
        title: "AI setup",
        desc: "AI set up in the email and software you already use, for the replies, requests and paperwork your team repeats, with training for your staff.",
        link: "#ai-setup",
        svgClass: "mo-icon mo-icon-5",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="10" y="14" width="66" height="84" rx="2" class="mo-i-card"/>
            <path d="M10 28 H76" class="mo-i-line"/>
            <path d="M18 40 h42 M18 50 h50 M18 60 h36 M18 70 h46 M18 80 h30" class="mo-i-line"/>
            <path d="M80 56 h8 M85 52 l4 4 l-4 4" class="mo-i-line"/>
            <rect x="92" y="14" width="60" height="84" class="mo-i-frame"/>
            <rect x="98" y="28" width="10" height="9" class="mo-i-win" style="--w:0.00s"/>
            <path d="M114 32.5 h30" class="mo-i-line"/>
            <rect x="98" y="44" width="10" height="9" class="mo-i-win" style="--w:0.35s"/>
            <path d="M114 48.5 h30" class="mo-i-line"/>
            <rect x="98" y="60" width="10" height="9" class="mo-i-win" style="--w:0.70s"/>
            <path d="M114 64.5 h30" class="mo-i-line"/>
            <rect x="98" y="76" width="48" height="12" class="mo-acc mo-i-stroke"/>
          </svg>
        `
      },
      {
        index: "03",
        title: "Real estate websites",
        desc: "Brokerage, property, shopping center, and property management websites, which are our specialty.",
        link: "#real-estate",
        svgClass: "mo-icon mo-icon-2",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <path d="M14 104 H146" class="mo-i-line"/>
            <circle cx="80" cy="30" r="30" class="mo-i-ring"/>
            <circle cx="80" cy="30" r="30" class="mo-i-ring mo-i-ring-b"/>
            <rect x="50" y="44" width="60" height="60" class="mo-i-frame"/>
            <rect x="59" y="52" width="10" height="9" class="mo-i-win" style="--w:0.00s"/>
            <rect x="75" y="52" width="10" height="9" class="mo-i-win" style="--w:0.23s"/>
            <rect x="91" y="52" width="10" height="9" class="mo-i-win" style="--w:0.46s"/>
            <rect x="59" y="66" width="10" height="9" class="mo-i-win" style="--w:0.69s"/>
            <rect x="75" y="66" width="10" height="9" class="mo-i-win" style="--w:0.92s"/>
            <rect x="91" y="66" width="10" height="9" class="mo-i-win" style="--w:1.15s"/>
            <rect x="59" y="80" width="10" height="9" class="mo-i-win" style="--w:1.38s"/>
            <rect x="75" y="80" width="10" height="9" class="mo-i-win" style="--w:1.61s"/>
            <rect x="91" y="80" width="10" height="9" class="mo-i-win" style="--w:1.84s"/>
            <rect x="73" y="92" width="14" height="12" class="mo-i-frame"/>
            <path d="M22 104 v-22 a8 8 0 0 1 16 0 v22 M122 104 v-16 a7 7 0 0 1 14 0 v16" class="mo-i-line"/>
            <g class="mo-i-pin">
              <path d="M80 40 C80 40 67 26 67 17 a13 13 0 0 1 26 0 C93 26 80 40 80 40Z" class="mo-acc mo-i-stroke"/>
              <circle cx="80" cy="17" r="4.5" class="mo-i-hole"/>
            </g>
          </svg>
        `
      },
      {
        index: "04",
        title: "Branding",
        desc: "Logos, identities, and names for businesses and properties, with the artwork for signs, documents, and the web.",
        link: "#branding",
        svgClass: "mo-icon mo-icon-4",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="10" y="30" width="80" height="52" rx="2" class="mo-i-card"/>
            <rect x="20" y="40" width="20" height="20" class="mo-acc mo-i-stroke"/>
            <path d="M25 44 h10 M25 50 h8 M25 56 h10 M25 44 v12" class="mo-i-mark"/>
            <path d="M48 46 h32 M48 54 h22 M20 72 h40" class="mo-i-line"/>
            <rect x="100" y="8" width="50" height="74" class="mo-i-frame"/>
            <g class="mo-i-pin"><circle cx="125" cy="34" r="13" class="mo-acc mo-i-stroke"/></g>
            <path d="M110 60 h30 M114 68 h22" class="mo-i-line"/>
            <rect x="96" y="90" width="12" height="12" class="mo-acc mo-i-stroke"/>
            <rect x="112" y="90" width="12" height="12" class="mo-i-win" style="--w:0.00s"/>
            <rect x="128" y="90" width="12" height="12" class="mo-i-win" style="--w:0.50s"/>
          </svg>
        `
      },
      {
        index: "05",
        title: "Marketing materials",
        desc: "Brochures, offering memorandums, flyers, and presentations, designed for print and digital use.",
        link: "#marketing-materials",
        svgClass: "mo-icon mo-icon-3",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <g class="mo-i-panel mo-i-left">
              <rect x="16" y="14" width="42" height="84" class="mo-i-card"/>
              <path d="M22 26 h26 M22 32 h20 M22 70 h28 M22 76 h28 M22 82 h18" class="mo-i-line"/>
              <rect x="22" y="40" width="30" height="22" class="mo-acc"/>
            </g>
            <g class="mo-i-panel mo-i-mid">
              <rect x="59" y="14" width="42" height="84" class="mo-i-card"/>
              <circle cx="80" cy="46" r="14" class="mo-acc mo-i-stroke"/>
              <path d="M75 39 h10 M75 46 h8 M75 53 h10 M75 39 v14" class="mo-i-mark"/>
              <path d="M66 72 h28 M70 78 h20" class="mo-i-line"/>
            </g>
            <g class="mo-i-panel mo-i-right">
              <rect x="102" y="14" width="42" height="84" class="mo-i-card"/>
              <path d="M108 24 h30 M108 30 h24 M108 36 h28 M108 48 h30 M108 54 h22 M108 60 h28 M108 72 h30 M108 78 h16" class="mo-i-line"/>
            </g>
          </svg>
        `
      }
    ]
  },

  aark: {
    eyebrow: "CONSULTING PILLARS",
    title: "PRACTICES.",
    lead: "Enterprise systems, modern cloud data platforms, and applied AI automation built by senior practitioners.",
    more: 'Looking for technical architectures? Explore our implementation blueprints for <a href="#oracle-fusion">Oracle Fusion Cloud</a>, <a href="#databricks">Databricks Lakehouses</a>, and <a href="#azure-aws">Multi-Cloud Data Infrastructure</a>.',
    items: [
      {
        index: "01",
        title: "Oracle ERP Cloud",
        desc: "Senior-led implementations, EBS coexistence, financial consolidation, and risk-free cloud modernization.",
        link: "#oracle-erp",
        svgClass: "mo-icon mo-icon-1",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="6" y="6" width="148" height="98" rx="8" class="mo-i-frame"/>
            <path d="M6 26 H154" class="mo-i-line"/>
            <circle cx="18" cy="16" r="3" class="mo-i-dot"/>
            <circle cx="28" cy="16" r="3" class="mo-i-dot"/>
            <circle cx="38" cy="16" r="3" class="mo-i-dot"/>
            <rect x="58" y="12" width="84" height="8" rx="4" class="mo-i-line"/>
            <clipPath id="mo-clip-browser"><rect x="8" y="28" width="144" height="74" rx="6"/></clipPath>
            <g clip-path="url(#mo-clip-browser)">
              <g class="mo-i-scroll">
                <g><rect x="16" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="16" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M20 58 h22 M20 63 h14" class="mo-i-line"/></g>
                <g><rect x="61" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="61" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M65 58 h22 M65 63 h14" class="mo-i-line"/></g>
                <g><rect x="106" y="36" width="38" height="30" rx="2" class="mo-i-card"/><rect x="106" y="36" width="38" height="16" rx="2" class="mo-acc"/><path d="M110 58 h22 M110 63 h14" class="mo-i-line"/></g>
                <g><rect x="16" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="16" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M20 96 h22 M20 101 h14" class="mo-i-line"/></g>
                <g><rect x="61" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="61" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M65 96 h22 M65 101 h14" class="mo-i-line"/></g>
                <g><rect x="106" y="74" width="38" height="30" rx="2" class="mo-i-card"/><rect x="106" y="74" width="38" height="16" rx="2" class="mo-acc"/><path d="M110 96 h22 M110 101 h14" class="mo-i-line"/></g>
              </g>
            </g>
            <path class="mo-i-pointer" d="M0 0 L0 17 L5 12 L9 20 L12 18.5 L8 11 L14 11Z"/>
          </svg>
        `
      },
      {
        index: "02",
        title: "Modern Data Lakehouse",
        desc: "Databricks and Snowflake engineering, Delta Live Tables, Unity Catalog governance, and sub-second BI query acceleration.",
        link: "#data-platforms",
        svgClass: "mo-icon mo-icon-5",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="10" y="14" width="66" height="84" rx="2" class="mo-i-card"/>
            <path d="M10 28 H76" class="mo-i-line"/>
            <path d="M18 40 h42 M18 50 h50 M18 60 h36 M18 70 h46 M18 80 h30" class="mo-i-line"/>
            <path d="M80 56 h8 M85 52 l4 4 l-4 4" class="mo-i-line"/>
            <rect x="92" y="14" width="60" height="84" class="mo-i-frame"/>
            <rect x="98" y="28" width="10" height="9" class="mo-i-win" style="--w:0.00s"/>
            <path d="M114 32.5 h30" class="mo-i-line"/>
            <rect x="98" y="44" width="10" height="9" class="mo-i-win" style="--w:0.35s"/>
            <path d="M114 48.5 h30" class="mo-i-line"/>
            <rect x="98" y="60" width="10" height="9" class="mo-i-win" style="--w:0.70s"/>
            <path d="M114 64.5 h30" class="mo-i-line"/>
            <rect x="98" y="76" width="48" height="12" class="mo-acc mo-i-stroke"/>
          </svg>
        `
      },
      {
        index: "03",
        title: "Applied AI & Automation",
        desc: "Domain-specific LLM agents, automated document extraction, multi-system reconciliation, and human-in-the-loop workflows.",
        link: "#ai-automation",
        svgClass: "mo-icon mo-icon-2",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <path d="M14 104 H146" class="mo-i-line"/>
            <circle cx="80" cy="30" r="30" class="mo-i-ring"/>
            <circle cx="80" cy="30" r="30" class="mo-i-ring mo-i-ring-b"/>
            <rect x="50" y="44" width="60" height="60" class="mo-i-frame"/>
            <rect x="59" y="52" width="10" height="9" class="mo-i-win" style="--w:0.00s"/>
            <rect x="75" y="52" width="10" height="9" class="mo-i-win" style="--w:0.23s"/>
            <rect x="91" y="52" width="10" height="9" class="mo-i-win" style="--w:0.46s"/>
            <rect x="59" y="66" width="10" height="9" class="mo-i-win" style="--w:0.69s"/>
            <rect x="75" y="66" width="10" height="9" class="mo-i-win" style="--w:0.92s"/>
            <rect x="91" y="66" width="10" height="9" class="mo-i-win" style="--w:1.15s"/>
            <rect x="59" y="80" width="10" height="9" class="mo-i-win" style="--w:1.38s"/>
            <rect x="75" y="80" width="10" height="9" class="mo-i-win" style="--w:1.61s"/>
            <rect x="91" y="80" width="10" height="9" class="mo-i-win" style="--w:1.84s"/>
            <rect x="73" y="92" width="14" height="12" class="mo-i-frame"/>
            <path d="M22 104 v-22 a8 8 0 0 1 16 0 v22 M122 104 v-16 a7 7 0 0 1 14 0 v16" class="mo-i-line"/>
            <g class="mo-i-pin">
              <path d="M80 40 C80 40 67 26 67 17 a13 13 0 0 1 26 0 C93 26 80 40 80 40Z" class="mo-acc mo-i-stroke"/>
              <circle cx="80" cy="17" r="4.5" class="mo-i-hole"/>
            </g>
          </svg>
        `
      },
      {
        index: "04",
        title: "Cloud Infrastructure",
        desc: "Secure AWS & Azure architecture, Terraform IaC, containerized microservices, and enterprise zero-trust networking.",
        link: "#cloud-infra",
        svgClass: "mo-icon mo-icon-4",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <rect x="10" y="30" width="80" height="52" rx="2" class="mo-i-card"/>
            <rect x="20" y="40" width="20" height="20" class="mo-acc mo-i-stroke"/>
            <path d="M25 44 h10 M25 50 h8 M25 56 h10 M25 44 v12" class="mo-i-mark"/>
            <path d="M48 46 h32 M48 54 h22 M20 72 h40" class="mo-i-line"/>
            <rect x="100" y="8" width="50" height="74" class="mo-i-frame"/>
            <g class="mo-i-pin"><circle cx="125" cy="34" r="13" class="mo-acc mo-i-stroke"/></g>
            <path d="M110 60 h30 M114 68 h22" class="mo-i-line"/>
            <rect x="96" y="90" width="12" height="12" class="mo-acc mo-i-stroke"/>
            <rect x="112" y="90" width="12" height="12" class="mo-i-win" style="--w:0.00s"/>
            <rect x="128" y="90" width="12" height="12" class="mo-i-win" style="--w:0.50s"/>
          </svg>
        `
      },
      {
        index: "05",
        title: "Managed Support",
        desc: "Quarterly Oracle update assurance, SLA-backed Tier 2/3 engineering support, and ongoing value optimization.",
        link: "#managed-support",
        svgClass: "mo-icon mo-icon-3",
        svgContent: `
          <svg viewBox="0 0 160 110" focusable="false" aria-hidden="true">
            <g class="mo-i-panel mo-i-left">
              <rect x="16" y="14" width="42" height="84" class="mo-i-card"/>
              <path d="M22 26 h26 M22 32 h20 M22 70 h28 M22 76 h28 M22 82 h18" class="mo-i-line"/>
              <rect x="22" y="40" width="30" height="22" class="mo-acc"/>
            </g>
            <g class="mo-i-panel mo-i-mid">
              <rect x="59" y="14" width="42" height="84" class="mo-i-card"/>
              <circle cx="80" cy="46" r="14" class="mo-acc mo-i-stroke"/>
              <path d="M75 39 h10 M75 46 h8 M75 53 h10 M75 39 v14" class="mo-i-mark"/>
              <path d="M66 72 h28 M70 78 h20" class="mo-i-line"/>
            </g>
            <g class="mo-i-panel mo-i-right">
              <rect x="102" y="14" width="42" height="84" class="mo-i-card"/>
              <path d="M108 24 h30 M108 30 h24 M108 36 h28 M108 48 h30 M108 54 h22 M108 60 h28 M108 72 h30 M108 78 h16" class="mo-i-line"/>
            </g>
          </svg>
        `
      }
    ]
  }
};

/* --------------------------------------------------------------------------
   3. INTERACTIVE DATASET SWITCHER
   -------------------------------------------------------------------------- */
function initModeSwitcher() {
  const btnEndcap = document.getElementById('btn-mode-endcap');
  const btnAark = document.getElementById('btn-mode-aark');
  if (!btnEndcap || !btnAark) return;

  btnEndcap.addEventListener('click', () => switchDataset('endcap'));
  btnAark.addEventListener('click', () => switchDataset('aark'));
}

function switchDataset(mode) {
  const data = DATASETS[mode];
  if (!data) return;

  // Update button active state
  document.querySelectorAll('.demo-chip').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.querySelector(`[data-mode="${mode}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  // Update Section Header
  const eyebrowEl = document.getElementById('section-eyebrow');
  const titleEl = document.getElementById('services-heading');
  const leadEl = document.getElementById('section-lead');
  const moreEl = document.getElementById('section-more');

  if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
  if (titleEl) titleEl.textContent = data.title;
  if (leadEl) leadEl.textContent = data.lead;
  if (moreEl) moreEl.innerHTML = data.more;

  // Render Service List with animated stagger
  const listEl = document.getElementById('services-list');
  if (!listEl) return;

  listEl.innerHTML = data.items.map(item => `
    <a class="re-service" href="${item.link}" role="listitem" data-index="${item.index}" aria-label="${item.title} details">
      <span class="re-index">${item.index}</span>
      <h3>${item.title}</h3>
      <span class="${item.svgClass}" aria-hidden="true">
        ${item.svgContent}
      </span>
      <p>${item.desc}</p>
      <span class="re-service-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 18 18 6M6 6h12v12"/>
        </svg>
      </span>
    </a>
  `).join('');

  initServiceRowInteractions();
}

/* --------------------------------------------------------------------------
   4. ROW HOVER & KEYBOARD INTERACTION HANDLERS
   -------------------------------------------------------------------------- */
function initServiceRowInteractions() {
  const serviceRows = document.querySelectorAll('.re-service');

  serviceRows.forEach(row => {
    // Keyboard accessibility
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        row.click();
      }
    });

    // Subtle pointer movement tracking
    row.addEventListener('mousemove', (e) => {
      const rect = row.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      const arrow = row.querySelector('.re-service-arrow');
      if (arrow) {
        arrow.style.transform = `translate(${5 + x}px, ${-5 + y}px) scale(1.1)`;
      }
    });

    row.addEventListener('mouseleave', () => {
      const arrow = row.querySelector('.re-service-arrow');
      if (arrow) {
        arrow.style.transform = '';
      }
    });
  });
}
