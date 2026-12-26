export const brand = "Ustaform",
  phone = "+90 000 000 00 00",
  tel = "tel:" + phone.replaceAll(" ", ""),
  wa = "https://wa.me/" + phone.replace(/\D/g, ""),
  mail = "merhaba@ustaform.example";
export const nav: Record<string, string> = {
  "": "Ana Sayfa",
  hizmetler: "Hizmetler",
  hakkimizda: "Hakkımızda",
  galeri: "Galeri",
  sss: "SSS",
  iletisim: "İletişim",
};
export const hero = [
  "Yerinde keşif",
  "Eviniz için özel",
  "imalat ve tadilat",
  "İhtiyacınızı birlikte belirliyor, ilk ölçüden son montaja kadar her adımı üstleniyoruz.",
  "Özel imalat",
  "Teklif için iletişime geç",
];
export const trust = [
  [
    "Ölçüye özel çözüm",
    "Alanınızı yerinde inceliyor, her parçayı ölçüsüne göre hazırlıyoruz.",
  ],
  [
    "Şeffaf teklif",
    "Malzeme ve işçilik bedellerini teklifinizde ayrı ayrı gösteriyoruz.",
  ],
  [
    "Planlı uygulama",
    "Başlangıç ve teslim tarihlerini işe başlamadan birlikte belirliyoruz.",
  ],
  [
    "Temiz teslim",
    "Çalışma alanını temizliyor, son kontrolleri sizinle yapıyoruz.",
  ],
];
export const services = [
  {
    slug: "ozel-imalat",
    name: "Özel İmalat",
    pic: "/5974047.webp",
    cardPic: "/6790087.webp",
    listPic: "/16485051.webp",
    desc: "Standart ölçülerin uymadığı alanlara özel parçalar hazırlıyoruz.",
    scope: [
      "Yerinde ölçü ve bağlantı noktalarının tespiti",
      "Renk, yüzey ve malzeme seçimi",
      "Atölyede üretim ve montaj öncesi prova",
    ],
    steps: ["Ölçü çıkarma", "Numune onayı", "Üretim ve prova"],
    faq: [
      [
        "Kendi çizimimi getirebilir miyim?",
        "Evet. Çiziminizi kullanım amacı ve alandaki ölçülerle karşılaştırarak üretime uygun hale getiriyoruz.",
      ],
      [
        "Eski bir parçanın aynısı yapılabilir mi?",
        "Parçayı veya fotoğrafını inceleyip mevcut malzemelerle ne kadar yakın bir sonuç alınabileceğini açıklıyoruz.",
      ],
    ],
  },
  {
    slug: "tadilat",
    name: "Tadilat ve Yenileme",
    pic: "/5691622.webp",
    cardPic: "/5691597.webp",
    listPic: "/5691514.webp",
    desc: "Yıpranan bölümleri onarıyor, mekânı yeni kullanımınıza göre düzenliyoruz.",
    scope: [
      "Mevcut yüzeylerin ve hasarın incelenmesi",
      "Korunacak parçaların ayrılması ve söküm",
      "Yüzey yenileme ve bitiş işlemleri",
    ],
    steps: ["Hasar tespiti", "Alanı koruma", "Yenileme ve temizlik"],
    faq: [
      [
        "Evde yaşam devam edebilir mi?",
        "Tek bölümle sınırlı işlerde alanı ayırabiliriz. Tozlu veya gürültülü aşamaları önceden bildiriyoruz.",
      ],
      [
        "Sökülen parçalar ne oluyor?",
        "Saklamak istediğiniz parçaları ayırıyor, kalanların taşınmasını teklifte ayrıca belirtiyoruz.",
      ],
    ],
  },
  {
    slug: "montaj",
    name: "Montaj ve Kurulum",
    pic: "/6790821.webp",
    cardPic: "/10971097.webp",
    listPic: "/6790975.webp",
    desc: "Yeni veya mevcut parçaları yerine sabitliyor, kullanım ayarlarını yapıyoruz.",
    scope: [
      "Yüzey ve bağlantı uyumu kontrolü",
      "Uygun bağlantı elemanlarıyla sabitleme",
      "Çalışma testi ve kullanım bilgisi",
    ],
    steps: ["Uyum kontrolü", "Sabitleme", "Test ve ayar"],
    faq: [
      [
        "Ürünü kendim aldım, montaj yapıyor musunuz?",
        "Ürünün modelini ve kurulacağı yeri paylaşın. Bağlantı uyumunu ve ek parça ihtiyacını değerlendirelim.",
      ],
      [
        "Kurulumdan önce ne hazırlamalıyım?",
        "Çalışma alanını boşaltmanız ve varsa ürünün montaj şemasını hazır tutmanız yeterli.",
      ],
    ],
  },
];
export const projects: [string, string, string][] = [
  ["İmalat", "Ahşap tezgâh hazırlığı", "/5974387.webp"],
  ["Yenileme", "Açık plan yaşam alanı", "/1571460.webp"],
  ["Montaj", "Mutfak dolabı uygulaması", "/1080721.webp"],
  ["İmalat", "Özel ölçü çerçeve", "/34938432.webp"],
  ["Yenileme", "Salon yüzey yenilemesi", "/1643383.webp"],
  ["Montaj", "Ada mutfak kurulumu", "/2724749.webp"],
];
export const questions: [string, ...[string, string][]][] = [
  [
    "Keşif",
    [
      "İlk görüşme için ölçü gerekli mi?",
      "Yaklaşık ölçü ve birkaç fotoğraf yeterli. Kesin ölçüyü uygulama öncesinde yerinde alıyoruz.",
    ],
    [
      "Hangi bölgelere geliyorsunuz?",
      "İlçe ve mahalle bilginizi ilettiğinizde ekibin ulaşım durumunu ve uygun günleri paylaşabiliriz.",
    ],
  ],
  [
    "Teklif",
    [
      "Fiyatı neler belirliyor?",
      "Malzeme türü, ölçü, erişim koşulları ve işçilik süresi teklifi belirler. Nakliye ve söküm gerekiyorsa ayrıca gösterilir.",
    ],
    [
      "Sonradan değişiklik istersem ne olur?",
      "Yeni talebin süreye ve maliyete etkisini açıklıyor, onayınızdan sonra uyguluyoruz.",
    ],
  ],
  [
    "Uygulama",
    [
      "İş ne kadar sürer?",
      "Üretim ve sahada çalışma süreleri farklıdır. Malzeme seçimi netleştiğinde her ikisi için ayrı takvim paylaşıyoruz.",
    ],
    [
      "Teslimden sonra kime ulaşabilirim?",
      "İşin yapıldığı tarihi ve konuyu iletişim kanallarımızdan iletin. İlgili ekip sizinle görüşsün.",
    ],
  ],
];
export const about = [
  [
    "Hikâyemiz",
    "Atölyede küçük onarımlarla başladık. Bir parçayı yenilerken çevresindeki yüzeylerin de elden geçmesi gerekince üretim ve saha işlerini aynı ekipte topladık.",
  ],
  [
    "Çalışma ilkelerimiz",
    "Önce mevcut parçanın onarılıp onarılamayacağına bakıyoruz. Yenileme gerekiyorsa seçeneklerin bakım ihtiyacını ve maliyet farkını açıklıyoruz.",
  ],
  [
    "Ekibimiz",
    "Keşif sorumlusu ölçüleri kaydeder. Atölye ekibi parçaları hazırlar, saha ekibi montajı tamamlar. İş boyunca aynı kişiyle görüşürsünüz.",
  ],
];
export const process = [
  [
    "Talebinizi dinliyoruz",
    "Ne değişsin, ne kalsın? Fotoğraflar üzerinden ihtiyacı belirliyoruz.",
  ],
  [
    "Ölçüp planlıyoruz",
    "Sahada ölçü alıyor, malzeme seçeneklerini ve teklifi sunuyoruz.",
  ],
  [
    "Uygulayıp teslim ediyoruz",
    "Onayladığınız plana göre çalışıyor, işi sizinle kontrol ediyoruz.",
  ],
];
export const reviews = [
  "Dolap kapaklarını değiştirmek yeterli oldu. Gövdeyi koruyabileceğimizi keşifte anlattılar.",
  "Dükkân açıkken çalışmak zorundaydık. Gürültülü işleri açılış saatinden önce bitirdiler.",
];
export const labels = {
  call: "Ara",
  chat: "WhatsApp",
  quote: "Teklif Al",
  see: "Hizmetlerimiz",
  more: "Detayları incele",
  contact: "İletişime Geç",
  all: "Tümü",
  demo: "Örnek firma · İletişim bilgileri ve çalışmalar temsilidir.",
  menu: "Menü",
  close: "Kapat",
  gallery: "Örnek çalışmalar",
  why: "Neden Ustaform?",
  whyText:
    "Onarılabilecek parçaları koruyor, yalnızca ihtiyaç duyulan bölümleri yeniliyoruz. Malzeme ve işçilik seçeneklerini karar vermeden önce karşılaştırabilirsiniz.",
  steps: "Nasıl çalışıyoruz?",
  reviews: "Örnek müşteri yorumları",
  faq: "Sık sorulan sorular",
  cta: "Aklınızdaki işi konuşalım.",
  scope: "Hizmet kapsamı",
  before: "Hangi hizmeti seçmeliyim?",
  guide:
    "Yeni bir parçaya ihtiyacınız varsa özel imalatı, mevcut alanı değiştirmek için tadilatı, hazır ürünler için montajı inceleyin.",
  combo: "Birden fazla işiniz mi var?",
  comboText:
    "Aynı alandaki işleri tek keşifte değerlendirebilir, üretim ve kurulum sırasını birlikte belirleyebiliriz.",
  hours: "Çalışma saatleri",
  time: "Pazartesi – Cumartesi · 09.00 – 18.00",
  location: "Örnek konum · Kadıköy, İstanbul",
  channels: "İletişim kanalları",
  map: "https://www.google.com/maps?q=Kadikoy,Istanbul&output=embed",
  send: "Talebinizi iletirken",
  note: "İşin yapılacağı ilçeyi, yaklaşık ölçüleri ve varsa alanın fotoğrafını paylaşın.",
  serviceIntro: "Alanınız için neye ihtiyacınız var?",
  galleryIntro: "Atölyeden tamamlanmış mekânlara örnek uygulamalar.",
  aboutIntro: "Atölyeden sahaya aynı ekip.",
  faqIntro: "İlk görüşmeden teslim sonrasına kadar merak edilenler.",
  contactIntro: "İşinizi anlatın, uygun yöntemi birlikte belirleyelim.",
  preview: "Örnek firma profili",
  works: "Çalışmalarımız",
  copyright: "Tadilat & İmalat",
  project: "Projeniz için bilgi alın",
};
export const pics = {
  hero: "/5974033.webp",
  why: "/28513057.webp",
  about: ["/6790032.webp", "/5974236.webp", "/8961065.webp"],
};
export const homeQuestions = [
  [
    "Küçük onarımlar için de gelebilir misiniz?",
    "Evet. Tek bir parçanın ayarlanması veya değişmesi için de talep iletebilirsiniz.",
  ],
  [
    "İş yeri uygulaması yapıyor musunuz?",
    "Mağaza, ofis ve atölyelerde çalışma saatlerinize uygun bir uygulama planı hazırlıyoruz.",
  ],
  [
    "Malzemeyi birlikte seçebilir miyiz?",
    "Kullanım sıklığına ve ortam koşullarına uygun alternatifleri örnekler üzerinden karşılaştırabiliriz.",
  ],
];
export const highlights: [string, string, string][] = [
  ["Atölye", "Parça hazırlığı", "/6790821.webp"],
  ["Saha", "Zemin uygulaması", "/2219024.webp"],
  ["Kontrol", "Ölçü doğrulama", "/8488025.webp"],
];
