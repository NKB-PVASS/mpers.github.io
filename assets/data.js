/* =========================================================
   РЦШ ПВАСС — структурные данные контента (не зависят от языка;
   языковые тексты — в i18n.js по ключам)
   ========================================================= */

/* --- 11 филиалов: id, отрасль, телефон, почта, маркеры на карте --- */
window.BRANCHES = [
  { id:'atr', kind:'oil',  tel:'+7 (7122) 39-60-72',  email:'atr@centrspas.kz', mk:['atr'] },
  { id:'akt', kind:'oil',  tel:'+7 (7132) 41-91-57',  email:'akt@centrspas.kz', mk:['akt'] },
  { id:'man', kind:'oil',  tel:'+7 (7292) 21-14-27',  email:'man@centrspas.kz', mk:['man'] },
  { id:'kzl', kind:'oil',  tel:'+7 (7242) 70-14-01',  email:'kzl@centrspas.kz', mk:['kzl'] },
  { id:'zkf', kind:'oil',  tel:'+7 (7112) 21-50-90',  email:'zkf@centrspas.kz', mk:['zkf'] },
  { id:'ukf', kind:'mine', tel:'+7 (7262) 45-72-73',  email:'ukf@centrspas.kz', mk:['ukf'] },
  { id:'skf', kind:'mine', tel:'+7 (7133) 62-11-48',  email:'skf@centrspas.kz', mk:['skf'] },
  { id:'akm', kind:'mine', tel:'+7 (71645) 6-65-59',  email:'akm@centrspas.kz', mk:['akm'] },
  { id:'vkf', kind:'mine', tel:'+7 (7232) 50-53-02',  email:'vkf@centrspas.kz', mk:['vkf'] },
  { id:'pav', kind:'coal', tel:'+7 (7187) 27-86-40',  email:'pav@centrspas.kz', mk:['pav'] },
  { id:'krg', kind:'coal', tel:'+7 (7212) 49-95-13',  email:'krg@centrspas.kz', mk:['krg'] }
];

/* --- документы: файл + ключ перевода --- */
window.DOCS = [
  { img:'docs/sert_00.jpg', key:'docs.d0' },
  { img:'docs/sert_01.jpg', key:'docs.d1' },
  { img:'docs/sert_02.jpg', key:'docs.d2' },
  { img:'docs/sert_04.jpg', key:'docs.d4' },
  { img:'docs/sert_05.jpg', key:'docs.d5' },
  { img:'docs/sert_06.jpg', key:'docs.d6' },
  { img:'docs/sert_07.jpg', key:'docs.d7' }
];

/* --- новости (тестовый материал): картинка + ключи текстов --- */
window.NEWS = [
  { img:'media/news1.jpg', d:'news.n1d', t:'news.n1t', x:'news.n1x', tag:'news.tags.t1' },
  { img:'media/news2.jpg', d:'news.n2d', t:'news.n2t', x:'news.n2x', tag:'news.tags.t2' },
  { img:'media/news3.jpg', d:'news.n3d', t:'news.n3t', x:'news.n3x', tag:'news.tags.t3' },
  { img:'media/news4.jpg', d:'news.n4d', t:'news.n4t', x:'news.n4x', tag:'news.tags.t4' },
  { img:'media/news5.jpg', d:'news.n5d', t:'news.n5t', x:'news.n5x', tag:'news.tags.t5' },
  { img:'media/news6.jpg', d:'news.n6d', t:'news.n6t', x:'news.n6x', tag:'news.tags.t6' }
];

/* --- стена логотипов (25 клиентов/партнёров) --- */
window.LOGOS = [
  ['karachaganak.png', 'Karachaganak Petroleum Operating (KPO)'],
  ['ncoc.png',          'NCOC — North Caspian Operating Company'],
  ['tengizchevroil.png','Tengizchevroil'],
  ['kaztransoil.png',   'KazTransOil'],
  ['petrokz.png',       'PetroKZ'],
  ['kazakhoil.png',     'Kazakhstan Automotive Oil (KOA)'],
  ['embamunaygas.png',  'EmbaMunayGas'],
  ['ica.png',           'ICA — Intergas Central Asia'],
  ['kimaga.png',        'Kim Aga 1993'],
  ['sagiz.png',         'Sagiz Petroleum Company'],
  ['turgai.png',        'Turgai Petroleum'],
  ['kcp.png',           'KCP — Karachaganak'],
  ['kazzinc.png',       'Kazzinc'],
  ['arcelormittal.png', 'Qarmet (ArcelorMittal Temirtau)'],
  ['kazakhaltyn.png',   'Kazakhaltyn'],
  ['kazakhmys.png',     'Kazakhmys'],
  ['kazphosphate.png',  'KazPhosphate'],
  ['ssgpo.png',         'SSGPO (ERG)'],
  ['kmg.png',           'KazMunayGas'],
  ['kazchrome.png',     'KazChrome'],
  ['kazminerals.png',   'KAZ Minerals'],
  ['shield.png',        'Шлем-щит (эmbлема)'],
  ['enrc.png',          'ENRC / ERG'],
  ['lukoil.png',        'LUKOIL Kazakhstan'],
  ['cnpc.png',          'CNPC']
];

/* --- порядки ключей переводов для списочных блоков --- */
window.LISTS = {
  about:  ['c1','c2','c3','c4','c5','c6'],
  stats:  ['st1','st2','st3','st4'],
  hero:   ['m1','m2','m3','m4'],
  services: ['i1','i2','i3','i4','i5','i6','i7','i8','i9'],
  gear:   ['i1','i2','i3','i4','i5','i6'],
  results: ['r1','r2','r3','r4'],
  groups: ['oil','coal','mine'],
  contacts: ['c1','c2','c3','c4']
};
