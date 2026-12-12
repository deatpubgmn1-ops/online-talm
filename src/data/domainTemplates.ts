import { CourseCategory, CourseModule, QuizQuestion } from '../types/lms';
import {
  COVER_BUSINESS_IMAGE,
  COVER_DESIGN_IMAGE,
  COVER_TECH_IMAGE,
  HERO_BANNER_IMAGE,
} from './instructors';

export const ALL_CATEGORIES: CourseCategory[] = [
  'Dasturlash',
  'Veb-dasturlash',
  "Sun'iy intellekt",
  'Grafik dizayn',
  'UI/UX dizayn',
  'Ingliz tili',
  'Matematika',
  'Biznes',
  'Marketing',
  'Moliya',
  'Kiberxavfsizlik',
  "Ma'lumotlar ilmi",
];

export const CATEGORY_SUMMARIES: Record<CourseCategory, string> = {
  Dasturlash: 'Tizimli algoritmlar, zamonaviy tillar va toza kod arxitekturasi',
  'Veb-dasturlash': 'Frontend, backend va yuqori yuklamali veb-ilovalar yaratish',
  "Sun'iy intellekt": 'Mashinaviy o‘qitish, neyron tarmoqlar va katta til modellari',
  'Grafik dizayn': 'Brend aydentikasi, vektor grafika va professional poligrafiya',
  'UI/UX dizayn': 'Foydalanuvchi tajribasi, dizayn tizimlari va interaktiv prototiplar',
  'Ingliz tili': 'Akademik IELTS, biznes muloqot va texnik ingliz tili',
  Matematika: 'Oliy matematika, chiziqli algebra va analitik tafakkur',
  Biznes: 'Startap strategiyasi, mahsulot boshqaruvi va jamoa samaradorligi',
  Marketing: 'Raqamli reklama, SEO, kontent strategiya va konversiya tahlili',
  Moliya: 'Moliyaviy modellashtirish, buxgalteriya va investitsiya qarorlari',
  Kiberxavfsizlik: 'Tarmoq himoyasi, etik xakerlik va veb-ilova auditi',
  "Ma'lumotlar ilmi": 'Ma’lumotlar tahlili, SQL, Power BI va statistik bashoratlash',
};

export function getCategoryCoverImage(category: CourseCategory, indexInCategory: number): string {
  switch (category) {
    case 'Dasturlash':
    case 'Veb-dasturlash':
    case "Sun'iy intellekt":
    case 'Kiberxavfsizlik':
    case "Ma'lumotlar ilmi":
      return indexInCategory % 4 === 3 ? HERO_BANNER_IMAGE : COVER_TECH_IMAGE;
    case 'Grafik dizayn':
    case 'UI/UX dizayn':
      return indexInCategory % 4 === 3 ? HERO_BANNER_IMAGE : COVER_DESIGN_IMAGE;
    case 'Biznes':
    case 'Marketing':
    case 'Moliya':
    case 'Ingliz tili':
    case 'Matematika':
      return indexInCategory % 4 === 3 ? HERO_BANNER_IMAGE : COVER_BUSINESS_IMAGE;
  }
}

