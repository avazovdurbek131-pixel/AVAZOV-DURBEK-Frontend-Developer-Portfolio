# Personal Portfolio Website

Zamonaviy, minimalistik va premium qora-kulrang (`#0A0A0A`, `#171717`, `#A0A0A0`, `#FFFFFF`) dizaynda yaratilgan **Frontend Developer Personal Portfolio** shabloni.

## 📁 Papka Tuzilishi

```text
portfolio/
├── index.html          # Asosiy HTML sahifa (barcha bo'limlar va placeholderlar)
├── css/
│   └── style.css       # Barcha dizayn, glassmorphism, gradient va animatsiyalar
├── js/
│   └── script.js       # Typing effekti, Owl Carousel, 3D hover, Scroll Reveal va forma tekshiruvi
├── images/
│   ├── profile/        # Hero bo'limidagi asosiy rasmingiz uchun papka
│   ├── about/          # About Me bo'limidagi rasmingiz uchun papka
│   └── projects/       # Loyihalaringiz skrinshotlari uchun papka
└── README.md           # Qo'llanma
```

## ✏️ Ma'lumotlarni Qanday O'zgartirish Mumkin?

### 1. Shaxsiy matnlar va ma'lumotlar
`index.html` faylini oching va kvadrat qavs ichidagi placeholderlarni o'z ma'lumotlaringizga almashtiring:
- `[LOGO]` — Sayt logotipi (masalan: `MUHAMMAD` yoki `DEV`)
- `[ISM FAMILIYA]` — To'liq ism va familiyangiz
- `[YOSH]`, `[SHAHAR]`, `[TA'LIM HAQIDA]`, `[TAJRIBA]`, `[EMAIL]`
- `[O‘ZIM HAQIMDA QISQACHA SHIOR]` va `[QISQACHA TANISHTIRUV MATNI]`
- **My Experience** bo'limidagi `[BOSHLAGAN YILIM]`, `[O‘RGANGAN TEXNOLOGIYALARIM]`, `[TAJRIBALARIM]`, `[ERISHGAN NATIJALARIM]`

### 2. Rasmlarni joylashtirish (Juda oson!)
Saytda rasmlar uchun maxsus avtomatik tizim qo'shilgan:
1. Rasmingizni tegishli papkaga tashlang (`images/profile/me.jpg`, `images/about/about.jpg`, `images/projects/project1.png`).
2. `index.html` ichidagi tegishli `<img>` tegining `src=""` qismiga rasm yo'lini yozing:
   ```html
   <img src="images/profile/me.jpg" alt="Profile Photo" class="profile-img d-none">
   ```
3. Sahifani yangilaganingizda `script.js` avtomatik ravishda placeholder blokini yashirib, sizning rasmingizni ko'rsatadi!

### 3. Ko'nikmalar (Skills) foizini o'zgartirish yoki yangi qo'shish
`index.html` ichidagi `#skillsContainer` qismida:
- `data-percent="95"` va `<span class="skill-percent-text">95%</span>` qiymatlarini o'zgartiring.
- Yangi texnologiya qo'shish uchun bitta `<div class="col-md-6 col-lg-3 reveal-up">...</div>` blokini nusxalab pastiga qo'ying.

### 4. Yangi loyiha (Project) qo'shish
`index.html` ichidagi `.projects-carousel` bo'limida bitta `<div class="item">...</div>` blokini nusxalab, rasm, nom, tavsif va `href="..."` havolasini yangilang.

## 📩 Contact Formni Real Emailga Ulash (Backend / Formspree)
Hozirda form submit qilinganda JavaScript orqali validatsiya va muvaffaqiyatli xabar animatsiyasi ishlaydi. Xabarlar to'g'ridan-to'g'ri emailingizga kelishi uchun:
1. **Formspree.io** (bepul) saytidan ro'yxatdan o'ting va yangi forma yarating.
2. Olingan URL manzilini `index.html` dagi `<form id="contactForm" action="https://formspree.io/f/SIZNING_ID" method="POST">` qismiga qo'shing va `script.js` dagi `e.preventDefault()` qismini olib tashlang (yoki `fetch()` orqali yuboring).
