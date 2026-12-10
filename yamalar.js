/* Net Kılıcım - tek seferlik veri düzeltmeleri
   Sadece daha önce toplu eklenen denemeleri (id 1763000000000 ile başlayanlar) olan hesapta çalışır; diğer kullanıcılara dokunmaz. */
(function () {
  'use strict';
  var FLAG = 'nk_patch_20261114';
  var MARK = 1763000000000;
  var RENAME = { 1763000000001: ['Beş İşler 1', 'Bes 1'], 1763000000002: ['Beş İşler 2', 'Bes 2'], 1763000000016: ['Nitelik Beceri 1', 'Nitelik'] };
  var ADD = {
    id: 1763000000018, type: 'TYT', name: 'Apotemi 1', date: '2026-11-06',
    scores: {
      'TYT TÜRKÇE': { c: 38, w: 2 }, 'TYT TARİH': { c: 3, w: 2 }, 'TYT COĞRAFYA': { c: 3, w: 2 }, 'TYT FELSEFE': { c: 5, w: 0 }, 'TYT DİN KÜLTÜRÜ': { c: 4, w: 1 },
      'TYT MATEMATİK': { c: 25, w: 3 }, 'TYT GEOMETRİ': { c: 8, w: 1 },
      'TYT FİZİK': { c: 6, w: 1 }, 'TYT KİMYA': { c: 7, w: 0 }, 'TYT BİYOLOJİ': { c: 5, w: 1 }
    }
  };

  function run() {
    try { if (localStorage.getItem(FLAG)) return true; } catch (e) {}
    if (typeof appState === 'undefined' || !appState || !Array.isArray(appState.denemeler) || !appState.field) return false;
    if (!appState.denemeler.some(function (d) { return d.id === MARK; })) return true;   // bu hesapta toplu ekleme yok
    var changed = false;
    appState.denemeler.forEach(function (d) {
      var r = RENAME[d.id];
      if (r && d.name === r[0]) { d.name = r[1]; changed = true; }
    });
    if (!appState.denemeler.some(function (d) { return d.id === ADD.id; })) { appState.denemeler.push(ADD); changed = true; }
    if (changed && typeof saveSettings === 'function') {
      saveSettings();
      try { if (typeof renderDeneme === 'function') renderDeneme(); } catch (e) {}
    }
    try { localStorage.setItem(FLAG, '1'); } catch (e) {}
    return true;
  }

  var tries = 0;
  (function wait() { if (run()) return; if (++tries < 60) setTimeout(wait, 500); })();
})();

/* SALAM FC - arkaplan filigranı (ekranın ortasında, tıklamayı engellemez, tüm ekranlarda görünür) */
(function () {
  'use strict';
  function ekle() {
    if (document.getElementById('salam-fc-katman')) return;
    try {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Bungee+Shade&display=swap';
      document.head.appendChild(l);
    } catch (e) {}
    var k = document.createElement('div');
    k.id = 'salam-fc-katman';
    k.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;';
    ['SALAM', 'FC'].forEach(function (t) {
      var m = document.createElement('div');
      m.textContent = t;
      m.style.cssText = 'font-family:"Bungee Shade",Impact,"Arial Black",sans-serif;font-size:min(18vw,20vh);line-height:1.05;max-width:100vw;' +
        'color:rgba(220,30,60,.18);text-shadow:0 0 18px rgba(255,200,0,.2);user-select:none;';
      k.appendChild(m);
    });
    document.body.appendChild(k);
  }
  if (document.body) ekle(); else document.addEventListener('DOMContentLoaded', ekle);
})();