export function buildCourseCurriculum(
  courseId: string,
  title: string,
  category: CourseCategory
): CourseModule[] {
  const focus = title.split(':')[0].trim();

  const moduleSpecs: Array<{
    moduleTitle: string;
    lessons: Array<{
      title: string;
      type: 'video' | 'matn' | 'amaliyot';
      minutes: number;
      takeaway: string;
    }>;
  }> = [
    {
      moduleTitle: `1-modul. ${focus}: nazariy poydevor va muhitni sozlash`,
      lessons: [
        {
          title: `Kirish: ${focus} sohasining zamonaviy o‘rni va imkoniyatlari`,
          type: 'video',
          minutes: 18,
          takeaway: `${category} yo‘nalishida bozor talablari va o‘quv xaritasi bilan tanishish.`,
        },
        {
          title: 'Asosiy tushunchalar, terminologiya va ishchi muhitni tayyorlash',
          type: 'matn',
          minutes: 22,
          takeaway: 'Professional vositalarni o‘rnatish va loyiha tuzilmasini to‘g‘ri tashkil etish.',
        },
        {
          title: 'Ilk amaliy topshiriq va nazorat tekshiruvi',
          type: 'amaliyot',
          minutes: 28,
          takeaway: 'O‘zlashtirilgan boshlang‘ich tushunchalarni real misolda sinab ko‘rish.',
        },
      ],
    },
    {
      moduleTitle: `2-modul. Asosiy mexanizmlar va tizimli yondashuv`,
      lessons: [
        {
          title: `${focus} bo‘yicha asosiy metodologiyalar tahlili`,
          type: 'video',
          minutes: 26,
          takeaway: 'Samarali yechim qurishda qo‘llaniladigan standart qoidalar va qoliplar.',
        },
        {
          title: 'Ko‘p uchraydigan xatolar va ularni oldini olish usullari',
          type: 'matn',
          minutes: 20,
          takeaway: 'Amaliyotda uchraydigan muammolarni tezkor aniqlash va bartaraf etish.',
        },
        {
          title: 'Keys-stadi: haqiqiy biznes yoki texnik vazifani yechish',
          type: 'amaliyot',
          minutes: 34,
          takeaway: 'Real sharoitga yaqin vazifani bosqichma-bosqich bajarish.',
        },
      ],
    },
    {
      moduleTitle: `3-modul. Chuqurlashtirilgan amaliyot va optimallashtirish`,
      lessons: [
        {
          title: 'Murakkab ssenariylar va samaradorlikni oshirish',
          type: 'video',
          minutes: 29,
          takeaway: 'Natija sifatini oshirish hamda resurslardan oqilona foydalanish.',
        },
        {
          title: 'Sifat standartlari, tekshiruv va hujjatlashtirish',
          type: 'matn',
          minutes: 24,
          takeaway: 'Jamoaviy ishlashda natijani aniq va tushunarli topshirish mezonlari.',
        },
        {
          title: 'Oraliq loyiha: mustaqil modul yaratish',
          type: 'amaliyot',
          minutes: 38,
          takeaway: 'O‘tilgan uchta bosqichni birlashtirgan yakuniy modul loyihasini tayyorlash.',
        },
      ],
    },
    {
      moduleTitle: `4-modul. Yakuniy loyiha va kasbiy qo‘llash`,
      lessons: [
        {
          title: `${focus} loyihasini portfolioga tayyorlash va taqdimot`,
          type: 'video',
          minutes: 25,
          takeaway: 'Ish beruvchilar va mijozlar uchun loyihani professional tarzda taqdim etish.',
        },
        {
          title: 'Yakuniy testga tayyorgarlik va asosiy xulosalar',
          type: 'matn',
          minutes: 18,
          takeaway: 'Barcha modullardagi muhim qoidalar bo‘yicha yakuniy takrorlash.',
        },
      ],
    },
  ];

  return moduleSpecs.map((mod, mIdx) => ({
    id: `${courseId}-mod-${mIdx + 1}`,
    title: mod.moduleTitle,
    lessons: mod.lessons.map((les, lIdx) => {
      const lessonId = `${courseId}-les-${mIdx + 1}-${lIdx + 1}`;
      return {
        id: lessonId,
        title: les.title,
        durationMinutes: les.minutes,
        type: les.type,
        summary: les.takeaway,
        keyTakeaways: [
          les.takeaway,
          `${category} standartlariga mos tizimli fikrlash va bosqichma-bosqich bajarish intizomi.`,
          'Amaliy mashg‘ulot davomida olingan natijalarni tekshirish va takomillashtirish.',
        ],
        readingContent: [
          `Ushbu darsda biz "${focus}" mavzusining muhim amaliy jihatlarini ko‘rib chiqamiz. Zamonaviy ${category.toLowerCase()} jarayonlarida har bir qaror aniq dalillar va tizimli yondashuvga asoslanishi zarur. Shuning uchun dars davomida avval nazariy modelni tushunamiz, so‘ngra uni real ish jarayoniga tatbiq etamiz.`,
          `Amaliyotda ko‘plab mutaxassislar birinchi navbatda tezkor natijaga intilib, poydevor bosqichlarni o‘tkazib yuboradi. Biroq to‘g‘ri tashkil etilgan tuzilma va aniq mezonlar keyingi bosqichlarda vaqtni ikki barobar tejaydi hamda xatoliklar ehtimolini keskin kamaytiradi.`,
          `Dars yakunida keltirilgan amaliy topshiriqni bajaring va shaxsiy qaydlar maydoniga o‘z xulosalaringizni yozib boring. Har bir yakunlangan dars kurs bo‘yicha umumiy o‘zlashtirish ko‘rsatkichingizni yangilaydi va yakuniy sertifikat testiga tayyorlaydi.`,
        ],
        practiceTask: `Amaliy vazifa (${les.minutes} daqiqa): "${les.title}" mavzusi asosida 3 ta asosiy xulosa va 1 ta kichik amaliy reja tuzib, quyidagi shaxsiy qaydlar bo‘limiga yozing.`,
      };
    }),
  }));
}

