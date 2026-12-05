const CACHE = 'lokma-c2dfee7440'
const PRECACHE = ["./assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","./assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","./assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","./assets/index-BEkVRri5.js","./assets/index-DMfHSnla.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/web-DFkAu0jY.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./img/04axct1763793018.jpg","./img/0nswfe1763279040.jpg","./img/1525872624.jpg","./img/1525874812.jpg","./img/1548772327.jpg","./img/1549542994.jpg","./img/1brbso1763585098.jpg","./img/3m8yae1763257951.jpg","./img/3um6il1763794322.jpg","./img/4er7mj1598733193.jpg","./img/4hzyvq1763792564.jpg","./img/58oia61564916529.jpg","./img/72fgzj1764109947.jpg","./img/7vdtqi1780160088.jpg","./img/93iok31766436070.jpg","./img/9bl20p1763248192.jpg","./img/ampz9v1763787134.jpg","./img/b66myb1683207208.jpg","./img/b79r6f1585566277.jpg","./img/bc8v651619789840.jpg","./img/c400ok1764439058.jpg","./img/cr2kyr1763793839.jpg","./img/ctg8jd1585563097.jpg","./img/eo0yfb1763600916.jpg","./img/gpon5u1763801180.jpg","./img/gpz67p1560458984.jpg","./img/h5qmn31763304965.jpg","./img/hblwvg1763478203.jpg","./img/hqaejl1695738653.jpg","./img/ip5xtp1769779958.jpg","./img/k29viq1585565980.jpg","./img/kcv6hj1598733479.jpg","./img/kzxflc1763194887.jpg","./img/lgmnff1763789847.jpg","./img/llcbn01574260722.jpg","./img/lqshrh1779648160.jpg","./img/lvn2d51598732465.jpg","./img/m0p0j81765568742.jpg","./img/minfsc1763766806.jpg","./img/mlchx21564916997.jpg","./img/n1hcou1628770088.jpg","./img/nv5lf31628771380.jpg","./img/oal8x31764119345.jpg","./img/ol2xxt1763582263.jpg","./img/pbzcrx1763765096.jpg","./img/qtuwxu1468233098.jpg","./img/quuxsx1511476154.jpg","./img/qxytrx1511304021.jpg","./img/rg9ze01763479093.jpg","./img/rjhf741585564676.jpg","./img/rlwcc51598734603.jpg","./img/ro8mzj1763800655.jpg","./img/rpvptu1511641092.jpg","./img/rwuyqx1511383174.jpg","./img/rwvw8q1765660071.jpg","./img/si2rty1763282314.jpg","./img/sng9bm1765320170.jpg","./img/sstssx1487349585.jpg","./img/stpuws1511191310.jpg","./img/sutysw1468247559.jpg","./img/tkxquw1628771028.jpg","./img/tnwy8m1628770384.jpg","./img/tqd3ac1763786065.jpg","./img/tvttqv1504640475.jpg","./img/tvtxpq1511464705.jpg","./img/tyywsw1505930373.jpg","./img/u5e9qq1763795441.jpg","./img/ustsqw1468250014.jpg","./img/utxryw1511721587.jpg","./img/uuqvwu1504629254.jpg","./img/uuuspp1511297945.jpg","./img/uvuyxu1503067369.jpg","./img/v8eaed1763257313.jpg","./img/vc08jn1628769553.jpg","./img/vpxyqt1511464175.jpg","./img/vwrpps1503068729.jpg","./img/vwwspt1487394060.jpg","./img/wai9bw1619788844.jpg","./img/wpkfin1763597958.jpg","./img/wqurxy1511453156.jpg","./img/wrpwuu1511786491.jpg","./img/wrustq1511475474.jpg","./img/wtsvxx1511296896.jpg","./img/wuvryu1468232995.jpg","./img/wuxrtu1483564410.jpg","./img/wuyd2h1765655837.jpg","./img/wvqpwt1468339226.jpg","./img/x0lk931587671540.jpg","./img/xd9aj21740432378.jpg","./img/xrrwpx1487347049.jpg","./img/xrttsx1487339558.jpg","./img/xvnx8j1763287209.jpg","./img/xvsurr1511719182.jpg","./img/xw1ruy1763786501.jpg","./img/xxpqsy1511452222.jpg","./img/xxrxux1503070723.jpg","./img/xxyupu1468262513.jpg","./img/y2irzl1585563479.jpg","./img/yuwtuu1511295751.jpg","./img/z0ageb1583189517.jpg","./img/z458v91763817681.jpg","./","./manifest.webmanifest"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  // pages: network first so updates arrive, cache as fallback
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./')))
    return
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone()
      caches.open(CACHE).then((c) => c.put(req, copy))
      return res
    })),
  )
})
