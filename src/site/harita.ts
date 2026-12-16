/* Türkiye sektör haritası (/harita/) için sabitler.
   Karo yerleşimi: 16 × 7'lik ızgara; her il, il merkezinin coğrafi konumuna en yakın
   boş kareye yerleştirildi (en küçük toplam uzaklık). [sütun, satır, plaka, kısa ad] */

export const KARO_SUTUN = 16
export const KARO_SATIR = 7

export const KARO: Record<string, [number, number, number, string]> = {
  adana: [7, 5, 1, "Adana"],
  adiyaman: [10, 5, 2, "Adıyaman"],
  afyonkarahisar: [3, 4, 3, "Afyon"],
  agri: [14, 3, 4, "Ağrı"],
  amasya: [8, 2, 5, "Amasya"],
  ankara: [5, 3, 6, "Ankara"],
  antalya: [4, 5, 7, "Antalya"],
  artvin: [13, 1, 8, "Artvin"],
  aydin: [1, 4, 9, "Aydın"],
  balikesir: [1, 2, 10, "Balıkesir"],
  bilecik: [3, 2, 11, "Bilecik"],
  bingol: [12, 3, 12, "Bingöl"],
  bitlis: [14, 4, 13, "Bitlis"],
  bolu: [5, 2, 14, "Bolu"],
  burdur: [3, 5, 15, "Burdur"],
  bursa: [2, 2, 16, "Bursa"],
  canakkale: [0, 2, 17, "Çanakkale"],
  cankiri: [6, 1, 18, "Çankırı"],
  corum: [7, 1, 19, "Çorum"],
  denizli: [2, 4, 20, "Denizli"],
  diyarbakir: [12, 4, 21, "Diyarbakır"],
  edirne: [0, 0, 22, "Edirne"],
  elazig: [11, 4, 23, "Elazığ"],
  erzincan: [11, 2, 24, "Erzincan"],
  erzurum: [13, 2, 25, "Erzurum"],
  eskisehir: [4, 3, 26, "Eskişehir"],
  gaziantep: [9, 5, 27, "Antep"],
  giresun: [10, 1, 28, "Giresun"],
  gumushane: [10, 2, 29, "Gümüşhane"],
  hakkari: [15, 5, 30, "Hakkari"],
  hatay: [8, 6, 31, "Hatay"],
  isparta: [4, 4, 32, "Isparta"],
  mersin: [7, 6, 33, "Mersin"],
  istanbul: [2, 0, 34, "İstanbul"],
  izmir: [0, 4, 35, "İzmir"],
  kars: [14, 2, 36, "Kars"],
  kastamonu: [6, 0, 37, "Kastamonu"],
  kayseri: [8, 3, 38, "Kayseri"],
  kirklareli: [1, 0, 39, "Kırklareli"],
  kirsehir: [6, 3, 40, "Kırşehir"],
  kocaeli: [3, 1, 41, "Kocaeli"],
  konya: [5, 4, 42, "Konya"],
  kutahya: [3, 3, 43, "Kütahya"],
  malatya: [10, 4, 44, "Malatya"],
  manisa: [1, 3, 45, "Manisa"],
  kahramanmaras: [9, 4, 46, "K.Maraş"],
  mardin: [12, 5, 47, "Mardin"],
  mugla: [2, 5, 48, "Muğla"],
  mus: [13, 3, 49, "Muş"],
  nevsehir: [7, 3, 50, "Nevşehir"],
  nigde: [7, 4, 51, "Niğde"],
  ordu: [9, 1, 52, "Ordu"],
  rize: [12, 1, 53, "Rize"],
  sakarya: [4, 2, 54, "Sakarya"],
  samsun: [8, 1, 55, "Samsun"],
  siirt: [13, 4, 56, "Siirt"],
  sinop: [7, 0, 57, "Sinop"],
  sivas: [9, 3, 58, "Sivas"],
  tekirdag: [1, 1, 59, "Tekirdağ"],
  tokat: [9, 2, 60, "Tokat"],
  trabzon: [11, 1, 61, "Trabzon"],
  tunceli: [11, 3, 62, "Tunceli"],
  sanliurfa: [11, 5, 63, "Urfa"],
  usak: [2, 3, 64, "Uşak"],
  van: [15, 4, 65, "Van"],
  yozgat: [7, 2, 66, "Yozgat"],
  zonguldak: [4, 0, 67, "Zonguldak"],
  aksaray: [6, 4, 68, "Aksaray"],
  bayburt: [12, 2, 69, "Bayburt"],
  karaman: [6, 5, 70, "Karaman"],
  kirikkale: [6, 2, 71, "Kırıkkale"],
  batman: [13, 5, 72, "Batman"],
  sirnak: [14, 5, 73, "Şırnak"],
  bartin: [5, 0, 74, "Bartın"],
  ardahan: [14, 1, 75, "Ardahan"],
  igdir: [15, 2, 76, "Iğdır"],
  yalova: [2, 1, 77, "Yalova"],
  karabuk: [5, 1, 78, "Karabük"],
  kilis: [9, 6, 79, "Kilis"],
  osmaniye: [8, 5, 80, "Osmaniye"],
  duzce: [4, 1, 81, "Düzce"],
}

/** Sıralı renk: tek ton (marka kırmızısı), açıktan koyuya, 5 basamak.
    Sayfada index.css'teki --color-h0..h4 kullanılır (gece modunda ayrı basamaklar);
    bunlar PNG indirmesi içindir, PNG her zaman gündüz renkleriyle çizilir. */
export const RAMPA_ACIK = ["#f1e1da", "#e4b0a3", "#cc6e60", "#a6332b", "#6b0c08"]
/** Veri yok / çok az kayıt */
export const BOS_ACIK = "#e3dfd3"

/** sitesiz oranı için en az bu kadar firma gerekir; azsa oran gösterilmez */
export const ORAN_ESIK = 20

/** Arka plan rengine göre okunur yazı rengi */
export function yaziRengi(hex: string): string {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return l > 0.45 ? "#16150f" : "#fbfaf6"
}
