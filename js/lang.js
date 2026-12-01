const html = document.documentElement;
let lang = localStorage.getItem('li-team-lang') || 'en';

function applyLang(l) {
    document.querySelectorAll('.t').forEach(el => {
        const text = el.dataset[l];
        if (text !== undefined) el.textContent = text;
    });

    // Translate loading placeholders, but only while they still show the
    // placeholder (i.e. real commit data hasn't been filled in yet).
    document.querySelectorAll('.t-loading').forEach(el => {
        if (el.dataset.filled) return;
        const text = el.dataset[l];
        if (text !== undefined) el.textContent = text;
    });

    html.lang = l;
    html.dir = l === 'en' ? 'ltr' : 'rtl';
    document.getElementById('langLabel').textContent = l === 'en' ? 'FA' : 'EN';
    document.title = l === 'en' ? 'Lithium Team' : 'تیم لیتیوم';
    localStorage.setItem('li-team-lang', l);
}

function toggleLang() {
    lang = lang === 'en' ? 'fa' : 'en';
    applyLang(lang);
}

applyLang(lang);