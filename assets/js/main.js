'use strict';

const STORES = [
  {
    "id": "onnut",
    "name": {
      "ja": "オンヌット店",
      "th": "สาขาอ่อนนุช",
      "en": "On Nut Branch"
    },
    "area": {
      "ja": "バンコク",
      "th": "กรุงเทพฯ",
      "en": "Bangkok"
    },
    "hours": {
      "ja": "11:00–22:00",
      "th": "11:00–22:00",
      "en": "11:00–22:00"
    },
    "closed": {
      "ja": "月曜日",
      "th": "วันจันทร์",
      "en": "Monday"
    },
    "phone": "093-435-4212",
    "map": "https://maps.app.goo.gl/SSshxaVY57LTHSG78",
    "delivery": {
      "lineMan": "https://lin.ee/nWHoOV5A?openExternalBrowser=1"
    },
    "line": ""
  },
  {
    "id": "thonglor",
    "name": {
      "ja": "トンロー店",
      "th": "สาขาทองหล่อ",
      "en": "Thonglor Branch"
    },
    "area": {
      "ja": "バンコク",
      "th": "กรุงเทพฯ",
      "en": "Bangkok"
    },
    "hours": {
      "ja": "11:00–22:00",
      "th": "11:00–22:00",
      "en": "11:00–22:00"
    },
    "closed": {
      "ja": "なし",
      "th": "ไม่มี",
      "en": "None"
    },
    "phone": "064-125-2679",
    "map": "https://maps.app.goo.gl/tQc52Bc2tQHLWpNQ8",
    "delivery": {},
    "line": ""
  },
  {
    "id": "rangsit",
    "name": {
      "ja": "ランシット店",
      "th": "สาขารังสิต",
      "en": "Rangsit Branch"
    },
    "area": {
      "ja": "パトゥムターニー",
      "th": "ปทุมธานี",
      "en": "Pathum Thani"
    },
    "hours": {
      "ja": "11:00–20:00",
      "th": "11:00–20:00",
      "en": "11:00–20:00"
    },
    "closed": {
      "ja": "月曜日",
      "th": "วันจันทร์",
      "en": "Monday"
    },
    "phone": "080-086-4747",
    "map": "https://maps.app.goo.gl/RU2WerjRGTZDuqCH6",
    "delivery": {
      "grab": "https://r.grab.com/o/yMnQjqye"
    },
    "line": "https://line.me/R/ti/p/@napolirangsit"
  },
  {
    "id": "sriracha",
    "name": {
      "ja": "シラチャ店",
      "th": "สาขาศรีราชา",
      "en": "Sriracha Branch"
    },
    "area": {
      "ja": "チョンブリ",
      "th": "ชลบุรี",
      "en": "Chon Buri"
    },
    "hours": {
      "ja": "月〜木 14:00–22:00／金〜日 13:00–22:00",
      "th": "จ.–พฤ. 14:00–22:00 / ศ.–อา. 13:00–22:00",
      "en": "Mon–Thu 14:00–22:00 / Fri–Sun 13:00–22:00"
    },
    "closed": {
      "ja": "なし",
      "th": "ไม่มี",
      "en": "None"
    },
    "phone": "081-021-3411",
    "map": "https://maps.app.goo.gl/PvrrD8Gyvm8fdqbTA",
    "delivery": {
      "lineMan": "https://lin.ee/64mq930B?openExternalBrowser=1"
    },
    "line": ""
  },
  {
    "id": "pattaya",
    "name": {
      "ja": "パタヤ店",
      "th": "สาขาพัทยา",
      "en": "Pattaya Branch"
    },
    "area": {
      "ja": "チョンブリ",
      "th": "ชลบุรี",
      "en": "Chon Buri"
    },
    "hours": {
      "ja": "13:00–22:00",
      "th": "13:00–22:00",
      "en": "13:00–22:00"
    },
    "closed": {
      "ja": "月曜日",
      "th": "วันจันทร์",
      "en": "Monday"
    },
    "phone": "095-223-5750",
    "map": "https://maps.app.goo.gl/njPp9uoC1xjeAm839",
    "delivery": {
      "grab": "https://r.grab.com/o/6zaEfYNv",
      "lineMan": "https://lin.ee/7YFpoeP?openExternalBrowser=1",
      "shopeeFood": "https://shopee.co.th/universal-link/now-food/shop/10301301?deep_and_deferred=1&shareChannel=line"
    },
    "line": "https://lin.ee/nh0QTBv"
  }
];

const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const locale = document.documentElement.lang || 'ja';
const ui = {
  ja: { menuOpen: 'メニューを開く', menuClose: 'メニューを閉じる', delivery: 'デリバリーするお店を選ぶ', phone: '電話するお店を選ぶ', map: '地図を見るお店を選ぶ', openMap: '地図を開く' },
  th: { menuOpen: 'เปิดเมนู', menuClose: 'ปิดเมนู', delivery: 'เลือกสาขาสำหรับเดลิเวอรี', phone: 'เลือกสาขาที่จะโทร', map: 'เลือกสาขาเพื่อดูแผนที่', openMap: 'เปิดแผนที่' },
  en: { menuOpen: 'Open menu', menuClose: 'Close menu', delivery: 'Choose a delivery branch', phone: 'Choose a branch to call', map: 'Choose a branch to view', openMap: 'Open Map' }
}[locale];

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? ui.menuClose : ui.menuOpen);
  mobileMenu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

const picker = document.querySelector('[data-store-picker]');
const pickerTitle = picker.querySelector('#picker-title');
const pickerList = picker.querySelector('[data-picker-list]');
const closePicker = picker.querySelector('[data-close-picker]');