const DOMAIN_QUIZ_BANKS: Record<CourseCategory, Omit<QuizQuestion, 'id'>[]> = {
  Dasturlash: [
    {
      question: 'Algoritmning vaqt murakkabligini (Time Complexity) baholashda qaysi belgilash standarti qo‘llaniladi?',
      options: ['Big-O notatsiyasi', 'RGB rang modeli', 'HTTP status kodi', 'CSS Grid o‘lchovi'],
      correctIndex: 0,
      explanation: 'Big-O notatsiyasi kirish ma’lumotlari hajmi oshgan sari algoritm bajarilish vaqti qanday o‘sishini ifodalaydi.',
    },
    {
      question: 'Toza kod (Clean Code) tamoyillariga ko‘ra funksiya qanday bo‘lishi tavsiya etiladi?',
      options: [
        'Bitta aniq vazifani bajarishi va tushunarli nomlanishi kerak',
        'Kamida 500 qatordan iborat bo‘lishi kerak',
        'Izohsiz bir harfli o‘zgaruvchilardan tashkil topishi kerak',
        'Global holatni doimiy o‘zgartirib turishi kerak',
      ],
      correctIndex: 0,
      explanation: 'Yagona mas’uliyat tamoyili (Single Responsibility) kodni o‘qish, testlash va qo‘llab-quvvatlashni osonlashtiradi.',
    },
    {
      question: 'Ma’lumotlar tuzilmalaridan qaysi biri LIFO (oxirgi kirgan — birinchi chiqadi) qoidasi asosida ishlaydi?',
      options: ['Queue (Navbat)', 'Stack (Stek)', 'Hash Table', 'Binary Tree'],
      correctIndex: 1,
      explanation: 'Stack (stek) tuzilmasida eng oxirida qo‘shilgan element eng birinchi bo‘lib olinadi.',
    },
    {
      question: 'Versiyalarni boshqarish tizimi (Git) nima uchun ishlatiladi?',
      options: [
        'Koddagi o‘zgarishlar tarixini saqlash va jamoaviy ishlash uchun',
        'Faqat rasmlarni siqish uchun',
        'Brauzer keshini tozalash uchun',
        'Server protsessorini sovitish uchun',
      ],
      correctIndex: 0,
      explanation: 'Git loyiha tarixini kuzatish, shoxlar (branch) yaratish va jamoa bilan xavfsiz hamkorlik qilish imkonini beradi.',
    },
    {
      question: 'Unit-testlar dasturiy ta’minot ishlab chiqishda qanday foyda keltiradi?',
      options: [
        'Alohida modul va funksiyalar to‘g‘ri ishlashini avtomatik tekshiradi',
        'Dastur dizaynini chizib beradi',
        'Server domenini sotib oladi',
        'Ma’lumotlar bazasini o‘chirib tashlaydi',
      ],
      correctIndex: 0,
      explanation: 'Unit-testlar kodga o‘zgartirish kiritilganda kutilmagan xatolarni darhol aniqlashga yordam beradi.',
    },
  ],
  'Veb-dasturlash': [
    {
      question: 'React komponentlarida holatni (state) boshqarish uchun qaysi asosiy hook ishlatiladi?',
      options: ['useState', 'useBorder', 'useDatabase', 'useRouterLink'],
      correctIndex: 0,
      explanation: 'useState hook’i funksional komponentlarda mahalliy holatni saqlash va yangilash uchun mo‘ljallangan.',
    },
    {
      question: 'REST API’da mavjud resursni to‘liq yangilash uchun odatda qaysi HTTP metodi qo‘llaniladi?',
      options: ['GET', 'PUT', 'HEAD', 'OPTIONS'],
      correctIndex: 1,
      explanation: 'GET ma’lumot olish, POST yaratish, PUT yangilash, DELETE esa o‘chirish uchun ishlatiladi.',
    },
    {
      question: 'TypeScript’dan foydalanishning eng katta afzalligi nimada?',
      options: [
        'Kod ishga tushishidan oldin tip xatolarini aniqlash',
        'CSS fayllarini avtomatik rasmga aylantirish',
        'Brauzer xotirasini cheksiz oshirish',
        'HTML teglarini bekor qilish',
      ],
      correctIndex: 0,
      explanation: 'Statik tipizatsiya ishlab chiqish jarayonida xatolarni erta aniqlash va avtoto‘ldirishni yaxshilaydi.',
    },
    {
      question: 'Veb-ilova unumdorligida "Responsive design" nimani anglatadi?',
      options: [
        'Interfeysning mobil, planshet va desktop ekranlarga moslashuvini',
        'Faqat qora rangli mavzuni',
        'Serverning qayta ishga tushish vaqtini',
        'Foydalanuvchi parolini shifrlashni',
      ],
      correctIndex: 0,
      explanation: 'Moslashuvchan dizayn har qanday ekran o‘lchamida qulay o‘qilish va boshqaruvni ta’minlaydi.',
    },
    {
      question: 'JWT (JSON Web Token) veb-tizimlarda asosan nima maqsadda qo‘llaniladi?',
      options: [
        'Foydalanuvchi autentifikatsiyasi va ma’lumotlarni xavfsiz uzatish uchun',
        'SQL jadvallarini chizish uchun',
        'Shriftlarni yuklash uchun',
        'Video fayllarni tahrirlash uchun',
      ],
      correctIndex: 0,
      explanation: 'JWT raqamli imzo bilan himoyalangan token bo‘lib, foydalanuvchi sessiyasini tasdiqlashda ishlatiladi.',
    },
  ],
  "Sun'iy intellekt": [
    {
      question: 'Supervised Learning (Nazoratli o‘qitish) usulining asosiy xususiyati qanday?',
      options: [
        'Model belgilangan (labeled) kirish-chiqish juftliklari asosida o‘rgatiladi',
        'Model hech qanday ma’lumotsiz ishlaydi',
        'Faqat o‘yinlarda ishlatiladi',
        'Ma’lumotlar bazasisiz faqat CSS ishlatadi',
      ],
      correctIndex: 0,
      explanation: 'Nazoratli o‘qitishda har bir o‘quv misolida to‘g‘ri javob (nishon qiymat) oldindan berilgan bo‘ladi.',
    },
    {
      question: 'Modelning o‘quv to‘plamida juda yaxshi, lekin yangi test ma’lumotlarda yomon natija ko‘rsatishi nima deyiladi?',
      options: ['Overfitting (Qayta moslashish)', 'Tokenization', 'Compression', 'Deployment'],
      correctIndex: 0,
      explanation: 'Overfitting holatida model umumiy qonuniyat o‘rniga o‘quv ma’lumotlaridagi shovqinni yodlab oladi.',
    },
    {
      question: 'RAG (Retrieval-Augmented Generation) arxitekturasi LLM modellariga qanday ustunlik beradi?',
      options: [
        'Tashqi bilimlar bazasidan dolzarb ma’lumotlarni topib javobni asoslaydi',
        'Kompyuter ekranini yorqinroq qiladi',
        'Faqat tasvirlarni qirqib beradi',
        'Internet tezligini oshiradi',
      ],
      correctIndex: 0,
      explanation: 'RAG modelga yangi va xususiy hujjatlardan aniq kontekst olib, gallyutsinatsiyani kamaytirishga yordam beradi.',
    },
    {
      question: 'Katta til modellarida (LLM) "Token" tushunchasi nimani anglatadi?',
      options: [
        'Matnning model qayta ishlaydigan kichik bo‘lagi (so‘z yoki bo‘g‘in)',
        'Bank plastik kartasi raqami',
        'Protsessor ventilyatori tezligi',
        'Veb-sahifa manzili',
      ],
      correctIndex: 0,
      explanation: 'Til modellari matnni tokenlarga ajratib raqamli vektorlar ko‘rinishida qayta ishlaydi.',
    },
    {
      question: 'Neyron tarmoqlarda aktivatsiya funksiyasi (masalan, ReLU) nima uchun kerak?',
      options: [
        'Tarmoqqa nochiziqlilik (non-linearity) kiritish uchun',
        'Faylni ZIP formatga o‘tkazish uchun',
        'Monitor rangini o‘zgartirish uchun',
        'Klaviatura tilini almashtirish uchun',
      ],
      correctIndex: 0,
      explanation: 'Nochiziqli aktivatsiya funksiyalarisiz ko‘p qatlamli tarmoq oddiy chiziqli modeldan farq qilmay qoladi.',
    },
  ],
  'Grafik dizayn': [
    {
      question: 'Vektor grafikasi raster grafikadan qaysi xususiyati bilan farq qiladi?',
      options: [
        'Kattalashtirilganda sifatini yo‘qotmaydi',
        'Faqat oq-qora rangda bo‘ladi',
        'Piksellardan tashkil topadi',
        'Faqat video fayllarda ishlaydi',
      ],
      correctIndex: 0,
      explanation: 'Vektor grafika matematik egri chiziqlarga asoslangani sababli istalgan o‘lchamda tiniq saqlanadi.',
    },
    {
      question: 'Bosmaxona (poligrafiya) uchun tayyorlanadigan maketlarda qaysi rang modeli ishlatiladi?',
      options: ['CMYK', 'RGB', 'HSL', 'HEX'],
      correctIndex: 0,
      explanation: 'Bosma uskunalar Cyan, Magenta, Yellow va Key (Black) bo‘yoqlaridan iborat CMYK modelida ishlaydi.',
    },
    {
      question: 'Tipografik iyerarxiyaning asosiy vazifasi nimadan iborat?',
      options: [
        'O‘quvchi e’tiborini eng muhim ma’lumotdan ikkinchi darajalisiga yo‘naltirish',
        'Barcha matnlarni bir xil kichik shriftda berish',
        'Matn rangini fon bilan bir xil qilish',
        'So‘zlar orasidagi bo‘shliqni olib tashlash',
      ],
      correctIndex: 0,
      explanation: 'To‘g‘ri o‘lcham, qalinlik va kontrast matnni tez skanerlash va tushunishni ta’minlaydi.',
    },
    {
      question: 'Brendbuk (Brandbook) hujjati tarkibiga nima kiradi?',
      options: [
        'Logotipdan foydalanish qoidalari, ranglar palitrasi va shrift tizimi',
        'Xodimlarning ta’til jadvali',
        'Server parollari ro‘yxati',
        'Soliq hisobotlari shakli',
      ],
      correctIndex: 0,
      explanation: 'Brendbuk kompaniya vizual uslubining barcha tashuvchilarda bir xil saqlanishini kafolatlaydi.',
    },
    {
      question: 'Kompozitsiyada "oq bo‘shliq" (whitespace) nima uchun muhim?',
      options: [
        'Elementlarga nafas berish va vizual fokusni kuchaytirish uchun',
        'Qog‘ozni tejash uchun',
        'Rasmlarni xiralashtirish uchun',
        'Matnni yashirish uchun',
      ],
      correctIndex: 0,
      explanation: 'Yetarli bo‘sh joy dizaynni tartibli, zamonaviy va o‘qishga qulay qiladi.',
    },
  ],
  'UI/UX dizayn': [
    {
      question: 'UX (User Experience) dizaynning asosiy maqsadi nimada?',
      options: [
        'Foydalanuvchining mahsulot bilan o‘zaro aloqasini qulay, tushunarli va samarali qilish',
        'Faqat chiroyli fon rasmi tanlash',
        'Tugmalarni iloji boricha yashirish',
        'Ko‘proq pop-up oynalar chiqarish',
      ],
      correctIndex: 0,
      explanation: 'UX foydalanuvchi ehtiyojlarini tushunish va vazifalarni minimal to‘siq bilan bajarishga xizmat qiladi.',
    },
    {
      question: 'Figma’da "Auto Layout" funksiyasi dizaynerga qanday yordam beradi?',
      options: [
        'Matn va kontent o‘zgarganda komponent o‘lchami va oraliqlarini avtomatik moslashtiradi',
        'Maketni PDF’dan Word’ga o‘giradi',
        'Foydalanuvchi parolini tekshiradi',
        '3D animatsiyani render qiladi',
      ],
      correctIndex: 0,
      explanation: 'Auto Layout moslashuvchan (responsive) tugmalar, kartalar va sahifa bo‘limlarini tez qurish imkonini beradi.',
    },
    {
      question: 'WCAG AA standarti bo‘yicha oddiy matn va fon o‘rtasidagi minimal kontrast nisbati qancha bo‘lishi kerak?',
      options: ['4.5 : 1', '1.2 : 1', '2.0 : 1', '100 : 1'],
      correctIndex: 0,
      explanation: 'Kamida 4.5:1 kontrast nisbati barcha foydalanuvchilar uchun matnning aniq o‘qilishini ta’minlaydi.',
    },
    {
      question: 'Dizayn tizimi (Design System) nima?',
      options: [
        'Qayta ishlatiladigan komponentlar, rang tokenlari va qoidalar to‘plami',
        'Bitta sahifali reklama banneri',
        'Kompyuter operatsion tizimi',
        'Video montaj dasturi',
      ],
      correctIndex: 0,
      explanation: 'Dizayn tizimi mahsulotning barcha ekranlarida yagona vizual til va tezkor ishlab chiqishni ta’minlaydi.',
    },
    {
      question: 'Usability Testing (qulaylik testi) qachon o‘tkazilgani ma’qul?',
      options: [
        'Prototip bosqichidayoq real foydalanuvchilar bilan',
        'Mahsulot sotuvdan olingandan keyin',
        'Faqat dastur kodi yozilmasdan bir yil o‘tib',
        'Hech qachon o‘tkazish shart emas',
      ],
      correctIndex: 0,
      explanation: 'Erta testlash qimmat dasturlash bosqichidan oldin interfeysdagi chalkashliklarni tuzatishga yordam beradi.',
    },
  ],
  'Ingliz tili': [
    {
      question: 'Rasmiy biznes yozishmalarida xushmuomala murojaat uchun qaysi ibora mos keladi?',
      options: ['Dear Mr. Karimov,', 'Hey dude,', 'Yo boss,', 'Sup team,'],
      correctIndex: 0,
      explanation: '"Dear [Title/Name]," rasmiy elektron xatlar va biznes muloqotining standart shaklidir.',
    },
    {
      question: 'IELTS Writing Task 2 bo‘limida yuqori ball olish uchun eng muhim mezonlardan biri qaysi?',
      options: [
        'Mantiqiy bog‘liqlik (Coherence and Cohesion) va aniq argumentlar',
        'Faqat bitta uzun jumla yozish',
        'Mavzudan chetga chiqib shaxsiy she’r yozish',
        'So‘zlar sonini 50 ta bilan cheklash',
      ],
      correctIndex: 0,
      explanation: 'Baholovchilar g‘oyalarning ravon bog‘lanishi, aniq dalillar va akademik lug‘at boyligini tekshiradi.',
    },
    {
      question: 'Qaysi jumla Present Perfect zamonida to‘g‘ri tuzilgan?',
      options: [
        'She has completed three technical courses this year.',
        'She have completing three technical courses.',
        'She is completed three technical courses yesterday.',
        'She did completes three technical courses.',
      ],
      correctIndex: 0,
      explanation: 'Present Perfect uchinchi shaxs birlikda "has + V3 (past participle)" shaklida yasaladi.',
    },
    {
      question: 'Texnik hujjatlarda "Deprecated" atamasi nimani bildiradi?',
      options: [
        'Eskirgan va kelgusida olib tashlanishi rejalashtirilgan funksiya',
        'Eng yangi va tavsiya etiladigan usul',
        'Narxi ikki barobar oshgan xizmat',
        'Xavfsizlik sertifikati',
      ],
      correctIndex: 0,
      explanation: 'Dasturlashda deprecated metodlar hali ishlashi mumkin, ammo ularning o‘rniga yangi muqobildan foydalanish tavsiya etiladi.',
    },
    {
      question: 'Ingliz tilida eshitib tushunish (Listening) ko‘nikmasini rivojlantirishning eng samarali usuli qaysi?',
      options: [
        'Faol tinglash, kalit so‘zlarni belgilash va soyali takrorlash (shadowing)',
        'Hech narsa eshitmasdan faqat lug‘at yodlash',
        'Faqat imlo qoidalarini ko‘chirib yozish',
        'Tezlikni 4 barobar oshirib o‘tkazib yuborish',
      ],
      correctIndex: 0,
      explanation: 'Shadowing va kontekstual tinglash talaffuz ritmi va nutqni tez anglash qobiliyatini kuchaytiradi.',
    },
  ],
  Matematika: [
    {
      question: 'Chiziqli algebrada ikki vektorning skalyar ko‘paytmasi nolga teng bo‘lsa, ular qanday joylashgan?',
      options: ['O‘zaro perpendikulyar (ortogonal)', 'Bir-biriga parallel', 'Teng uzunlikda', 'Nolga teng'],
      correctIndex: 0,
      explanation: 'Ikki nol bo‘lmagan vektorning skalyar ko‘paytmasi 0 bo‘lishi ular orasidagi burchak 90 gradus ekanini anglatadi.',
    },
    {
      question: 'Funksiya hosilasi (derivative) geometrik ma’noda nimani ifodalaydi?',
      options: [
        'Grafikka o‘tkazilgan urinmaning burchak koeffitsientini (o‘zgarish tezligini)',
        'Aylana uzunligini',
        'Uchburchak perimetrini',
        'Matritsa o‘lchamini',
      ],
      correctIndex: 0,
      explanation: 'Hosila funksiyaning ma’lum nuqtadagi oniy o‘zgarish tezligini va urinma qiyaligini ko‘rsatadi.',
    },
    {
      question: 'Normal taqsimotda o‘rtacha qiymat, mediana va moda qanday munosabatda bo‘ladi?',
      options: ['Uchalasi o‘zaro teng bo‘ladi', 'Moda doim nolga teng', 'Mediana o‘rtachadan ikki barobar katta', 'Ular aniqlanmaydi'],
      correctIndex: 0,
      explanation: 'Simmetrik qo‘ng‘iroqsimon normal taqsimotda o‘rtacha, mediana va moda bir nuqtada ustma-ust tushadi.',
    },
    {
      question: 'Mustaqil A va B hodisalarning birgalikda ro‘y berish ehtimoli P(A ∩ B) qanday topiladi?',
      options: ['P(A) × P(B)', 'P(A) + P(B)', 'P(A) - P(B)', 'P(A) / P(B)'],
      correctIndex: 0,
      explanation: 'Hodisalar mustaqil bo‘lganda ularning kesishish ehtimoli alohida ehtimollarning ko‘paytmasiga teng.',
    },
    {
      question: '2×2 o‘lchamli kvadrat matritsa determinantining qiymati nolga teng bo‘lsa, bu nimani bildiradi?',
      options: [
        'Matritsaning teskari matritsasi mavjud emas (singulyar)',
        'Matritsaning barcha elementlari musbat',
        'Matritsa faqat birlik matritsa bo‘ladi',
        'Tizim cheksiz bitta yechimga ega',
      ],
      correctIndex: 0,
      explanation: 'Determinant nolga teng bo‘lgan singulyar matritsalar uchun teskari matritsa aniqlanmaydi.',
    },
  ],
  Biznes: [
    {
      question: 'MVP (Minimum Viable Product) tushunchasi nimani anglatadi?',
      options: [
        'Foydalanuvchi muammosini hal qiluvchi eng asosiy funksiyalarga ega ilk mahsulot versiyasi',
        'Bozorga 5 yilda chiqadigan mukammal tizim',
        'Faqat reklama bukleti',
        'Kompaniyaning yillik soliq deklaratsiyasi',
      ],
      correctIndex: 0,
      explanation: 'MVP kam xarajat bilan bozor talabini tez tekshirish va real foydalanuvchilardan fikr yig‘ish imkonini beradi.',
    },
    {
      question: 'Agile Scrum metodologiyasida "Sprint" nima?',
      options: [
        'Aniq maqsad va natijaga qaratilgan qisqa (odatda 1–4 haftalik) ish sikli',
        'Yillik moliyaviy taftish',
        'Yugurish musobaqasi',
        'Mijozlar shikoyatlar daftari',
      ],
      correctIndex: 0,
      explanation: 'Sprintlar jamoaga mahsulotning tayyor qiymatli qismlarini muntazam yetkazib berish imkonini yaratadi.',
    },
    {
      question: 'SWOT tahlili qaysi to‘rt omilni baholashga xizmat qiladi?',
      options: [
        'Kuchli tomonlar, zaif tomonlar, imkoniyatlar va tahdidlar',
        'Sotuv, marketing, dizayn va dasturlash',
        'Kirim, chiqim, soliq va kredit',
        'Tezlik, narx, rang va shakl',
      ],
      correctIndex: 0,
      explanation: 'SWOT (Strengths, Weaknesses, Opportunities, Threats) ichki va tashqi strategik omillarni tizimli ko‘rishga yordam beradi.',
    },
    {
      question: 'KPI (Key Performance Indicators) tizimi nima uchun joriy etiladi?',
      options: [
        'Strategik maqsadlarga erishish samaradorligini o‘lchanadigan ko‘rsatkichlar orqali nazorat qilish uchun',
        'Ofis mebellarini sanash uchun',
        'Ish vaqtini sun’iy uzaytirish uchun',
        'Shartnomalarni arxivlash uchun',
      ],
      correctIndex: 0,
      explanation: 'Aniq KPI ko‘rsatkichlari jamoa va rahbariyatga natijani obyektiv baholash imkonini beradi.',
    },
    {
      question: 'B2B savdo modelida uzoq muddatli hamkorlikni ta’minlovchi asosiy omil qaysi?',
      options: [
        'Mijoz biznesiga o‘lchanadigan qiymat va ishonchli xizmat ko‘rsatish',
        'Bir martalik agressiv chegirma',
        'Shartnomani o‘qimasdan imzolash',
        'Mijoz bilan aloqani uzish',
      ],
      correctIndex: 0,
      explanation: 'Korporativ mijozlar barqarorlik, ROI va uzoq muddatli muammo yechimini qadrlaydi.',
    },
  ],
  Marketing: [
    {
      question: 'Raqamli marketingda CAC (Customer Acquisition Cost) ko‘rsatkichi nimani o‘lchaydi?',
      options: [
        'Bitta yangi mijozni jalb qilishga sarflangan o‘rtacha marketing va savdo xarajatini',
        'Veb-saytning yuklanish tezligini',
        'Xodimlarning oylik maoshini',
        'Mahsulot og‘irligini',
      ],
      correctIndex: 0,
      explanation: 'CAC = Jami jalb qilish xarajatlari / Jalb qilingan yangi mijozlar soni.',
    },
    {
      question: 'SEO (Search Engine Optimization) nimaga qaratilgan?',
      options: [
        'Saytning qidiruv tizimlarida organik (bepul) o‘rinlarini yuqoriga ko‘tarishga',
        'Faqat televizion reklama joylashtirishga',
        'Qog‘oz flayerlar tarqatishga',
        'Ijtimoiy tarmoqdagi izohlarni o‘chirishga',
      ],
      correctIndex: 0,
      explanation: 'Texnik optimizatsiya va sifatli kontent orqali sayt Google kabi qidiruv tizimlaridan maqsadli trafik oladi.',
    },
    {
      question: 'A/B testlash marketing kampaniyalarida qanday vazifani bajaradi?',
      options: [
        'Ikki xil variantni real auditoriyada solishtirib samaralirog‘ini aniqlash',
        'Reklama byudjetini bir kunda sarflab yuborish',
        'Barcha mijozlarga bir xil xabar yuborish',
        'Statistikani hisoblamaslik',
      ],
      correctIndex: 0,
      explanation: 'A/B test sarlavha, vizual yoki tugma matnining konversiyaga ta’sirini ilmiy asosda o‘lchaydi.',
    },
    {
      question: 'LTV (Lifetime Value) ko‘rsatkichi nima uchun CAC bilan solishtiriladi?',
      options: [
        'Mijoz keltiradigan umumiy daromad uni jalb qilish xarajatidan yuqori ekanini tekshirish uchun',
        'Sayt domenini tanlash uchun',
        'Ofis ijarasini to‘lash uchun',
        'Logotip rangini o‘zgartirish uchun',
      ],
      correctIndex: 0,
      explanation: 'Sog‘lom biznes modelida odatda LTV ko‘rsatkichi CAC dan kamida 3 barobar yuqori bo‘lishi maqsad qilinadi.',
    },
    {
      question: 'Kontent marketingda "Voronka" (Marketing Funnel) ning birinchi bosqichi qaysi?',
      options: ['Xabardorlik (Awareness)', 'Qayta sotuv', 'Texnik qo‘llab-quvvatlash', 'Shartnomani bekor qilish'],
      correctIndex: 0,
      explanation: 'Mijoz avvalo brend va muammo yechimi haqida xabardor bo‘ladi, so‘ngra qiziqish va xarid bosqichiga o‘tadi.',
    },
  ],
  Moliya: [
    {
      question: 'Kompaniyaning uchta asosiy moliyaviy hisobotiga qaysilar kiradi?',
      options: [
        'Balans, Foyda va zararlar hisoboti (P&L), Pul oqimlari hisoboti (Cash Flow)',
        'Kadrlar ro‘yxati, Marketing rejasi, Sayt xaritasi',
        'Soliq kodeksi, Ombordagi qoldiq, Tovar cheki',
        'Ish jadvali, Xizmat safari buyrug‘i, Bayonnoma',
      ],
      correctIndex: 0,
      explanation: 'Balans aktiv/majburiyatlarni, P&L rentabellikni, Cash Flow esa naqd pul harakatini ko‘rsatadi.',
    },
    {
      question: 'ROI (Return on Investment) formulasi nimani hisoblaydi?',
      options: [
        'Kiritilgan investitsiyaning foizdagi daromadliligini',
        'Xodimlarning o‘rtacha yoshini',
        'Bank filialining ish vaqtini',
        'Mahsulot yetkazib berish masofasini',
      ],
      correctIndex: 0,
      explanation: 'ROI = ((Sof foyda) / Investitsiya xarajati) × 100%.',
    },
    {
      question: 'Likvidlik (Liquidity) tushunchasi nimani anglatadi?',
      options: [
        'Aktivning qisqa muddatda qiymatini yo‘qotmasdan naqd pulga aylanish qobiliyatini',
        'Qarzlarning kechiktirilishini',
        'Soliq stavkasining oshishini',
        'Uskunalarning eskirishini',
      ],
      correctIndex: 0,
      explanation: 'Yuqori likvidli aktivlar kompaniyaning joriy majburiyatlarini o‘z vaqtida qoplashini ta’minlaydi.',
    },
    {
      question: 'Investitsiya portfelini diversifikatsiya qilishdan asosiy maqsad nima?',
      options: [
        'Mablag‘ni turli aktivlarga taqsimlash orqali xavf (risk)ni kamaytirish',
        'Barcha pulni bitta aksiyaga tikish',
        'Komissiya xarajatlarini ko‘paytirish',
        'Hisobot yuritmaslik',
      ],
      correctIndex: 0,
      explanation: 'Diversifikatsiya bir yo‘nalishdagi pasayishni boshqa aktivlar barqarorligi bilan muvozanatlashtiradi.',
    },
    {
      question: 'Foyda ko‘rsatayotgan kompaniya nega naqd pul tanqisligiga (Cash Gap) tushib qolishi mumkin?',
      options: [
        'Daromad qog‘ozda tan olingan, ammo mijozlardan pul hali kelib tushmagan bo‘lsa',
        'Kompaniyada hisobchi bo‘lmagani uchun emas, faqat ofis rangi tufayli',
        'Soliqlar bekor qilingani uchun',
        'Bank hisobi ochilmagani uchun',
      ],
      correctIndex: 0,
      explanation: 'Hisoblangan foyda va real pul oqimi (Cash Flow) vaqt jihatidan farq qilishi mumkin.',
    },
  ],
  Kiberxavfsizlik: [
    {
      question: 'OWASP Top 10 ro‘yxatidagi SQL Injection zaifligidan himoyalanishning eng ishonchli usuli qaysi?',
      options: [
        'Parametrlangan so‘rovlar (Prepared Statements) va kirish ma’lumotlarini tekshirish',
        'Ma’lumotlar bazasi nomini yashirish',
        'Parolni oddiy matnda saqlash',
        'Sayt rangini qora qilish',
      ],
      correctIndex: 0,
      explanation: 'Prepared Statements foydalanuvchi kiritgan qiymatni SQL buyrug‘i sifatida emas, faqat ma’lumot sifatida qayta ishlaydi.',
    },
    {
      question: 'Ikki faktorli autentifikatsiya (2FA) hisob xavfsizligini qanday oshiradi?',
      options: [
        'Paroldan tashqari ikkinchi mustaqil tasdiq (masalan, ilova kodi) talab qiladi',
        'Parol uzunligini 3 belgiga qisqartiradi',
        'Barcha foydalanuvchilarga bir xil parol beradi',
        'HTTPS protokolini o‘chiradi',
      ],
      correctIndex: 0,
      explanation: 'Parol sizib chiqqan taqdirda ham hujumchi ikkinchi tasdiq omilisiz tizimga kira olmaydi.',
    },
    {
      question: 'Eng kam imtiyoz tamoyili (Principle of Least Privilege) nimani anglatadi?',
      options: [
        'Foydalanuvchi va tizimga faqat o‘z vazifasini bajarish uchun zarur minimal huquqlar beriladi',
        'Har bir xodimga administrator huquqini berish',
        'Tizim jurnallarini o‘chirib turish',
        'Parollarni umumiy chatda yozish',
      ],
      correctIndex: 0,
      explanation: 'Minimal huquqlar hisob buzilganda yuzaga keladigan zararni keskin cheklaydi.',
    },
    {
      question: 'Fishing (Phishing) hujumining asosiy mexanizmi qanday?',
      options: [
        'Ishonchli manba niqobi ostida foydalanuvchidan maxfiy ma’lumotlarni aldab olish',
        'Server kabelini jismonan uzish',
        'Protsessorni haddan tashqari qizdirish',
        'Antivirus dasturini yangilash',
      ],
      correctIndex: 0,
      explanation: 'Fishing ijtimoiy muhandislikka tayanib, soxta xat yoki sahifalar orqali parol va karta ma’lumotlarini qo‘lga kiritadi.',
    },
    {
      question: 'Parollarni ma’lumotlar bazasida saqlashda qaysi usul standart hisoblanadi?',
      options: [
        'Kuchli xeshlash algoritmi va tuz (Salt) bilan (masalan, bcrypt yoki Argon2)',
        'Ochiq matn (Plaintext) ko‘rinishida',
        'Base64 kodlash bilan',
        'Foydalanuvchi ismi bilan bir xil qilib',
      ],
      correctIndex: 0,
      explanation: 'Bir tomonlama sekin xeshlash va salt ma’lumotlar sizib chiqqanda ham parollarni tiklashni imkonsiz qiladi.',
    },
  ],
  "Ma'lumotlar ilmi": [
    {
      question: 'Ma’lumotlar tahlilida "Ma’lumotlarni tozalash" (Data Cleaning) bosqichi nima uchun zarur?',
      options: [
        'Bo‘sh qiymatlar, dublikatlar va xato yozuvlar tahlil natijasini buzmasligi uchun',
        'Barcha jadvallarni o‘chirish uchun',
        'Grafiklarni faqat bitta rangda chizish uchun',
        'SQL so‘rovlarini sekinlashtirish uchun',
      ],
      correctIndex: 0,
      explanation: 'Sifatsiz kirish ma’lumotlari noto‘g‘ri biznes xulosalari va samarasiz modellarga olib keladi.',
    },
    {
      question: 'SQL’da ikkita jadvalni umumiy ustun bo‘yicha birlashtirish uchun qaysi operator ishlatiladi?',
      options: ['JOIN', 'DELETE', 'TRUNCATE', 'RENAME'],
      correctIndex: 0,
      explanation: 'INNER JOIN, LEFT JOIN kabi operatorlar bog‘langan jadvallardan yagona natija olish imkonini beradi.',
    },
    {
      question: 'Power BI yoki Tableau’da boshqaruv paneli (Dashboard) yaratishda asosiy qoida qaysi?',
      options: [
        'Qaror qabul qilish uchun eng muhim ko‘rsatkichlarni aniq va ortiqcha bezaksiz ko‘rsatish',
        'Bitta ekranga 50 ta murakkab 3D grafik joylashtirish',
        'Raqamlar o‘lchov birligini ko‘rsatmaslik',
        'Ma’lumotlarni yilda bir marta yangilash',
      ],
      correctIndex: 0,
      explanation: 'Samarali dashboard rahbarga 5–10 soniyada asosiy tendensiya va muammolarni ko‘rishga yordam beradi.',
    },
    {
      question: 'Korrelyatsiya va sabab-oqibat (Correlation vs Causation) o‘rtasidagi farq nimada?',
      options: [
        'Ikki ko‘rsatkichning birga o‘zgarishi biri ikkinchisini keltirib chiqarganini anglatmaydi',
        'Ular bir xil tushuncha',
        'Korrelyatsiya faqat matnlar uchun ishlatiladi',
        'Sabab-oqibatni o‘lchab bo‘lmaydi',
      ],
      correctIndex: 0,
      explanation: 'Haqiqiy sabab-oqibat aloqasini isbotlash uchun nazoratli eksperiment (A/B test) o‘tkaziladi.',
    },
    {
      question: 'Python’da jadval ko‘rinishidagi ma’lumotlarni qayta ishlash uchun eng ko‘p qo‘llaniladigan kutubxona qaysi?',
      options: ['Pandas', 'Pygame', 'Pillow', 'BeautifulSoup'],
      correctIndex: 0,
      explanation: 'Pandas DataFrame tuzilmasi ma’lumotlarni filtrlash, guruhlash va agregatsiya qilishni juda qulay qiladi.',
    },
  ],
};

export function buildCourseQuiz(courseId: string, category: CourseCategory): QuizQuestion[] {
  const bank = DOMAIN_QUIZ_BANKS[category];
  return bank.map((q, idx) => ({
    ...q,
    id: `${courseId}-q-${idx + 1}`,
  }));
}
