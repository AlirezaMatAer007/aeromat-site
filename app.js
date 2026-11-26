(() => {
  const T = {
    fa: {
      nav_event:'رویداد', nav_areas:'حوزه‌ها', nav_insights:'تحلیل‌های فنی', nav_verify:'استعلام گواهی', nav_contact:'ارتباط',
      hero_title:'مواد پیشرفته و ساخت پیشرفته برای آسمان فردا',
      hero_lead:'باشگاه آیرومت دانشگاه فردوسی مشهد، فضایی برای دانشجویان مهندسی مواد و متالورژی است تا آلیاژهای هوافضایی، بازرسی غیرمخرب و تحلیل خرابی را از نگاه صنعت یاد بگیرند.',
      cta_event:'مشاهده رویداد فعال', cta_join:'ارتباط و عضویت',
      ev_day:'۱۲', ev_month:'آذر ۱۴۰۵', ev_time:'پنجشنبه، ۱۹ تا ۲۰',
      ev_tag:'AeroMat Talk 2.5 · وبینار',
      ev_title:'بازرسی فنی (NDT) و بازسازی قطعات توربین',
      ev_speaker:'میهمان: دکتر کیانوش طاهرخانی',
      ev_where:'برگزاری آنلاین در Google Meet',
      ev_reg:'ثبت‌نام در تلگرام',
      areas_h:'حوزه‌های تخصصی و فعالیت‌ها', ins_h:'تحلیل‌های فنی (AeroMat Insights)',
      ver_h:'استعلام گواهی حضور', ver_p:'کد چاپ‌شده روی گواهی خود را وارد کنید تا اعتبار آن بررسی شود.',
      ver_ph:'مثال: AMT25-001', ver_btn:'استعلام',
      v_name:'نام', v_event:'وبینار', v_date:'تاریخ', v_ok:'گواهی معتبر است', v_bad:'گواهی‌ای با این کد پیدا نشد. کد را بررسی کنید یا در تلگرام پیام دهید.',
      v_err:'خواندن فایل گواهی‌ها ممکن نشد. سایت را از طریق GitHub Pages یا یک وب‌سرور باز کنید.',
      f_club:'باشگاه آیرومت (FUM AeroMaterials Club)', f_assoc:'انجمن علمی مهندسی مواد و متالورژی', f_uni:'دانشگاه فردوسی مشهد', by:'نویسنده', empty:'به‌زودی'
    },
    en: {
      nav_event:'Event', nav_areas:'Focus areas', nav_insights:'Insights', nav_verify:'Verify certificate', nav_contact:'Contact',
      hero_title:'Advanced materials and manufacturing for tomorrow’s skies',
      hero_lead:'The AeroMaterials Club at Ferdowsi University of Mashhad is where materials and metallurgical engineering students learn aerospace alloys, non-destructive testing and failure analysis from an industry angle.',
      cta_event:'View active event', cta_join:'Contact & join',
      ev_day:'3', ev_month:'December 2026', ev_time:'Thursday, 7–8 PM',
      ev_tag:'AeroMat Talk 2.5 · Webinar',
      ev_title:'Non-Destructive Testing (NDT) and Turbine Component Repair',
      ev_speaker:'Guest: Dr. Kianoush Taherkhani',
      ev_where:'Online on Google Meet (Iran time)',
      ev_reg:'Register on Telegram',
      areas_h:'Focus areas and activities', ins_h:'AeroMat Insights',
      ver_h:'Verify attendance certificate', ver_p:'Enter the code printed on your certificate to check that it is genuine.',
      ver_ph:'Example: AMT25-001', ver_btn:'Verify',
      v_name:'Name', v_event:'Webinar', v_date:'Date', v_ok:'Valid certificate', v_bad:'No certificate matches this code. Check the code or message us on Telegram.',
      v_err:'Could not load the certificates file. Open the site through GitHub Pages or a web server.',
      f_club:'FUM AeroMaterials Club', f_assoc:'Materials & Metallurgical Engineering Scientific Association', f_uni:'Ferdowsi University of Mashhad', by:'By', empty:'Coming soon'
    }
  };
  const $ = s => document.querySelector(s);
  let lang = 'fa', content = null;
  try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'fa'; } catch (e) {}
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    $('#lang').textContent = lang === 'fa' ? 'EN' : 'FA';
    document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t[e.dataset.i18n]);
    document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = t[e.dataset.i18nPh]);
    if (!content) return;
    $('#areasGrid').innerHTML = content.areas.map(a =>
      `<div class="card"><h3>${esc(a.title[lang])}</h3><p>${esc(a.text[lang])}</p></div>`).join('');
    $('#insGrid').innerHTML = content.insights.length ? content.insights.map(i =>
      `<article class="card"><h3>${esc(i.title[lang])}</h3><p>${esc(i.summary[lang])}</p>
       <p class="by">${t.by}: ${esc(i.author[lang])} · ${esc(i.date[lang])}</p></article>`).join('')
      : `<p>${t.empty}</p>`;
    if ($('#li') && content.linkedin) $('#li').href = content.linkedin;
  }

  $('#lang').addEventListener('click', () => {
    lang = lang === 'fa' ? 'en' : 'fa';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    $('#res').innerHTML = '';
    render();
  });

  fetch('data/content.json').then(r => r.json()).then(d => { content = d; render(); }).catch(() => {});
  render();

  $('#vf').addEventListener('submit', async e => {
    e.preventDefault();
    const t = T[lang], out = $('#res');
    const code = $('#code').value.trim().toUpperCase();
    try {
      const list = await (await fetch('data/certificates.json', {cache: 'no-store'})).json();
      const hit = list.find(c => c.code.toUpperCase() === code);
      out.innerHTML = hit
        ? `<div class="ok"><strong>✔ ${t.v_ok}</strong><dl><dt>${t.v_name}</dt><dd>${esc(hit.name[lang] || hit.name.fa)}</dd>
           <dt>${t.v_event}</dt><dd>${esc(hit.event[lang])}</dd><dt>${t.v_date}</dt><dd>${esc(hit.date[lang])}</dd></dl></div>`
        : `<div class="bad">${t.v_bad}</div>`;
    } catch (err) { out.innerHTML = `<div class="bad">${t.v_err}</div>`; }
  });
})();