const pickerTitles = {
  delivery: ui.delivery,
  phone: ui.phone,
  map: ui.map
};

const deliveryLabels = {
  grab: 'Grab',
  lineMan: 'LINE MAN',
  shopeeFood: 'ShopeeFood'
};

function actionLink(label, href, key) {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  link.dataset.key = key;
  link.target = href.startsWith('http') ? '_blank' : '';
  if (link.target) link.rel = 'noopener noreferrer';
  return link;
}

function renderPicker(type) {
  pickerTitle.textContent = pickerTitles[type];
  pickerTitle.dataset.key = `picker_title_${type}`;
  pickerList.replaceChildren();

  STORES.forEach((store) => {
    const actions = document.createElement('div');
    actions.className = 'picker-actions';

    if (type === 'delivery') {
      Object.entries(store.delivery).forEach(([service, href]) => {
        actions.append(actionLink(deliveryLabels[service], href, `picker_${store.id}_${service}`));
      });
    } else if (type === 'phone' && store.phone) {
      actions.append(actionLink(store.phone, `tel:${store.phone.replace(/-/g, '')}`, `picker_${store.id}_phone`));
    } else if (type === 'map' && store.map) {
      actions.append(actionLink(ui.openMap, store.map, `picker_${store.id}_map`));
    }

    if (!actions.childElementCount) return;
    const section = document.createElement('section');
    section.className = 'picker-store';
    const heading = document.createElement('h3');
    heading.textContent = store.name[locale];
    heading.dataset.key = `picker_store_${store.id}`;
    section.append(heading, actions);
    pickerList.append(section);
  });
}

document.querySelectorAll('[data-open-picker]').forEach((button) => {
  button.addEventListener('click', () => {
    renderPicker(button.dataset.openPicker);
    picker.showModal();
  });
});

closePicker.addEventListener('click', () => picker.close());
picker.addEventListener('click', (event) => {
  const bounds = picker.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) picker.close();
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealItems.forEach((item) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(28px)';
    item.style.transition = 'opacity 520ms ease-out, transform 520ms ease-out';
  });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

// ---- アクセス解析（GA4）----
// 本番ドメインでだけ読み込む（確認用URLや手元の画面で本番の数字を汚さない）。測定IDは data/analytics.json の1か所。
const ga4 = document.querySelector('meta[name="ga4"]');
function loadAnalytics() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  const config = {};
  // ?internal=1 で一度開いた端末（店・自分）は印を付けて送り、GA4のフィルタで除く
  try {
    if (new URLSearchParams(location.search).get('internal') === '1') localStorage.setItem('napoli_internal', '1');
    if (localStorage.getItem('napoli_internal') === '1') config.traffic_type = 'internal';
  } catch (error) { /* 保存できないブラウザでは印を付けない */ }
  window.gtag('js', new Date());
  window.gtag('config', ga4.content, config);
  const loader = document.createElement('script');
  loader.async = true;
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${ga4.content}`;
  document.head.append(loader);
}

// プライバシーポリシーの文面どおり、同意された場合だけ解析を読み込む。選択はこの端末に保存する
function askConsent() {
  const text = {
    ja: ['サイト改善のため、Cookieを使ったアクセス解析を行っています。', '同意する', '拒否する', '詳しく見る', '/privacy'],
    th: ['เว็บไซต์นี้ใช้คุกกี้เพื่อวิเคราะห์การเข้าชมและปรับปรุงเว็บไซต์', 'ยอมรับ', 'ปฏิเสธ', 'รายละเอียด', '/th/privacy'],
    en: ['We use cookies for analytics to improve this website.', 'Accept', 'Decline', 'Details', '/en/privacy']
  }[locale];
  const banner = document.createElement('section');
  banner.className = 'consent';
  banner.setAttribute('aria-label', 'Cookie');
  const message = document.createElement('p');
  message.textContent = `${text[0]} `;
  const more = document.createElement('a');
  more.href = text[4];
  more.textContent = text[3];
  message.append(more);
  const actions = document.createElement('div');
  ['granted', 'denied'].forEach((choice, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text[index + 1];
    button.addEventListener('click', () => {
      try { localStorage.setItem('napoli_consent', choice); } catch (error) { /* 次の画面でもう一度たずねる */ }
      banner.remove();
      if (choice === 'granted') loadAnalytics();
    });
    actions.append(button);
  });
  banner.append(message, actions);
  document.body.append(banner);
}

if (ga4 && location.hostname === ga4.dataset.host) {
  let choice = null;
  try { choice = localStorage.getItem('napoli_consent'); } catch (error) { /* 毎回たずねる */ }
  if (choice === 'granted') loadAnalytics();
  else if (choice !== 'denied') askConsent();
}

// 来店・注文につながるクリックを1回1イベントで送る。どの店かはリンク先と店舗データの照合で決める
function contactEvent(href) {
  for (const store of STORES) {
    const app = Object.keys(store.delivery).find((key) => store.delivery[key] === href);
    if (app) return ['delivery_click', { delivery_app: app.toLowerCase(), store: store.id }];
    if (href === store.line) return ['line_click', { store: store.id }];
    if (href === store.map) return ['map_click', { store: store.id }];
    if (href === `tel:${store.phone.replace(/-/g, '')}`) return ['tel_click', { store: store.id }];
  }
  if (href.startsWith('tel:')) return ['tel_click', {}];
  if (/^https:\/\/(line\.me|lin\.ee)\//.test(href)) return ['line_click', {}];
  return null;
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  const found = link && contactEvent(link.getAttribute('href'));
  if (found && typeof window.gtag === 'function') window.gtag('event', ...found);
});