/* TROLL MODU - menü, buton ve başlık yazılarını saçma şeylerle değiştirir (sadece ekranda görünen yazı, veri değişmez).
   Kapatmak için adresin sonuna ?normal ekle. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  var SACMA = ['Yarım Elma', 'Bakkal Amca', 'Çay Demle', 'Mantı Modu', 'Simit Hesapla', 'Cacık Ayarları', 'Sus Pus', 'Hocam Ben Anlamadım',
    'Kuru Fasulye', 'Patates Tarlası', 'Terlik Fırlat', 'Ceviz Kabuğu', 'Hacı Abi', 'Poğaça Zamanı', 'Ağlama Duvarı', 'Kedi Videosu',
    'Salam FC Büyük Takım', 'Dolmuş Durağı', 'Komşu Teyze', 'Çorba İç', 'Gizli Menü', 'Sınav Yok Yaşa', 'Bi Dakika Bi Dakika', 'Hayırlı Olsun'];
  var OZEL = {"TYT": "TYT (Tam Yorgun Talebe)", "AYT": "AYT (Artık Yeter Tamam)", "Vazgeç": "Vazgeçme Kardeşim, Ağlarım", "Kaydır": "Kaydır Abi Kaydır", "Kapat": "Kapıyı Kapat", "Net Kılıcım": "Net Kılıcım (Salam FC Sponsorlu)", "Giriş Yap": "Kapıyı Çal", "Sarı Kutu": "Sarı Çizmeli Kutu", "Yeşil Kutu": "Kurbağa Kutusu", "Kırmızı Kutu": "Kırmızı Pazartesi Kutusu", "Soru": "Kırk Soru", "Not": "Not Defterim Yandı", "Göz At": "Dikizle", "Zor": "Zorbalık", "Orta": "Ortalama Abi", "Kolay": "Su Gibi Kolay (Yalan)", "Çok Kolay": "Çocuk Oyuncağı Bile Değil", "Ders Seç": "Hangi Zehri Seçersin", "Görsel yükle": "Resim Fırlat", "Kırpmayı Onayla": "Makas Onayı", "Doğru Cevap": "Muhtemelen Doğru", "Sorularım": "Karabasanlarım", "Notlarım": "Gizli Günlüğüm", "Temizle": "Sihirli Silgi", "İptal": "Boşver Valla", "Devam Et": "Yürü Ya Kulum", "Sayısal": "Sayı Sayar", "Eşit Ağırlık": "Dengeli Beslenme", "Sözel": "Lafazan", "Dil": "Dil Döktür", "Önceki Müfredat": "Eski Ders Kitabı Nostaljisi", "+ Yeni": "+ Taze", "Net Kılıcım'a Hoş Geldin": "Net Kılıcım'a Hoş Geldin Aslanım", "Şifrem Var": "Şifre Var Abi Var", "Ücretsiz Dene": "Bedavacı Girişi", "Tümü": "Hepsi Birden", "Bugün halletmen gerekenler": "Bugün Ağlaman Gerekenler", "Bekleyen": "Bekleyen (Ağlayan)", "Soruları Başlat": "Savaşı Başlat", "Notları Başlat": "Kıyameti Başlat", "Ara sıra bakabilirsin": "Hiç Bakmasan Da Olur", "Ustalık, ayda bir göz at": "Usta Gibi Unut, Ayda Bir Hatırla", "Soru Ekle": "Dert Ekle", "Not Ekle": "Not Uydur", "Konu Seç": "Konu Komşu Seç", "Önce Ders Seç": "Önce Bir Karar Ver", "Ön Yüz / Soru": "Ön Yüz / Dert", "Çözüm / Not": "Çözüm / Hayal", "Soruyu Kaydet": "Derdi Sakla", "Karanlık Mod": "Vampir Modu", "Titreşimli Geri Bildirim": "Telefon Titreyip Ağlasın", "Ses Efektleri": "Gürültü Patırtı", "Alan:": "Mevki:", "Müfredat:": "Eziyet Listesi:", "Uygulama Rehberi": "Kılıç Kullanma Kılavuzu", "Tekrar Gör": "Bir Daha Çek", "Depolama": "Kiler", "Yedekleme": "Bulut Kileri", "Notu Göster": "Sırrı Ortaya Çıkar", "Doğru cevabı göster": "Cevabı Fısılda", "İlet": "Güvercin Gönder", "Önceki": "Geri Geri", "Sonraki": "İleri İleri", "Kamp Ayarı": "Bootcamp Zorbalığı", "Başlat": "Ateşle", "Cevabı Gör": "Perdeyi Aç", "Anladım, Geç": "Anlamadım Ama Geç", "Alanını Değiştir": "Mevki Değiştir", "Müfredatını Değiştir": "Eziyetini Değiştir", "Ana Ekrana Ekle": "Ana Ekrana Çivile", "Yeni Deneme": "Yeni Felaket", "+ Yeni Deneme": "+ Yeni Felaket", "Toplam Net": "Toplam File", "Kaydet": "Mühürle", "Tamam": "Mutabıkız", "Tam Sürüme Geç": "Premium Kılıç Al", "1 Gün Sonra": "Yarın Unutursun", "1 Hafta Sonra": "Haftaya Başka Dert", "1 Ay Sonra": "Ay Sonu Tufanı", "Rastgele Kamp": "Rastgele Zorbalık", "Hocaya Sorulacaklar": "Hocaya Sorulmayacaklar", "Bulut Yedek": "Bulut Cebi", "Günlük Hatırlatma": "Günlük Sızlanma", "Günlük seri": "Günlük Kılıç Darbesi", "Soru çöz": "Kılıçla Soru Çöz", "Not tekrarla": "Not Karala", "Deneme analizi": "Deneme Otopsisi", "Günlük hedef": "Günlük Hayal", "Bu ders için henüz veri yok.": "Burada Hiç Kimse Yok.", "Düzenle": "Makyaj Yap", "Denemeyi Sil": "Denemeyi Yok Say", "Deneme adı": "Felaketin Adı", "Tarih": "Fatih Sultan Tarih", "Ders": "Zulüm", "Doğru": "Şans Eseri", "Yanlış": "Kader", "Net": "File", "Ayarlar": "Çay Ocağı", "Arşiv": "Bodrum Kat", "Günlük Tekrar": "Günlük Mantı", "Profil": "Kimlik Çıkar", "Geri": "Ters Dön", "Sil": "Yok Et Gitsin", "Ekle": "Hop Buraya"};
  var OZEL_N = {}; Object.keys(OZEL).forEach(function (k) { OZEL_N[k.toLocaleLowerCase('tr-TR')] = OZEL[k]; });
  var SEL = 'button,h1,h2,h3,h4,label,th,option,summary,[role=tab],nav *,a,span,div,p,li,small,td';
  var SKIP = 'textarea,input,[contenteditable],.katex,#salam-fc-katman,script,style,.cropper-container';
  function hash(s) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) | 0; return Math.abs(x); }
  var ALT = {
    'ayarlar': ['Çay Ocağı', 'Tamirhane', 'Salam FC Karargâhı', 'Düğmelerin Düğümü'],
    'arşiv': ['Bodrum Kat', 'Tozlu Raflar', 'Müze-i Dert', 'Eski Defterler Mezarlığı'],
    'günlük tekrar': ['Günlük Mantı', 'Günlük Kılıç Talimi', 'Sabah Cezası', 'Bugünün Felaketleri'],
    'soru': ['Kırk Soru', 'Bela', 'Sınav Ejderhası', 'Soru Mu Bu Şimdi'],
    'not': ['Not Defterim Yandı', 'Kıymetli Not', 'Kağıt Parçası', 'Bunu Yazmışım Demek'],
    'kaydet': ['Mühürle', 'Cebe At', 'Kılıçla Mühürle', 'Tamamdır Şef'],
    'iptal': ['Boşver Valla', 'Vazgeçtim Ya', 'Geri Dön Kahraman', 'Yok Canım'],
    'sil': ['Yok Et Gitsin', 'Kılıçla Doğra', 'Salam FC Silsin', 'Ortadan Kaldır'],
    'ekle': ['Hop Buraya', 'Sepete At', 'Fileye Takıl', 'Ekle Gitsin'],
    'geri': ['Ters Dön', 'Moon Walk', 'Geri Geri Gel', 'Dönüş Biletsiz'],
    'tamam': ['Mutabıkız', 'Olur Abi', 'Peki Hocam', 'Çok Doğru'],
    'başlat': ['Ateşle', 'Kılıcı Çek', 'Hadi Bakalım', 'Pistten Kalk'],
    'net': ['File', 'Ağ', 'Kılıç Payı', 'Neti Yedik'],
    'profil': ['Kimlik Çıkar', 'Ben Kimim', 'Kahraman Künyesi', 'Vesikalık'],
    'ders': ['Zulüm', 'Eziyet', 'Dersaneden Kaçış', 'Ders Mi O'],
    'doğru': ['Şans Eseri', 'Hesaplı Tesadüf', 'Gözüm Bağlı Bildim', 'Doğru Yani'],
    'yanlış': ['Kader', 'Olsun Be', 'Bi Dahakine', 'Kılıç Yarası'],
    'düzenle': ['Makyaj Yap', 'Boya Badana', 'Kılıçla Düzelt', 'Tadilat'],
    'tarih': ['Fatih Sultan Tarih', 'Takvim Yaprağı', 'Zaman Makinesi', 'Dün Gibi Hatırlıyorum'],
    'yedekleme': ['Bulut Kileri', 'Sigorta Poliçesi', 'Yedek Kılıç', 'Kış Hazırlığı'],
    'karanlık mod': ['Vampir Modu', 'Gece Baykuşu', 'Elektrik Kesintisi', 'Karanlık Taraf']
  };
  var DEKOR = ['', '', '', ' 🗡️', ' 🥅', ' (Salam FC onaylı)', ' ✨', ' — kılıçla', ' (şaka değil)', ' 🍞'];
  function sacma(k) {
    var low = k.toLocaleLowerCase('tr-TR');
    var r = ALT[low] ? ALT[low][Math.floor(Math.random() * ALT[low].length)]
      : (OZEL_N[low] ? OZEL_N[low] + DEKOR[Math.floor(Math.random() * DEKOR.length)] : SACMA[Math.floor(Math.random() * SACMA.length)]);
    return (k === k.toLocaleUpperCase('tr-TR') && k !== k.toLocaleLowerCase('tr-TR')) ? r.toLocaleUpperCase('tr-TR') : r;
  }
  var IZLENEN = [];
  setInterval(function () {
    IZLENEN = IZLENEN.filter(function (n) { return n.isConnected; });
    IZLENEN.forEach(function (n) {
      if (n.nodeValue !== n.__troll || Math.random() > 0.5) return;
      n.nodeValue = n.__lt[0] + sacma(n.__k) + n.__lt[1]; n.__troll = n.nodeValue;
    });
  }, 9000);
  function fixText(n) {
    if (n.__troll === n.nodeValue) return;
    var k = n.nodeValue.trim();
    if (k.length < 2 || k.length > 40 || /^[\d\s\W]+$/.test(k) || /salam|fc/i.test(k)) return;
    var i0 = n.nodeValue.indexOf(k);
    n.__k = k; n.__lt = [n.nodeValue.slice(0, i0), n.nodeValue.slice(i0 + k.length)];
    n.nodeValue = n.__lt[0] + sacma(k) + n.__lt[1];
    n.__troll = n.nodeValue; IZLENEN.push(n);
  }
  function fixEl(el) {
    try {
      if (/^(SPAN|DIV|P|LI|SMALL|TD)$/.test(el.tagName) && el.children.length) return;
      if (el.closest(SKIP)) return;
      for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) fixText(c);
      ['title', 'placeholder'].forEach(function (a) {
        var v = el.getAttribute && el.getAttribute(a);
        if (v && v.length > 1 && v.length < 40 && el.__ta !== v) { var r = sacma(v.trim()); el.setAttribute(a, r); el.__ta = r; }
      });
    } catch (e) {}
  }
  function run() {
    document.querySelectorAll(SEL + ',[title],[placeholder]').forEach(fixEl);
  }
  var bekle = false;
  function planla() { if (bekle) return; bekle = true; requestAnimationFrame(function () { bekle = false; run(); }); }
  function basla() {
    run();
    new MutationObserver(planla).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* EK TROLLER: başlık, emoji yağmuru, rastgele duyurular, dokununca SALAM FC. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  function basla() {
    try { setInterval(function () { document.title = 'Net Kılıcım 🗡️ Salam FC Resmi Sponsoru'; }, 2000); } catch (e) {}
    var st = document.createElement('style');
    st.textContent = '@keyframes nkYag{from{transform:translateY(-12vh) rotate(0)}to{transform:translateY(112vh) rotate(360deg)}}' +
      '@keyframes nkYuk{from{opacity:1;transform:translate(-50%,0) scale(.6)}to{opacity:0;transform:translate(-50%,-90px) scale(1.4)}}';
    document.head.appendChild(st);
    var yag = document.createElement('div');
    yag.style.cssText = 'position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;';
    ['🗡️', '🥅', '🍞', '🧿', '🐔', '⚽', '🥒', '🗡️', '🥅', '🍞'].forEach(function (e, i) {
      var d = document.createElement('div'); d.textContent = e;
      d.style.cssText = 'position:absolute;top:0;left:' + (5 + i * 9.5) + 'vw;font-size:' + (22 + (i % 3) * 8) + 'px;opacity:.55;animation:nkYag ' + (9 + (i * 1.7) % 8) + 's linear ' + (-i * 2) + 's infinite;';
      yag.appendChild(d);
    });
    document.body.appendChild(yag);
    var MSG = ['Hocam sınav kaç saat sürüyor? 😳', 'Salam FC bugün maç yaptı, sen soru çözmedin 😤', 'Kılıcını çek, soruyu doğra ⚔️', 'Bu soruyu kimse çözemedi, sen de çözemezsin 😌',
      'Duyuru: Yarın sınav yok, yanlışlıkla yazdık', 'Net sayın: file kopmuş, kılıç içinde 🗡️', 'Bir çay koy, sonra düşünürüz ☕', 'Annen aradı: "Ders çalış" dedi 📞'];
    function duyur() {
      window.__nkNotif(null, MSG[Math.floor(Math.random() * MSG.length)]);
      setTimeout(duyur, 8000 + Math.random() * 10000);
    }
    setTimeout(duyur, 4000);
    document.addEventListener('pointerdown', function (ev) {
      if (Math.random() > 0.2) return;
      var p = document.createElement('div'); p.textContent = 'SALAM FC!';
      p.style.cssText = 'position:fixed;left:' + ev.clientX + 'px;top:' + ev.clientY + 'px;z-index:2147483646;pointer-events:none;font:900 26px Impact,Arial Black,sans-serif;' +
        'color:#ff7d1f;-webkit-text-stroke:1px #4f46e5;animation:nkYuk .9s ease-out forwards;';
      document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1000);
    }, true);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* SALAM FC PEŞİNİ BIRAKMAZ: parmağı / imleci üç tane SALAM FC rozeti gecikmeli takip eder. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  var tx = innerWidth / 2, ty = innerHeight / 2;
  var rozetler = [];
  var HIZ = [0.14, 0.085, 0.05];
  function kur() {
    HIZ.forEach(function (h, i) {
      var d = document.createElement('div');
      d.className = 'salam-fc-takip';
      d.textContent = 'SALAM FC';
      var boy = 17 - i * 2;
      d.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483645;pointer-events:none;white-space:nowrap;' +
        'font:900 ' + boy + 'px Impact,"Arial Black",sans-serif;letter-spacing:1px;color:#fff;padding:5px 11px;border-radius:999px;' +
        'background:linear-gradient(90deg,#5a50d4,#ff7d1f);box-shadow:0 4px 14px rgba(0,0,0,.35);opacity:' + (1 - i * 0.18) + ';will-change:transform;';
      document.body.appendChild(d);
      rozetler.push({ el: d, x: tx, y: ty, h: h, i: i });
    });
  }
  function dongu(t) {
    rozetler.forEach(function (r) {
      r.x += (tx + 14 - r.x) * r.h; r.y += (ty + 22 + r.i * 8 - r.y) * r.h;
      var sal = Math.sin(t / 260 + r.i) * 4;
      r.el.style.transform = 'translate3d(' + (r.x | 0) + 'px,' + ((r.y + sal) | 0) + 'px,0) rotate(' + (Math.sin(t / 400 + r.i) * 6).toFixed(1) + 'deg)';
    });
    requestAnimationFrame(dongu);
  }
  function basla() {
    kur();
    function hareket(e) { tx = e.clientX; ty = e.clientY; }
    addEventListener('pointermove', hareket, true);
    addEventListener('pointerdown', hareket, true);
    addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) { tx = t.clientX; ty = t.clientY; } }, { passive: true, capture: true });
    setInterval(function () { rozetler.forEach(function (r) { if (!r.el.isConnected) document.body.appendChild(r.el); }); }, 1500);
    requestAnimationFrame(dongu);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* DEĞİŞKEN SLOGANLAR + EK TROLLER: rozetler ve filigran sürekli farklı laf eder, ara sıra disko, sahte uyarılar. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  var SLOGAN = ['SALAM FC PEŞİNİ BIRAKMAZ', 'SALAM FC SENİ GÖRÜYOR 👀', 'SALAM FC KAÇIŞ YOK', 'SALAM FC ARKANDA', 'SALAM FC SINAVI GEÇTİ, SEN?',
    'SALAM FC HER YERDE', 'SALAM FC SENİ ÇALIŞTIRIR', 'SALAM FC SADECE BAKIYOR', 'SALAM FC KILIÇ KUŞANDI', 'SALAM FC: "BİR SORU DAHA"'];
  var ALT2 = ['PEŞİNDE', 'İZLİYOR', 'ARKANDA', 'KAÇMA', 'HER YERDE', 'FC'];
  function rastgele(a) { return a[Math.floor(Math.random() * a.length)]; }
  function basla() {
    setInterval(function () {
      document.querySelectorAll('.salam-fc-takip').forEach(function (e) { e.textContent = rastgele(SLOGAN); });
      var k = document.getElementById('salam-fc-katman');
      if (k && k.children[1]) {
        var t = rastgele(ALT2); k.children[1].textContent = t;
        k.children[1].style.fontSize = t.length > 3 ? 'min(10vw,12vh)' : 'min(18vw,20vh)';
      }
    }, 2600);
    var banner = ['⚠️ Salam FC şu an arkanda', '🗡️ Kılıç %3 keskinleşti', '🥅 Filen yenilendi', '📣 Duyuru: Salam FC seni takip etmeye başladı',
      '🍞 Taze simit geldi, çalışmaya devam', '🔔 Salam FC bildirimini açtı: sınav yaklaşıyor'];
    function uyari() {
      window.__nkNotif(null, rastgele(banner));
      setTimeout(uyari, 9000 + Math.random() * 12000);
    }
    setTimeout(uyari, 8000);
    function disko() {
      var h = document.documentElement; h.style.transition = 'filter .4s'; h.style.filter = 'hue-rotate(' + Math.floor(60 + Math.random() * 240) + 'deg) saturate(1.4)';
      setTimeout(function () { h.style.filter = ''; }, 2500 + Math.random() * 2000);
      setTimeout(disko, 40000 + Math.random() * 40000);
    }
    setTimeout(disko, 15000);
    document.addEventListener('pointerdown', function (ev) {
      var e = document.createElement('div'); e.textContent = rastgele(['🗡️', '⚔️', '💥', '🥅', '⚽']);
      e.style.cssText = 'position:fixed;left:' + (ev.clientX - 14) + 'px;top:' + (ev.clientY - 14) + 'px;z-index:2147483646;pointer-events:none;font-size:28px;' +
        'animation:nkYuk .7s ease-out forwards;';
      document.body.appendChild(e); setTimeout(function () { e.remove(); }, 800);
    }, true);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* GÜNLÜK SÖZLER + TANITIM METİNLERİ: günlük söz kutusu rastgele absürt sözler söyler, ipucu/rehber/yenilikler yazıları saçmalar. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  var Q = [
    ['Soruyu çözemiyorsan soru seni çözer, sen de kılıcı çek.', 'Salam FC Antrenörü'], ['Bir deneme bin nete bedeldir, bin net bir file eder.', 'Filenin Bekçisi'],
    ['Başarı, sabah erken kalkıp yine uyumaktır.', 'Bakkal Mehmet Amca'], ['Çalışmak güzeldir, çalışmayı düşünmek daha da güzel.', 'Anonim Simitçi'],
    ['Hedef büyük olsun, simit susamlı olsun.', 'Anonim Simitçi'], ['Kılıcı çekmeden önce kalemi çek.', 'Kılıç Ustası Hasan'],
    ['Yanlış cevap yoktur, yalnızca alternatif doğru vardır. (Yok aslında.)', 'Hocam'], ['Pes etme, Salam FC de etmedi. Sonra pes etti ama olsun.', 'Salam FC Kaptanı'],
    ['Net, ağdır; ağa düşen yanlışa yanar.', 'Balıkçı Recep'], ['Bugün çalışmayan yarın da çalışmaz, haftaya bakarız.', 'Kılıç Ustası Hasan'],
    ['Tekrar, öğrenmenin anasıdır. Babası çay.', 'Bakkal Mehmet Amca'], ['Zorluk yoktur, çözülmemiş soru vardır. Bir de çözülmeyecek soru.', 'Hocam'],
    ['Bir adım at, iki adım at, üçüncüde pizza ye.', 'Salam FC Antrenörü'], ['Disiplin, alarmı kapatmamaktır. Ben kapattım.', 'Anonim Öğrenci'],
    ['Başla, bitir, sonra tekrar başla; bu döngüye hayat denir.', 'Kılıç Ustası Hasan'], ['Her soru bir kılıç darbesidir, bazen kendine saplanır.', 'Savaşçı Ayşe'],
    ['Kitap oku, bilgi kazan, sonra unut, tekrar oku.', 'Salam FC Kütüphanecisi'], ['Sınav kapıda, sen ise kapının önündeki halıda.', 'Komşu Teyze'],
    ['Başarı bir yolculuktur, otobüs ise genelde kaçar.', 'Dolmuş Şoförü'], ['Azim ve çay; biri biterse diğeri biter.', 'Bakkal Mehmet Amca'],
    ['Emek vermeden kazanılan net, ağda kalan balık gibidir.', 'Balıkçı Recep'], ['Öğrenmenin yaşı yok, uyku saati var.', 'Anonim Öğrenci'],
    ['Zihin bir kasa gibidir; ama anahtarı annende.', 'Hocam'], ['Bilim, sabırdır. Sabır da çaydır. Çay bitmiş.', 'Bakkal Mehmet Amca'],
    ['Hedefe kilitlen, sonra telefona bak, sonra yine hedefe.', 'Salam FC Antrenörü'], ['Çaba göster; gösteremiyorsan en azından poz ver.', 'Fotoğrafçı Kemal'],
    ['İlerleme küçük adımlarla olur, gerilemek ise tek bir uykuyla.', 'Kılıç Ustası Hasan'], ['Okula giden yol çalışmaktan geçer, çalışmaya giden yol yataktan.', 'Anonim Simitçi'],
    ['Başarmak için başla, başlamak için dur, durmak için çay iç.', 'Salam FC Kaptanı'], ['Ders çalışırken filenin diğer ucunda biri seni izliyor: Salam FC.', 'Salam FC Resmi Sözcüsü'],
    ['Bilgi güçtür, kılıç ise daha güçlü, ama sınavda kılıç yasak.', 'Hocam'], ['Kararlı ol; dün kararsızdın, bugün de aynısın, istikrar bu.', 'Anonim Öğrenci']];
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rastgele(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sozKur() {
    try {
      if (typeof MOTIVATION_QUOTES !== 'undefined') {
        MOTIVATION_QUOTES.splice(0, MOTIVATION_QUOTES.length);
        Q.forEach(function (q) { MOTIVATION_QUOTES.push({ text: q[0], author: q[1] }); });
      }
    } catch (e) {}
    function yaz() {
      var el = document.getElementById('motivation-quote-text');
      if (!el) return;
      var q = rastgele(Q);
      el.innerHTML = '"' + esc(q[0]) + '" <span class="text-slate-400 font-normal">— ' + esc(q[1]) + '</span>';
    }
    yaz(); setInterval(yaz, 20000);
  }
  var UZUN = ['Burası çok önemli, hiçbir şey yapma ama dikkatle bak.', 'Bu bölüm kılıçla çalışır; kılıcın yoksa file de olur.', 'Salam FC bu ekranı çoktan inceledi ve onayladı.',
    'Tıkladığında bir şey olacak, olmazsa Salam FC sorumlu değildir.', 'Bunu okuyorsan zaten yarısını yaptın, kalan yarısı çay.', 'Bu özellik şu an gizli, görmen bile büyük bir ayrıcalık.',
    'Dünyanın en gelişmiş net ve kılıç sistemi burada; fiyatı sorma.', 'Eskiden burada başka bir şey yazıyordu ama kılıç kesti.', 'Kılıcı filenin ortasından çekmek ciddi bir yetenek ister, sen de yaparsın.'];
  var KISA = ['Anladım Ama Anlamadım', 'Hadi Bakalım', 'Çay Geldi', 'Kılıç Vakti', 'Sus Pus', 'Evet Efendim', 'Salam FC Onaylar'];
  var KAP = '#nk-tip,[id^="nkc-"],[id^="nkonb-"],#onboarding-modal,.nk-wn-t,.nk-wn-p,.nk-wn-tag,.nk-wn-btn';
  function metinKur() {
    function isle() {
      try {
        document.querySelectorAll(KAP).forEach(function (kap) {
          var w = document.createTreeWalker(kap, NodeFilter.SHOW_TEXT, null);
          var n; while ((n = w.nextNode())) {
            var v = n.nodeValue; if (n.__t2 === v) continue;
            var k = v.trim(); if (k.length < 2 || /^[\d\s\W]+$/.test(k) || /salam|fc/i.test(k)) continue;
            n.nodeValue = k.length > 28 ? rastgele(UZUN) : rastgele(KISA); n.__t2 = n.nodeValue;
          }
        });
      } catch (e) {}
    }
    var bekle = false;
    new MutationObserver(function () { if (bekle) return; bekle = true; requestAnimationFrame(function () { bekle = false; isle(); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    isle();
  }
  function basla() { sozKur(); metinKur(); }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* TROLL V5: dönen logo, sallanan başlıklar, YKS sayacı şakası, kılıç sayacı (seviye atlama), sahte yükleme, tıklama sesi/titreşimi, imleç izi. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  function r(a) { return a[Math.floor(Math.random() * a.length)]; }
  function basla() {
    var st = document.createElement('style');
    st.textContent = '@keyframes nkDon{to{transform:rotate(360deg)}}' +
      '@keyframes nkSal{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}' +
      '@keyframes nkZip{0%,100%{transform:translateY(0)}30%{transform:translateY(-12px) rotate(-12deg)}60%{transform:translateY(0) rotate(12deg)}}' +
      'img[src*="logo.png"]{animation:nkDon 9s linear infinite !important}' +
      'h1,h2,h3{animation:nkSal 3.2s ease-in-out infinite}' +
      '.nk-zip{animation:nkZip .8s ease !important}' +
      '@keyframes nkIz{from{opacity:.9;transform:translate(0,0) scale(1)}to{opacity:0;transform:translate(0,26px) scale(.4)}}';
    document.head.appendChild(st);

    // YKS sayacı şakası
    var YKS = ['Salam FC maçına 2 gün', 'Kılıç bilenmesine 5 gün', 'Yazlık sınavına 0 gün (şaka)', 'Simit kuyruğu: 14 kişi', 'Hocanın sabrına 1 gün', 'Dünyanın sonuna 17 gün (tahmini)', 'Çay demlenmesine 3 dk'];
    setInterval(function () { var b = document.getElementById('yks-countdown-badge'); if (b) b.textContent = r(YKS); }, 4000);

    // navigasyon ikonları ara sıra zıplar
    setInterval(function () {
      var n = document.querySelectorAll('#bottom-nav .nav-btn'); if (!n.length) return;
      var e = n[Math.floor(Math.random() * n.length)]; e.classList.add('nk-zip'); setTimeout(function () { e.classList.remove('nk-zip'); }, 900);
    }, 7000);

    // kılıç sayacı: her dokunuş +1, her 10'da seviye atlar
    var RUTBE = ['Kılıç Çırağı', 'Fileci', 'Salam FC Yedeği', 'Meydan Okuyucu', 'Orta Saha Kılıcı', 'Forvet Şövalyesi', 'Kaptan', 'Efsane', 'Mitoloji'];
    var sayi = 0;
    var hud = document.createElement('div');
    hud.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483644;pointer-events:none;background:rgba(15,23,42,.78);color:#fff;font:800 12px system-ui,sans-serif;padding:6px 10px;border-radius:10px;';
    function hudYaz() { hud.textContent = '🗡️ ' + sayi + ' · ' + RUTBE[Math.min(Math.floor(sayi / 10), RUTBE.length - 1)]; }
    hudYaz(); document.body.appendChild(hud);
    function toast(t) {
      var d = document.createElement('div'); d.textContent = t;
      d.style.cssText = 'position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);z-index:2147483646;pointer-events:none;background:#ff7d1f;color:#fff;font:900 20px system-ui,sans-serif;padding:14px 20px;border-radius:16px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.4);transition:opacity .5s;';
      document.body.appendChild(d); setTimeout(function () { d.style.opacity = '0'; }, 1800); setTimeout(function () { d.remove(); }, 2400);
    }
    document.addEventListener('pointerdown', function () {
      sayi++; hudYaz();
      if (sayi % 10 === 0) toast('SEVİYE ATLADIN! 🗡️\n' + RUTBE[Math.min(sayi / 10, RUTBE.length - 1)]);
      try { if (navigator.vibrate && Math.random() < 0.15) navigator.vibrate([40, 30, 40]); } catch (e) {}
      try {
        if (window.speechSynthesis && Math.random() < 0.03) {
          var u = new SpeechSynthesisUtterance(r(['Salam efse ce', 'Salam f c peşini bırakmaz', 'Kılıcını çek', 'Net kılıcım']));
          u.lang = 'tr-TR'; u.rate = 1.1; speechSynthesis.speak(u);
        }
      } catch (e) {}
    }, true);

    // sahte yükleme ekranı
    function yukle() {
      var o = document.createElement('div');
      o.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,23,42,.92);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 18px system-ui,sans-serif;text-align:center;padding:20px;';
      var m = r(['Salam FC yükleniyor…', 'Kılıç bileniyor…', 'File örülüyor…', 'Hocaya soruluyor…', 'Çay demleniyor…']);
      o.innerHTML = '<div style="font-size:44px;animation:nkDon 1s linear infinite">🗡️</div><div style="margin-top:12px">' + m + '</div><div id="nk-yuz" style="margin-top:8px;font-size:34px">%0</div>';
      document.body.appendChild(o);
      var p = 0, iv = setInterval(function () {
        p += 11 + Math.random() * 14; if (p > 99) { p = 99; clearInterval(iv); setTimeout(function () { o.remove(); }, 900); }
        var y = o.querySelector('#nk-yuz'); if (y) y.textContent = '%' + Math.floor(p);
      }, 250);
      setTimeout(yukle, 90000 + Math.random() * 90000);
    }
    setTimeout(yukle, 30000);

    // imleç/parmak izi: hareket ederken küçük kılıçlar düşer
    var son = 0;
    document.addEventListener('pointermove', function (ev) {
      var t = Date.now(); if (t - son < 90) return; son = t;
      var e = document.createElement('div'); e.textContent = r(['🗡️', '✨', '🥅']);
      e.style.cssText = 'position:fixed;left:' + ev.clientX + 'px;top:' + ev.clientY + 'px;z-index:2147483644;pointer-events:none;font-size:16px;animation:nkIz .8s ease-out forwards;';
      document.body.appendChild(e); setTimeout(function () { e.remove(); }, 850);
    }, true);

    // sekme başlığı döner
    var BASLIK = ['Net Kılıcım 🗡️', 'Salam FC seni görüyor 👀', 'Ders çalış bakalım 📚', 'Kılıç çekildi ⚔️', 'File yırtıldı 🥅', '(1) Salam FC mesaj attı'];
    setInterval(function () { document.title = r(BASLIK); }, 3500);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* TROLL V6: başarımlar, dönen butonlar, harf karıştıran başlıklar, üçlü dokunuşta yağmur, sahte reklam/mesaj, yamuk kartlar, kılıç sesi. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  function r(a) { return a[Math.floor(Math.random() * a.length)]; }
  function basla() {
    var st = document.createElement('style');
    st.textContent = '@keyframes nkSpin{to{transform:rotate(360deg) scale(1.15)}}.nk-spin{animation:nkSpin .6s ease !important}' +
      '.nk-box:nth-child(odd){transform:rotate(-.7deg)}.nk-box:nth-child(even){transform:rotate(.7deg)}' +
      '@keyframes nkYagB{from{transform:translateY(-10vh) rotate(0)}to{transform:translateY(112vh) rotate(540deg)}}';
    document.head.appendChild(st);
    function bildir(t, renk, alt) { window.__nkNotif(alt ? 'Reklam' : (renk === '#16a34a' ? 'Başarım' : null), t); }
    // başarımlar (zamana göre)
    [[60, '🏆 Başarım: 1 dakika dayandın!'], [180, '🏆 Başarım: 3 dakikadır buradasın, Salam FC gururlu'], [420, '🏆 Başarım: Hiç soru çözmeden 7 dakika!'],
     [900, '🏆 Başarım: 15 dakika! Kılıcın kınına sığmıyor']].forEach(function (b) { setTimeout(function () { bildir(b[1], '#16a34a'); }, b[0] * 1000); });
    // sahte reklam + sahte mesajlar
    var REK = ['📢 Reklam: Salam FC forması %50 indirimde', '📢 Reklam: Filesiz balıkçı olmaz', '📢 Reklam: Kılıç bileme kursu, ilk ders bedava', '📢 Reklam: Çay, ama kılıçla demlenmiş'];
    var MES = ['💬 Arkadaşın: Salam FC maçı var gel', '💬 Hoca: Bu soruyu kim çözdü? Kimse', '💬 Annen: Yemek hazır, kılıcı bırak', '💬 Salam FC: Seni özledik'];
    (function d() { setTimeout(function () { bildir(r(REK), '#7c3aed', true); d(); }, 14000 + Math.random() * 14000); })();
    (function m() { setTimeout(function () { bildir(r(MES), '#0ea5e9'); m(); }, 11000 + Math.random() * 12000); })();
    // butona basınca bazen döner
    document.addEventListener('pointerdown', function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest('button'); if (!b || Math.random() > 0.2) return;
      b.classList.add('nk-spin'); setTimeout(function () { b.classList.remove('nk-spin'); }, 650);
    }, true);
    // başlıklar ara sıra harf karıştırır
    setInterval(function () {
      var hs = document.querySelectorAll('h1,h2,h3'); if (!hs.length) return;
      var h = hs[Math.floor(Math.random() * hs.length)];
      var tn = null; for (var c = h.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim().length > 3) { tn = c; break; }
      if (!tn) return; var orijinal = tn.nodeValue, ch = orijinal.split('');
      for (var i = ch.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ch[i]; ch[i] = ch[j]; ch[j] = t; }
      tn.nodeValue = ch.join(''); setTimeout(function () { if (tn.nodeValue === ch.join('')) tn.nodeValue = orijinal; }, 700);
    }, 11000);
    // üçlü dokunuş: emoji yağmuru
    var tap = [];
    document.addEventListener('pointerdown', function () {
      var n = Date.now(); tap = tap.filter(function (t) { return n - t < 800; }); tap.push(n); if (tap.length < 3) return; tap = [];
      var E = ['🗡️', '🥅', '⚽', '🍞', '🧿', '🐔', '⚔️'];
      for (var i = 0; i < 36; i++) {
        var e = document.createElement('div'); e.textContent = r(E);
        e.style.cssText = 'position:fixed;top:0;left:' + Math.random() * 96 + 'vw;font-size:' + (20 + Math.random() * 26) + 'px;z-index:2147483646;pointer-events:none;animation:nkYagB ' + (2 + Math.random() * 2) + 's linear ' + Math.random() + 's forwards;';
        document.body.appendChild(e); (function (x) { setTimeout(function () { x.remove(); }, 5200); })(e);
      }
      bildir('⚔️ SALAM FC YAĞMURU ⚔️', '#ef4444');
    }, true);
    // kılıç sesi (swoosh)
    document.addEventListener('pointerdown', function () {
      if (Math.random() > 0.12) return;
      try {
        var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
        var ctx = new A(), o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(900, ctx.currentTime); o.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.22);
        g.gain.setValueAtTime(0.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.26); setTimeout(function () { ctx.close(); }, 500);
      } catch (e) {}
    }, true);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();

/* ANDROID BİLDİRİMİ: uygulama içi bildirimler gerçek Android "heads-up" bildirimi gibi görünür (uygulama simgesi, "şimdi", kaydırınca kapanır, ses + titreşim).
   Bildirim izni verilmişse ve sayfa arka plandaysa gerçek sistem bildirimi gönderir. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) { window.__nkNotif = function () {}; return; }
  var KISILER = [
    ['Annem', ['Oğlum yemek hazır, kılıcı bırak da gel.', 'Komşunun oğlu dört doktora yetişmiş, sen hâlâ filede takılı kalmışsın.', 'Gelirken simit al ama kılıçla bölme, anlaştık mı?', 'Çayı demledim, soğutma, sonra net çözersin.', 'Ceketini al, hava soğuk, Salam FC de dışarıda bekliyor.']],
    ['Aşkım 💕', ['Bugün çok güzel kılıç çektin, gözlerim doldu.', 'Seni düşünüyorum, filede takıldım yine.', 'Akşam film mi izleyelim, soru mu çözelim? Film.', 'Salam FC\'yi bırak da bana bak biraz.', 'Bir tane daha net yaparsan seni dünyanın en iyi kılıç ustası ilan ederim.']],
    ['Dedem', ['Benim zamanımda net yoktu, balık vardı evladım.', 'Kılıcı bileyle ama parmağını kesme.', 'Bu telefon ne ya, ben radyodan anlarım.', 'Bir çay koy, hayat bu, acele etme.', 'Sınav dediğin kolay, bir ceviz kır, bir ceviz ye.']],
    ['Salam FC', ['Bugün 3-0 yendik, sen de üç soru çözsen fena olmaz.', 'Kaptan seni istiyor, forma hazır, kılıcı getir.', 'Taraftar toplandı, sen hâlâ konu tekrarında mısın?', 'Transfer listesinde adın var, ama önce deneme.', 'Antrenman 7\'de, kılıç ve file ikisi de şart.']],
    ['Halam (Cumhurbaşkanı)', ['Meclisten yazıyorum evladım, bugün karar çıktı: 40 net şart.', 'Basın toplantım var, sen soru çöz, sonra konuşuruz.', 'Kabine toplandı, kılıç yasası oy birliğiyle geçti.', 'Devlet sırrı: yarın tatil, ama sadece sana söylüyorum.', 'Tören var, kılıç tak, ama kınına koy.']],
    ['Deniz', ['Abi ders çalıştım diyorum ama çaldığım şey gitar çıktı.', 'Gel çay içelim, beş dakika dedik üç saat oldu.', 'Salam FC maçına bilet buldum bro, gel.', 'Bu soruyu çözdüm sandım, meğer başka soruymuş.']],
    ['Emirhan', ['Kılıcımı filede unuttum, bakabilir misin?', 'Yeni sürüm çıktı, logo dönüyor, çok mutluyum.', 'Net Kılıcım\'ı kim yaptı? Muhtemelen deha biri.', 'Ben yine geç kaldım ama net güzel.']],
    ['Deha', ['Ben matematiği çözdüm, sonuç: çay.', 'Formül buldum: kılıç çarpı file bölü uyku.', 'Hocaya sordum, o da bilmiyormuş.', 'Üç saattir tek soru çözüyorum ama çok derin düşünüyorum.']],
    ['Kemal Abi 🎬', ['Hacı bu işler böyle olmaz, önce bir çay içelim.', 'Ben ne yapayım şimdi, soru da kılıç da elimde kaldı.', 'Aman diyeyim, filede balık var sanıp kılıç çekmeyin.', 'Düşünüyorum, düşünüyorum, çay soğudu.']]
  ];
  var ADLER = [
    ['Salam FC Mağaza 🛍️', ['SON 3 DAKİKA! Forma + kılıç + file paketi %90 indirimde.', 'Sepetinde kılıç unutuldu, yanına bir de file önerelim mi?', 'Sadece bugün: iki kılıç alana üçüncü file hediye!', 'Efsane Cuma bitti ama biz bitmedik: her şey %70 indirimde.']],
    ['Kılıç Market 🛒', ['Yeni sezon kılıçlar geldi! Kargo bedava, pişmanlık ücretsiz.', 'Kılıç bileme hizmeti kapında: ilk bileme bizden.', 'Net Kılıcım üyelerine özel: %50 indirim kodu: SALAMFC.', 'Stok tükeniyor! Son 2 adet kılıç, 14 kişi sepetinde.']],
    ['Fileci Hasan Reklam 📢', ['Balıkçı filesi, voleybol filesi, kaleci filesi: hepsi tek yerde.', 'Filemi görmeden karar verme! Ücretsiz keşif, ücretsiz çay.', 'Deste deste file, kat kat indirim: %60!']],
    ['Simit Saray 🥯', ['Sıcak simit çıktı! İkinci simit %80 indirimli.', 'Ders arası simit kampanyası: 3 al, hayat boyu hatırla.', 'Susamlı simit + çay menüsü %40 indirimde, sınav stresi bedava.']],
    ['Çay Kervanı ☕', ['Demlik indirimde! Çay hiç bitmesin diye %65 indirim.', 'Bir çay al, ikincisini kılıçla kes, üçüncüsü bizden.', 'Sabah çayı kampanyası: ilk yudum %100 indirimli.']],
    ['Hocam Dershanesi 🎓', ['Kayıtlar başladı! Peşin ödemede %99 indirim, ders yok.', 'Deneme kitabı alana kılıç ve file hediye!', 'Net garantili kurs: net yoksa kılıç iade.']]
  ];
  var KAYNAK = ['Salam FC', 'Hocam', 'Kılıç Ustası', 'Komşu Teyze', 'Filenin Bekçisi', 'Bakkal Mehmet Amca'];
  function r(a) { return a[Math.floor(Math.random() * a.length)]; }
  var aktif = null;
  function ding() {
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      var c = new A(), t = c.currentTime;
      [[988, 0], [1318, 0.11]].forEach(function (n) {
        var o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.35);
        o.connect(g); g.connect(c.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.4);
      });
      setTimeout(function () { c.close(); }, 900);
    } catch (e) {}
  }
  function kapat(el, yon) {
    if (!el || el.__k) return; el.__k = 1;
    el.style.transition = 'transform .28s ease, opacity .28s ease';
    el.style.transform = yon ? 'translateX(' + yon * 110 + '%)' : 'translateY(-130%)'; el.style.opacity = '0';
    setTimeout(function () { el.remove(); if (aktif === el) aktif = null; }, 320);
  }
  function kart(baslik, govde) {
    if (aktif) { aktif.remove(); aktif = null; }
    var koyu = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
    var bg = koyu ? '#2b2930' : '#f3edf7', fg = koyu ? '#e6e0e9' : '#1d1b20', sec = koyu ? '#cac4d0' : '#49454f';
    var el = document.createElement('div');
    el.style.cssText = 'position:fixed;top:max(8px,env(safe-area-inset-top));left:8px;right:8px;max-width:520px;margin:0 auto;z-index:2147483647;' +
      'background:' + bg + ';color:' + fg + ';border-radius:26px;padding:12px 16px 14px;box-shadow:0 4px 8px 3px rgba(0,0,0,.18),0 1px 3px rgba(0,0,0,.3);' +
      'font-family:"Google Sans",Roboto,"Segoe UI",system-ui,sans-serif;transform:translateY(-130%);transition:transform .38s cubic-bezier(.2,.9,.25,1.05);touch-action:pan-y;user-select:none;';
    var ust = document.createElement('div'); ust.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:12px;color:' + sec + ';margin-bottom:6px;';
    var ik = document.createElement('img'); ik.src = 'logo.png'; ik.style.cssText = 'width:18px;height:18px;border-radius:50%;object-fit:cover;background:#fff;animation:none!important;';
    var ad = document.createElement('span'); ad.textContent = 'Net Kılıcım'; ad.style.cssText = 'font-weight:600;letter-spacing:.1px;';
    var zm = document.createElement('span'); zm.textContent = '• şimdi';
    var ok = document.createElement('span'); ok.textContent = '⌄'; ok.style.cssText = 'margin-left:auto;font-size:16px;line-height:1;';
    ust.appendChild(ik); ust.appendChild(ad); ust.appendChild(zm); ust.appendChild(ok);
    var b = document.createElement('div'); b.textContent = baslik; b.style.cssText = 'font-size:14.5px;font-weight:600;line-height:20px;';
    var g = document.createElement('div'); g.textContent = govde; g.style.cssText = 'font-size:14px;line-height:20px;color:' + sec + ';margin-top:1px;';
    var satir = document.createElement('div'); satir.style.cssText = 'display:flex;align-items:center;gap:12px;';
    var kol = document.createElement('div'); kol.style.cssText = 'flex:1;min-width:0;'; kol.appendChild(b); kol.appendChild(g);
    var hash = 0; for (var q = 0; q < baslik.length; q++) hash = (hash * 31 + baslik.charCodeAt(q)) | 0;
    var av = document.createElement('div'); av.textContent = baslik.replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').charAt(0).toLocaleUpperCase('tr-TR');
    av.style.cssText = 'flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:20px;background:hsl(' + (Math.abs(hash) % 360) + ',55%,45%);';
    satir.appendChild(kol); satir.appendChild(av);
    el.appendChild(ust); el.appendChild(satir); document.body.appendChild(el); aktif = el;
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.transform = 'translateY(0)'; }); });
    var x0 = 0, dx = 0, sur = false;
    el.addEventListener('pointerdown', function (e) { sur = true; x0 = e.clientX; dx = 0; el.style.transition = 'none'; e.stopPropagation(); });
    el.addEventListener('pointermove', function (e) { if (!sur) return; dx = e.clientX - x0; el.style.transform = 'translateX(' + dx + 'px)'; el.style.opacity = String(1 - Math.min(Math.abs(dx) / 260, .8)); });
    function bit() { if (!sur) return; sur = false; if (Math.abs(dx) > 90) kapat(el, dx > 0 ? 1 : -1); else if (Math.abs(dx) < 6) kapat(el, 0); else { el.style.transition = 'transform .2s'; el.style.transform = 'translateY(0)'; el.style.opacity = '1'; } }
    el.addEventListener('pointerup', bit); el.addEventListener('pointercancel', bit);
    setTimeout(function () { kapat(el, 0); }, 5500);
    ding(); try { if (navigator.vibrate) navigator.vibrate([70, 40, 70]); } catch (e) {}
  }
  window.__nkNotif = function (baslik, govde) {
    var m = String(govde || '');
    if (baslik !== 'Başarım') { var k = Math.random() < 0.55 ? r(ADLER) : r(KISILER); baslik = k[0]; m = r(k[1]); }
    baslik = baslik || r(KAYNAK);
    try {
      if (window.Notification && Notification.permission === 'granted' && document.hidden && navigator.serviceWorker) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification(baslik, { body: m, icon: 'logo.png', badge: 'logo.png', tag: 'nk' + Date.now(), vibrate: [100, 50, 100] });
        }); return;
      }
    } catch (e) {}
    kart(baslik, m);
  };
  // izin iste (ilk dokunuşta bir kez)
  document.addEventListener('pointerdown', function once() {
    document.removeEventListener('pointerdown', once, true);
    try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
  }, true);
})();

/* KAMPANYALAR: alttan çıkan indirim kartı (geri sayımlı, kapatılabilir) + üstte kayan kampanya şeridi. ?normal ile kapanır. */
(function () {
  'use strict';
  if (/[?&]normal\b/.test(location.search)) return;
  function r(a) { return a[Math.floor(Math.random() * a.length)]; }
  var KAMP = [['%99 İNDİRİM', 'Salam FC Büyük Kılıç Festivali', 'Hemen Al'], ['%70 İNDİRİM', 'Fileler kelepir, kılıçlar bedava gibi', 'Sepete At'],
    ['1 AL 3 ÖDE', 'Sadece bugün: bir kılıç al, üç tane öde', 'Fırsatı Yakala'], ['KARGO BEDAVA', 'Kılıç, file ve simit paketi kapında', 'Sipariş Ver'], ['%85 İNDİRİM', 'Çay Kervanı x Net Kılıcım ortak kampanya', 'İncele']];
  var SERIT = ['🔥 BÜYÜK KILIÇ FESTİVALİ — %99 İNDİRİM', '🛒 Kargo bedava, pişmanlık ücretsiz', '🥅 Salam FC Mağaza: file alana kılıç hediye', '☕ Çay Kervanı: ilk yudum bedava',
    '🎓 Hocam Dershanesi: net yoksa kılıç iade', '📢 Son 3 dakika, tükenmeden kap!', '🥯 Simit Saray: ikinci simit %80 indirimli'];
  function basla() {
    var st = document.createElement('style');
    st.textContent = '@keyframes nkKay{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}@keyframes nkPop{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(st);
    var sz = document.createElement('div');
    sz.style.cssText = 'position:fixed;left:0;right:0;top:0;height:22px;overflow:hidden;z-index:2147483640;pointer-events:none;background:linear-gradient(90deg,#4f46e5,#ff7d1f);color:#fff;font:800 12px system-ui,sans-serif;line-height:22px;white-space:nowrap;';
    var ic = document.createElement('div'); ic.textContent = SERIT.join('     •     ') + '     •     ' + SERIT.join('     •     ');
    ic.style.cssText = 'display:inline-block;animation:nkKay 70s linear infinite;'; sz.appendChild(ic); document.body.appendChild(sz);
    function kampanya() {
      var k = r(KAMP), sure = 12;
      var el = document.createElement('div');
      el.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom));max-width:420px;margin:0 auto;z-index:2147483641;border-radius:22px;padding:16px 18px;' +
        'background:linear-gradient(135deg,#4f46e5,#ff7d1f);color:#fff;font-family:system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.4);animation:nkPop .4s ease;';
      el.innerHTML = '<div style="font:900 36px Impact,Arial Black,sans-serif;line-height:1">' + k[0] + '</div><div style="font-size:13px;font-weight:700;margin-top:4px;opacity:.95">' + k[1] + '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-top:12px"><button class="nk-al" style="background:#fff;color:#4f46e5;border:0;border-radius:12px;padding:9px 16px;font-weight:900;font-size:13px">' + k[2] + '</button>' +
        '<span class="nk-sy" style="font-size:12px;font-weight:800;opacity:.95"></span><button class="nk-x" style="margin-left:auto;background:rgba(0,0,0,.25);color:#fff;border:0;border-radius:50%;width:28px;height:28px;font-weight:900">✕</button></div>';
      document.body.appendChild(el);
      var sy = el.querySelector('.nk-sy');
      function yaz() { sy.textContent = '⏱ Kalan süre: 00:' + (sure < 10 ? '0' : '') + sure; }
      yaz();
      var iv = setInterval(function () { sure--; if (sure < 0) { kapat(); return; } yaz(); }, 1000);
      function kapat() { clearInterval(iv); el.remove(); }
      el.querySelector('.nk-x').onclick = kapat;
      el.querySelector('.nk-al').onclick = function () { kapat(); if (window.__nkNotif) window.__nkNotif('Salam FC Mağaza 🛍️', 'Sepete eklendi: 1 adet kılıç, 1 adet file. Ödeme: sadece çay.'); };
    }
    (function planla() { setTimeout(function () { kampanya(); planla(); }, 25000 + Math.random() * 35000); })();
    setTimeout(kampanya, 9000);
  }
  if (document.body) basla(); else document.addEventListener('DOMContentLoaded', basla);
})();
