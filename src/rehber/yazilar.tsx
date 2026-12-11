import type { ReactNode } from "react"

/* Rehber yazıları. Her yazı build sırasında HTML'e çevrilir (seo-sayfalari.ts),
   tarayıcıda aynı bileşenle yeniden çizilir. Yeni yazı: bu listeye ekle,
   public/sitemap.xml'e adresini yaz. Yalnızca Türkçe. */

export type Yazi = {
  slug: string
  baslik: string
  /** Google'da görünen açıklama (~150 karakter) */
  aciklama: string
  /** YYYY-MM-DD */
  tarih: string
  ozet: string
  govde: ReactNode
}

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
    {children}
  </a>
)

export const YAZILAR: Yazi[] = [
  {
    slug: "google-haritalar-firma-listesi",
    baslik: "Google Haritalar'dan firma listesi nasıl çıkarılır?",
    aciklama:
      "Google Haritalar'daki işletmelerden telefonlu firma listesi çıkarmanın üç yolu: elle, araçla ve hazır liste. Neden ilçe ilçe aramak gerekir, nelere dikkat edilir.",
    tarih: "2026-12-11",
    ozet: "Elle kopyalamak, bir araç kullanmak ya da hazır liste almak: üç yolun artısı, eksisi ve hangi durumda hangisinin mantıklı olduğu.",
    govde: (
      <>
        <p>
          Google Haritalar, Türkiye'deki küçük ve orta ölçekli işletmelerin en güncel rehberi. Bir kuaförün, oto galerinin ya
          da iç mimarlık ofisinin telefonu, adresi, çalışma saatleri ve müşteri yorumları çoğu zaman yalnızca orada toplu
          hâlde bulunur. Bu yüzden satış ve pazarlama yapan birçok kişi müşteri listesini Haritalar'dan çıkarmak ister.
        </p>
        <h2>1. Elle kopyalamak</h2>
        <p>
          En basit yol: Haritalar'da "Antalya iç mimar" gibi bir arama yapıp sonuçları tek tek açmak ve bilgileri bir Excel
          dosyasına yazmak. Hiçbir araç gerekmez, ama yavaştır. Bir firmanın bilgilerini kopyalamak yarım dakika sürse 200
          firma bir buçuk saat eder; yazım hataları ve atlanan kayıtlar da cabası.
        </p>
        <p>
          Asıl sorun hız değil, eksik sonuç. Google Haritalar tek bir aramada sınırlı sayıda sonuç gösterir; liste bir
          noktadan sonra yeni işletme getirmez. Büyük bir ilde sektördeki firmaların ancak bir kısmını görürsünüz.
        </p>
        <h2>2. Neden ilçe ilçe aramak gerekir?</h2>
        <p>
          Tek arama sınırını aşmanın yolu aramayı küçük parçalara bölmektir: "Muratpaşa iç mimar", "Konyaaltı iç mimar",
          "Alanya iç mimar"… Her ilçe kendi sonuç listesini getirir ve toplamda tek aramaya göre çok daha fazla firma çıkar.
          Bizim taramalarımızda bu fark genellikle yaklaşık 3 kat oluyor.
        </p>
        <p>
          Bunun bir bedeli var: aynı firma birden fazla ilçe aramasında çıkabilir. Bu yüzden liste bittikten sonra aynı ad ve
          adresteki kayıtların temizlenmesi gerekir. Aksi hâlde aynı firmayı iki kez ararsınız.
        </p>
        <h2>3. Araç kullanmak</h2>
        <p>
          Tarayıcı eklentileri ve masaüstü programları bu işi otomatik yapar: aramayı çalıştırır, sonuçları kaydırır ve
          bilgileri tabloya döker. Hız kazandırırlar, ama üç şeye dikkat edin:
        </p>
        <ul>
          <li>İlçe ilçe tarama yapıyor mu, yoksa tek aramanın sonuçlarıyla mı yetiniyor?</li>
          <li>Tekrar eden kayıtları temizliyor mu?</li>
          <li>Telefonu olmayan kayıtları ayıklıyor mu? Telefonsuz satır, arama yapacak biri için işe yaramaz.</li>
        </ul>
        <h2>4. Hazır liste almak</h2>
        <p>
          Tek seferlik bir ihtiyaç için program kurmak ve öğrenmek çoğu zaman gereksiz. İhtiyacınız belirli bir il ve sektörse
          hazır liste daha hızlı sonuç verir. Hazır liste alırken şunları sorun: hangi sütunlar var, telefonsuz kayıtlar
          atılmış mı, tekrarlar temizlenmiş mi, web sitesi olmayan firmalar ayrıca işaretli mi ve satın almadan önce örnek
          görebiliyor musunuz?
        </p>
        <p>
          Biz <A href="/firma-listesi/">Firma Listesi</A>'ni tam bu şekilde hazırlıyoruz: ilçe ilçe taranmış, tekrarları
          temizlenmiş, telefonsuz kayıtları atılmış, web sitesi olmayanları ayrı sütunda işaretli bir Excel dosyası. Hangi il
          ve sektörde kaç firma olduğunu <A href="/liste/">firma listeleri</A> sayfalarında görebilir, satın almadan önce 20
          satırlık ücretsiz örnek isteyebilirsiniz.
        </p>
        <h2>Listeyi kullanmadan önce</h2>
        <p>
          Kamuya açık işletme bilgisi olsa bile, bu listeyle yapılan arama ve mesajların kurallara uyması gerekir. Ayrıntılar
          için <A href="/rehber/firma-listesi-kvkk/">firma listesi ve KVKK</A> yazımıza bakın.
        </p>
      </>
    ),
  },
  {
    slug: "web-sitesi-olmayan-isletmeler",
    baslik: "Web sitesi olmayan işletmeler nasıl bulunur?",
    aciklama:
      "Web tasarım, sosyal medya ve dijital pazarlama satanlar için: web sitesi olmayan işletmeleri bulmanın yolu, hangi sektörlerin öncelikli olduğu ve ilk mesajda nelere dikkat edilir.",
    tarih: "2026-12-11",
    ozet: "Web tasarım ve dijital pazarlama satanlar için en sıcak müşteri, sitesi olmayan işletme. Onları nasıl bulacağınız ve ilk temasta nelere dikkat edeceğiniz.",
    govde: (
      <>
        <p>
          Web sitesi, sosyal medya yönetimi ya da Google reklamı satıyorsanız en kolay ikna edeceğiniz müşteri, henüz bir web
          sitesi olmayan işletmedir. Sorun, bu işletmeleri bulmak: Google'da arama yaptığınızda sitesi olanlar öne çıkar,
          olmayanlar görünmez.
        </p>
        <h2>Haritalar'da "web sitesi" alanına bakın</h2>
        <p>
          Google Haritalar'daki işletme profillerinde web sitesi ayrı bir alandır. Sitesi olmayan işletmelerde bu alan ya boştur
          ya da yalnızca bir Facebook veya Instagram sayfasına gider. Bu ikinci grup da aslında sitesiz sayılır: kendi alan adı,
          kendi sayfası yoktur.
        </p>
        <p>
          Elle yapmak için bir il ve sektör seçip sonuçları tek tek açar, web sitesi alanını kontrol edersiniz. Daha hızlısı,
          tüm sektörü listeleyip "web sitesi" sütununa göre süzmektir. Bizim <A href="/firma-listesi/">Firma Listesi</A>
          dosyalarında sitesiz firmalar ayrı sütunda "Yok" olarak işaretli; sipariş verirken "sadece web sitesi olmayanlar"
          kutucuğunu seçerseniz yalnızca onları alırsınız.
        </p>
        <h2>Hangi sektörlerden başlamalı?</h2>
        <p>
          Sitesiz olmak tek başına yetmez; işletmenin bir siteden gerçekten fayda görmesi gerekir. Şu sektörler genellikle iyi
          başlangıçtır:
        </p>
        <ul>
          <li>Müşterinin önceden araştırdığı işler: iç mimarlar, düğün salonları, oto galeriler, emlak ofisleri.</li>
          <li>Randevuyla çalışanlar: güzellik merkezleri, kuaförler, diyetisyenler, eğitim kurumları.</li>
          <li>Fotoğrafla satan işler: mobilyacılar, pastaneler, çiçekçiler.</li>
        </ul>
        <p>
          Google puanı ve yorum sayısı da iyi bir işarettir: çok yorumu olan ama sitesi olmayan bir işletme, müşterisi olan ve
          dijitalde geride kalmış bir işletmedir.
        </p>
        <h2>İlk mesajda neye dikkat etmeli?</h2>
        <ul>
          <li>
            Genel bir tanıtım yerine o işletmeye özel bir şey söyleyin: Haritalar'daki yorumlarına, fotoğraflarına ya da
            rakiplerinin sitesine değinin.
          </li>
          <li>Kısa tutun. İlk mesajın amacı satış değil, cevap almak.</li>
          <li>Fiyatı ve örnek işinizi tek bir bağlantıyla gösterin.</li>
          <li>
            Ticari ileti kurallarına uyun: her mesajda bir daha mesaj almak istemediğini bildirme imkânı verin. Ayrıntılar için{" "}
            <A href="/rehber/firma-listesi-kvkk/">firma listesi ve KVKK</A> yazımıza bakın.
          </li>
        </ul>
        <h2>Kendi ilinizde kaç sitesiz işletme var?</h2>
        <p>
          <A href="/liste/">Firma listeleri</A> sayfalarında her il ve sektör için toplam firma sayısını ve bunların kaçının web
          sitesi olmadığını görebilirsiniz. İstediğiniz il ve sektör için 20 satırlık ücretsiz örneği{" "}
          <A href="/firma-listesi/?paket=ornek#siparis">buradan</A> isteyebilirsiniz.
        </p>
      </>
    ),
  },
  {
    slug: "firma-listesi-kvkk",
    baslik: "Firma listesiyle arama ve mesaj: KVKK ve 6563'e göre nelere dikkat edilir?",
    aciklama:
      "Telefonlu firma listesiyle arama, SMS ve e-posta yaparken bilinmesi gerekenler: tacir ve esnafa ileti, ret hakkı, İYS ve kişisel veri. Genel bilgi, hukuki danışmanlık değildir.",
    tarih: "2026-12-11",
    ozet: "Telefonlu firma listesiyle arama, SMS ve e-posta yaparken bilinmesi gereken temel kurallar. Genel bilgi niteliğindedir.",
    govde: (
      <>
        <p className="rounded-xl border border-line bg-card px-5 py-4 text-[15px]">
          Bu yazı genel bilgi verir, hukuki danışmanlık değildir. Mevzuat ve uygulama değişebilir; büyük bir kampanyadan önce
          güncel düzenlemelere bakın ya da bir hukukçuya danışın.
        </p>
        <h2>Hangi kanunlar ilgili?</h2>
        <p>
          Bir firma listesiyle yapılan pazarlamada iki düzenleme öne çıkar: <strong>6563 sayılı Elektronik Ticaretin
          Düzenlenmesi Hakkında Kanun</strong> ve ona bağlı yönetmelik (ticari elektronik iletiler), ve{" "}
          <strong>6698 sayılı Kişisel Verilerin Korunması Kanunu</strong> (KVKK).
        </p>
        <h2>Ticari elektronik ileti nedir?</h2>
        <p>
          Bir mal ya da hizmeti tanıtmak için telefon, SMS, e-posta gibi elektronik yollarla gönderilen iletiler ticari
          elektronik ileti sayılır. Telefonla yapılan tanıtım aramaları da bu kapsamdadır.
        </p>
        <h2>Tacir ve esnafa gönderilen iletiler</h2>
        <p>
          Kural olarak ticari elektronik ileti için alıcının önceden onayı gerekir. Ancak mevzuat, tacir ve esnafa gönderilen
          iletiler için bir istisna tanır: bu iletilerde önceden onay şartı aranmaz. Google Haritalar'daki işletmeler büyük
          ölçüde bu gruba girer.
        </p>
        <p>
          İstisna sınırsız değildir. Alıcı her zaman iletiyi reddedebilir ve ret talebinden sonra ileti gönderimi durdurulmalıdır.
          Bu yüzden:
        </p>
        <ul>
          <li>Her SMS ve e-postada alıcının bir daha ileti almamayı kolayca bildirebileceği bir yol olsun.</li>
          <li>Telefonda "aramayın" diyen işletmeyi listenizden çıkarın ve bir daha aramayın.</li>
          <li>Ret taleplerini bir dosyada tutun ki yeni liste aldığınızda aynı işletmeyi tekrar aramayın.</li>
        </ul>
        <h2>İYS (İleti Yönetim Sistemi)</h2>
        <p>
          Ticari ileti gönderen hizmet sağlayıcıların İleti Yönetim Sistemi'ne kaydı ve onay/ret kayıtlarının bu sistem
          üzerinden yönetilmesi gerekir. Tacir ve esnafa gönderilen iletiler için İYS'deki yükümlülükler farklılaşabilir;
          kendi durumunuzu İYS'nin güncel açıklamalarından kontrol edin.
        </p>
        <h2>KVKK açısından</h2>
        <p>
          Bir işletmenin unvanı, adresi ve sabit hattı tüzel kişiye ait bilgilerdir. Ancak şahıs işletmelerinde ya da cep
          telefonu numaralarında bilgi bir kişiye ait olabilir ve KVKK kapsamına girebilir. Listeyi yalnızca iş amacıyla
          kullanın, başkalarıyla paylaşmayın, gereğinden uzun saklamayın ve bilgilerini silmenizi isteyen kişinin talebini
          yerine getirin.
        </p>
        <h2>Bizim listelerimiz</h2>
        <p>
          <A href="/firma-listesi/">Firma Listesi</A>'ndeki bilgiler, işletmelerin Google Haritalar'da kamuya açık olarak
          yayımladığı profillerden derlenir. Listeyle yapılan arama ve iletilerin 6563 sayılı Kanun ve KVKK'ya uygunluğundan
          alıcı sorumludur. Listeyi nasıl hazırladığımızı{" "}
          <A href="/rehber/google-haritalar-firma-listesi/">Google Haritalar'dan firma listesi</A> yazımızda anlattık.
        </p>
      </>
    ),
  },
]
