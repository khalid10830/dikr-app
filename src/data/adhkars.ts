import type { AdhkarCategory, AuthenticDikr } from '../types';

/**
 * Curated offline corpus of 45 authentic Adhkar from the Noble Quran and
 * authenticated Hadith (Sahih / Hasan) as compiled in Hisn al-Muslim.
 * Weak or disputed narrations are strictly excluded.
 */
export const AUTHENTIC_ADHKARS: AuthenticDikr[] = [
  // =========================================================================
  // 1. QURANIC ESSENTIALS (Morning / Evening / After Prayer / Sleep)
  // =========================================================================
  {
    id: 'ayat-al-kursi',
    categories: ['morning', 'evening', 'after_prayer', 'sleep'],
    title: {
      fr: 'Ayat al-Kursi (Verset du Trône)',
      en: 'Ayat al-Kursi (Verse of the Throne)',
      ar: 'آية الكرسي',
    },
    arabic:
      'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration:
      "Allahu la ilaha illa Huwa al-Hayyu al-Qayyum, la ta'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard, man dha alladhi yashfa'u 'indahu illa bi-idhnih, ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi-shay'in min 'ilmihi illa bi-ma sha'a, wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifzhuhuma wa Huwal-'Aliyyul-'Azim.",
    translation: {
      fr: "Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission ? Il connaît leur passé et leur futur. Et, de Sa science, ils n'embrassent que ce qu'Il veut. Son Trône (Kursi) déborde les cieux et la terre, dont la garde ne Lui coûte aucune peine. Et Il est le Très Haut, le Très Grand.",
      en: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    },
    segments: [
      {
        ar: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        translit: 'Allahu la ilaha illa Huwa al-Hayyu al-Qayyum',
        fr: 'Allah ! Point de divinité à part Lui, le Vivant, le Subsistant.',
        en: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer.',
      },
      {
        ar: 'لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
        translit: "La ta'khudhuhu sinatun wa la nawm",
        fr: 'Ni somnolence ni sommeil ne Le saisissent.',
        en: 'Neither drowsiness overtakes Him nor sleep.',
      },
      {
        ar: 'لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
        translit: 'Lahu ma fis-samawati wa ma fil-ard',
        fr: 'À Lui appartient tout ce qui est dans les cieux et sur la terre.',
        en: 'To Him belongs whatever is in the heavens and on the earth.',
      },
      {
        ar: 'مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ',
        translit: "Man dha alladhi yashfa'u 'indahu illa bi-idhnih",
        fr: 'Qui peut intercéder auprès de Lui sans Sa permission ?',
        en: 'Who can intercede with Him except by His permission?',
      },
      {
        ar: 'يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ',
        translit: "Ya'lamu ma bayna aydihim wa ma khalfahum",
        fr: 'Il connaît leur passé et leur futur.',
        en: 'He knows what is before them and what will be after them.',
      },
      {
        ar: 'وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ',
        translit: "Wa la yuhituna bi-shay'in min 'ilmihi illa bi-ma sha'a",
        fr: "De Sa science, ils n'embrassent que ce qu'Il veut.",
        en: 'They encompass nothing of His knowledge except what He wills.',
      },
      {
        ar: 'وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ',
        translit: "Wasi'a kursiyyuhus-samawati wal-ard",
        fr: 'Son Kursi englobe les cieux et la terre.',
        en: 'His Kursi extends over the heavens and the earth.',
      },
      {
        ar: 'وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        translit: "Wa la ya'uduhu hifzhuhuma wa Huwal-'Aliyyul-'Azim",
        fr: 'Leur garde ne Lui coûte aucune peine, et Il est le Très Haut, le Très Grand.',
        en: 'Their preservation tires Him not. And He is the Most High, the Most Great.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: "Coran (Al-Baqarah 2:255) • Sahih al-Bukhari 2311 • An-Nasa'i al-Kubra 9848 • Al-Hakim 1/562 (Sahih)",
      en: "Quran (Al-Baqarah 2:255) • Sahih al-Bukhari 2311 • An-Nasa'i al-Kubra 9848 • Al-Hakim 1/562 (Sahih)",
      ar: 'سورة البقرة (٢٥٥) • صحيح البخاري ٢٣١١ • السنن الكبرى للنسائي ٩٨٤٨ • المستدرك للحاكم ١/٥٦٢ (صحيح)',
    },
    authenticity: 'quran',
    virtue: {
      fr: "Celui qui le récite le matin est protégé jusqu'au soir ; le soir, jusqu'au matin ; après chaque prière obligatoire, rien ne l'empêche d'entrer au Paradis si ce n'est la mort.",
      en: 'Whoever recites it in the morning is protected until evening; in the evening, until morning; and after each obligatory prayer, nothing prevents them from Paradise except death.',
      ar: 'من قرأها حين يصبح أُجير من الجن حتى يمسي، ومن قرأها دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت.',
    },
    isQuran: true,
  },

  {
    id: 'surah-al-ikhlas',
    categories: ['morning', 'evening', 'after_prayer', 'sleep'],
    title: {
      fr: 'Sourate Al-Ikhlas',
      en: 'Surah Al-Ikhlas',
      ar: 'سورة الإخلاص',
    },
    arabic:
      'قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    transliteration:
      'Qul Huwa Allahu Ahad, Allahu as-Samad, lam yalid wa lam yulad, wa lam yakun lahu kufuwan ahad.',
    translation: {
      fr: "Dis : « Il est Allah, Unique. Allah, le Seul à être imploré pour ce que nous désirons. Il n'a jamais engendré, n'a pas été engendré non plus. Et nul n'est égal à Lui. »",
      en: 'Say: "He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."',
    },
    segments: [
      {
        ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        translit: 'Qul Huwa Allahu Ahad',
        fr: 'Dis : Il est Allah, Unique.',
        en: 'Say: He is Allah, the One.',
      },
      {
        ar: 'اللَّهُ الصَّمَدُ',
        translit: 'Allahu as-Samad',
        fr: 'Allah, le Seul à être imploré (As-Samad).',
        en: 'Allah, the Eternal Refuge.',
      },
      {
        ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        translit: 'Lam yalid wa lam yulad',
        fr: "Il n'a jamais engendré et n'a pas été engendré.",
        en: 'He neither begets nor is born.',
      },
      {
        ar: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
        translit: 'Wa lam yakun lahu kufuwan ahad',
        fr: "Et nul n'est égal à Lui.",
        en: 'Nor is there to Him any equivalent.',
      },
    ],
    recommendedCount: 3,
    countByCategory: {
      morning: 3,
      evening: 3,
      sleep: 3,
      after_prayer: 1,
    },
    source: {
      fr: 'Coran (Al-Ikhlas 112:1-4) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      en: 'Quran (Al-Ikhlas 112:1-4) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      ar: 'سورة الإخلاص (١-٤) • أبو داود ٥٠٨٢ • الترمذي ٣٥٧٥ • البخاري ٥٠١٧',
    },
    authenticity: 'quran',
    virtue: {
      fr: 'Récitée 3 fois matin et soir avec Al-Falaq et An-Nas, elle suffit contre tout mal. Elle équivaut au tiers du Coran.',
      en: 'Recited 3 times morning and evening with Al-Falaq and An-Nas, it suffices against all harm. It equals a third of the Quran.',
      ar: 'من قرأها مع المعوذتين ثلاثاً حين يصبح وحين يمسي كفته من كل شيء، وهي تعدل ثلث القرآن.',
    },
    isQuran: true,
  },

  {
    id: 'surah-al-falaq',
    categories: ['morning', 'evening', 'after_prayer', 'sleep'],
    title: {
      fr: 'Sourate Al-Falaq',
      en: 'Surah Al-Falaq',
      ar: 'سورة الفلق',
    },
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِنْ شَرِّ مَا خَلَقَ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    transliteration:
      "Qul a'udhu bi-Rabbil-falaq, min sharri ma khalaq, wa min sharri ghasiqin idha waqab, wa min sharrin-naffathati fil-'uqad, wa min sharri hasidin idha hasad.",
    translation: {
      fr: "Dis : « Je cherche protection auprès du Seigneur de l'aube naissante, contre le mal des êtres qu'Il a créés, contre le mal de l'obscurité quand elle s'approfondit, contre le mal de celles qui soufflent sur les nœuds, et contre le mal de l'envieux quand il envie. »",
      en: 'Say: "I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies."',
    },
    segments: [
      {
        ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        translit: "Qul a'udhu bi-Rabbil-falaq",
        fr: "Dis : Je cherche protection auprès du Seigneur de l'aube.",
        en: 'Say: I seek refuge in the Lord of daybreak.',
      },
      {
        ar: 'مِنْ شَرِّ مَا خَلَقَ',
        translit: 'Min sharri ma khalaq',
        fr: "Contre le mal de ce qu'Il a créé.",
        en: 'From the evil of that which He created.',
      },
      {
        ar: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        translit: 'Wa min sharri ghasiqin idha waqab',
        fr: "Et contre le mal de l'obscurité quand elle s'étend.",
        en: 'And from the evil of darkness when it settles.',
      },
      {
        ar: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
        translit: "Wa min sharrin-naffathati fil-'uqad",
        fr: 'Et contre le mal de celles qui soufflent sur les nœuds.',
        en: 'And from the evil of the blowers in knots.',
      },
      {
        ar: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        translit: 'Wa min sharri hasidin idha hasad',
        fr: "Et contre le mal de l'envieux quand il envie.",
        en: 'And from the evil of an envier when he envies.',
      },
    ],
    recommendedCount: 3,
    countByCategory: {
      morning: 3,
      evening: 3,
      sleep: 3,
      after_prayer: 1,
    },
    source: {
      fr: 'Coran (Al-Falaq 113:1-5) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      en: 'Quran (Al-Falaq 113:1-5) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      ar: 'سورة الفلق (١-٥) • أبو داود ٥٠٨٢ • الترمذي ٣٥٧٥ • البخاري ٥٠١٧',
    },
    authenticity: 'quran',
    virtue: {
      fr: "L'une des deux sourates protectrices (Al-Mu'awwidhatayn), suffisante contre tout mal matin, soir et avant le sommeil.",
      en: "One of the two chapters of refuge (Al-Mu'awwidhatayn), sufficing against all harm morning, evening, and before sleep.",
      ar: 'إحدى المعوذتين، تكفي قارئها من كل شيء ثلاثاً صباحاً ومساءً وعند النوم.',
    },
    isQuran: true,
  },

  {
    id: 'surah-an-nas',
    categories: ['morning', 'evening', 'after_prayer', 'sleep'],
    title: {
      fr: 'Sourate An-Nas',
      en: 'Surah An-Nas',
      ar: 'سورة الناس',
    },
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ',
    transliteration:
      "Qul a'udhu bi-Rabbin-nas, Malikin-nas, Ilahin-nas, min sharril-waswasil-khannas, alladhi yuwaswisu fi sudurin-nas, minal-jinnati wan-nas.",
    translation: {
      fr: "Dis : « Je cherche protection auprès du Seigneur des hommes, le Souverain des hommes, Dieu des hommes, contre le mal du mauvais conseiller furtif, qui souffle le mal dans les poitrines des hommes, qu'il soit djinn ou être humain. »",
      en: 'Say: "I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers into the breasts of mankind, from among the jinn and mankind."',
    },
    segments: [
      {
        ar: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
        translit: "Qul a'udhu bi-Rabbin-nas",
        fr: 'Dis : Je cherche protection auprès du Seigneur des hommes.',
        en: 'Say: I seek refuge in the Lord of mankind.',
      },
      {
        ar: 'مَلِكِ النَّاسِ إِلَهِ النَّاسِ',
        translit: 'Malikin-nas, Ilahin-nas',
        fr: 'Le Souverain des hommes, Dieu des hommes.',
        en: 'The Sovereign of mankind, the God of mankind.',
      },
      {
        ar: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        translit: 'Min sharril-waswasil-khannas',
        fr: 'Contre le mal du mauvais conseiller furtif.',
        en: 'From the evil of the retreating whisperer.',
      },
      {
        ar: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
        translit: 'Alladhi yuwaswisu fi sudurin-nas',
        fr: 'Qui souffle le mal dans les poitrines des hommes.',
        en: 'Who whispers into the breasts of mankind.',
      },
      {
        ar: 'مِنَ الْجِنَّةِ وَالنَّاسِ',
        translit: 'Minal-jinnati wan-nas',
        fr: "Qu'il soit djinn ou être humain.",
        en: 'From among the jinn and mankind.',
      },
    ],
    recommendedCount: 3,
    countByCategory: {
      morning: 3,
      evening: 3,
      sleep: 3,
      after_prayer: 1,
    },
    source: {
      fr: 'Coran (An-Nas 114:1-6) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      en: 'Quran (An-Nas 114:1-6) • Abu Dawud 5082 • At-Tirmidhi 3575 • Bukhari 5017',
      ar: 'سورة الناس (١-٦) • أبو داود ٥٠٨٢ • الترمذي ٣٥٧٥ • البخاري ٥٠١٧',
    },
    authenticity: 'quran',
    virtue: {
      fr: 'Protection contre les insufflations du diable et le mal des djinns et des hommes.',
      en: 'Refuge against the whisperings of Shaytan and harm from jinn and mankind.',
      ar: 'المعوذة الثانية للتحصين من وساوس الشيطان ومن شر الجنة والناس.',
    },
    isQuran: true,
  },

  // =========================================================================
  // 2. MORNING SPECIFIC
  // =========================================================================
  {
    id: 'morning-asbahna-mulk',
    categories: ['morning'],
    title: {
      fr: 'La royauté appartient à Allah (Matin)',
      en: 'We Have Reached Morning & Dominion is Allah’s',
      ar: 'أصبحنا وأصبح الملك لله',
    },
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    transliteration:
      "Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir. Rabbi as'aluka khayra ma fi hadhal-yawmi wa khayra ma ba'dah, wa a'udhu bika min sharri ma fi hadhal-yawmi wa sharri ma ba'dah. Rabbi a'udhu bika minal-kasali wa su'il-kibar. Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr.",
    translation: {
      fr: "Nous voici au matin et la royauté appartient à Allah, et louange à Allah. Point de divinité digne d'adoration sauf Allah, Seul sans associé. À Lui la royauté, à Lui la louange et Il est Omnipotent. Seigneur, je Te demande le bien de ce jour et le bien de ce qui le suit, et je cherche refuge auprès de Toi contre le mal de ce jour et le mal de ce qui le suit. Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse. Seigneur, je cherche refuge auprès de Toi contre le châtiment du Feu et le châtiment de la tombe.",
      en: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this day and the good of what follows it, and I take refuge in You from the evil of this day and the evil of what follows it. My Lord, I take refuge in You from laziness and senility. My Lord, I take refuge in You from torment in the Fire and punishment in the grave.',
    },
    segments: [
      {
        ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
        translit: 'Asbahna wa asbahal-mulku lillah, wal-hamdu lillah',
        fr: 'Nous voici au matin, la royauté et la louange appartiennent à Allah.',
        en: 'We have reached morning, and sovereignty and praise belong to Allah.',
      },
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        translit: 'La ilaha illAllahu wahdahu la sharika lah',
        fr: 'Point de divinité sauf Allah, Seul sans associé.',
        en: 'None has the right to be worshipped except Allah, alone without partner.',
      },
      {
        ar: 'لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        translit: "Lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir",
        fr: 'À Lui la royauté et la louange, et Il est Omnipotent.',
        en: 'To Him belongs sovereignty and praise, and He is over all things omnipotent.',
      },
      {
        ar: 'رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ',
        translit: "Rabbi as'aluka khayra ma fi hadhal-yawmi wa khayra ma ba'dah",
        fr: 'Seigneur, je Te demande le bien de ce jour et de ce qui le suit.',
        en: 'My Lord, I ask You for the good of this day and what follows it.',
      },
      {
        ar: 'وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
        translit: "Wa a'udhu bika min sharri ma fi hadhal-yawmi wa sharri ma ba'dah",
        fr: 'Et je cherche refuge auprès de Toi contre le mal de ce jour et ce qui le suit.',
        en: 'And I seek refuge in You from the evil of this day and what follows it.',
      },
      {
        ar: 'رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ',
        translit: "Rabbi a'udhu bika minal-kasali wa su'il-kibar",
        fr: 'Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse.',
        en: 'My Lord, I seek refuge in You from laziness and senility.',
      },
      {
        ar: 'رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
        translit: "Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr",
        fr: 'Seigneur, je cherche refuge auprès de Toi contre le châtiment du Feu et de la tombe.',
        en: 'My Lord, I seek refuge in You from torment in the Fire and in the grave.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih Muslim 2723',
      en: 'Sahih Muslim 2723',
      ar: 'صحيح مسلم ٢٧٢٣',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Invocation complète que le Prophète ﷺ récitait chaque matin pour demander le bien du jour et la protection.',
      en: 'A comprehensive supplication the Prophet ﷺ recited every morning seeking the day’s good and protection.',
      ar: 'كان النبي ﷺ يقوله إذا أصبح طلباً لخير اليوم والاستعاذة من شره ومن الكسل وعذاب النار والقبر.',
    },
  },

  {
    id: 'morning-bika-asbahna',
    categories: ['morning'],
    title: {
      fr: "Par Toi nous entrons dans le matin",
      en: 'By You We Enter the Morning',
      ar: 'اللهم بك أصبحنا',
    },
    arabic:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration:
      'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur.',
    translation: {
      fr: "Ô Allah, c'est par Toi que nous entrons dans le matin, par Toi que nous entrons dans le soir, par Toi que nous vivons, par Toi que nous mourons, et vers Toi est la résurrection.",
      en: 'O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die, and unto You is our resurrection.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا',
        translit: 'Allahumma bika asbahna wa bika amsayna',
        fr: 'Ô Allah, par Toi nous entrons dans le matin et dans le soir.',
        en: 'O Allah, by You we reach morning and by You we reach evening.',
      },
      {
        ar: 'وَبِكَ نَحْيَا وَبِكَ نَمُوتُ',
        translit: 'Wa bika nahya wa bika namutu',
        fr: 'Par Toi nous vivons et par Toi nous mourons.',
        en: 'By You we live and by You we die.',
      },
      {
        ar: 'وَإِلَيْكَ النُّشُورُ',
        translit: 'Wa ilaykan-nushur',
        fr: 'Et vers Toi est la résurrection.',
        en: 'And unto You is our resurrection.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'At-Tirmidhi 3391 • Abu Dawud 5068 (Sahih)',
      en: 'At-Tirmidhi 3391 • Abu Dawud 5068 (Sahih)',
      ar: 'سنن الترمذي ٣٣٩١ • سنن أبي داود ٥٠٦٨ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "Enseignée par le Prophète ﷺ à ses compagnons pour ouvrir la journée en se remettant entièrement à Allah.",
      en: 'Taught by the Prophet ﷺ to his Companions to begin the day in complete reliance on Allah.',
      ar: 'كان النبي ﷺ يعلم أصحابه أن يقولوه حين يصبحون إقراراً بالتوكل التام على الله.',
    },
  },

  {
    id: 'morning-fitrat-islam',
    categories: ['morning'],
    title: {
      fr: "Sur la saine nature de l'Islam (Matin)",
      en: 'Upon the Natural Religion of Islam (Morning)',
      ar: 'أصبحنا على فطرة الإسلام',
    },
    arabic:
      'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    transliteration:
      "Asbahna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallAllahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin.",
    translation: {
      fr: "Nous voici au matin sur la saine nature de l'Islam, sur la parole de la sincérité (Lâ ilâha illAllâh), sur la religion de notre Prophète Muhammad ﷺ et sur la voie de notre père Ibrahim, pur monothéiste et soumis, qui n'était point parmi les associateurs.",
      en: 'We rise upon the fitrah of Islam, the word of pure faith, the religion of our Prophet Muhammad ﷺ, and the way of our forefather Ibrahim, who was upright and Muslim, and not of the polytheists.',
    },
    segments: [
      {
        ar: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ',
        translit: "Asbahna 'ala fitratil-Islam wa 'ala kalimatil-ikhlas",
        fr: "Nous voici au matin sur la nature de l'Islam et la parole de sincérité.",
        en: 'We rise upon the fitrah of Islam and the word of pure faith.',
      },
      {
        ar: 'وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
        translit: "Wa 'ala dini nabiyyina Muhammadin sallAllahu 'alayhi wa sallam",
        fr: 'Et sur la religion de notre Prophète Muhammad ﷺ.',
        en: 'And upon the religion of our Prophet Muhammad ﷺ.',
      },
      {
        ar: 'وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
        translit: "Wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin",
        fr: "Et sur la voie de notre père Ibrahim, pur monothéiste soumis, non associateur.",
        en: 'And upon the way of our father Ibrahim, upright and Muslim, not a polytheist.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: "Musnad Ahmad 15360 • An-Nasa'i 'Amal al-Yawm 1 (Sahih)",
      en: "Musnad Ahmad 15360 • An-Nasa'i 'Amal al-Yawm 1 (Sahih)",
      ar: 'مسند أحمد ١٥٣٦٠ • عمل اليوم والليلة للنسائي ١ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Renouvelle chaque matin le pacte du monothéisme pur (Tawhid) et de la fidélité à la Sunnah.',
      en: 'Renews every morning the covenant of pure monotheism (Tawhid) and adherence to the Sunnah.',
      ar: 'تجديد لعهد التوحيد والفطرة السليمة والاتباع كل صباح.',
    },
  },

  {
    id: 'morning-adada-khalqihi',
    categories: ['morning'],
    title: {
      fr: 'Gloire à Allah autant que Ses créatures',
      en: 'Glory to Allah by the Number of His Creation',
      ar: 'سبحان الله وبحمده عدد خلقه',
    },
    arabic:
      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ',
    transliteration:
      "SubhanAllahi wa bihamdihi, 'adada khalqihi, wa rida nafsihi, wa zinata 'arshihi, wa midada kalimatih.",
    translation: {
      fr: "Gloire et louange à Allah autant de fois qu'il existe de créatures, autant qu'Il en est satisfait, du poids de Son Trône et autant que l'encre nécessaire à l'écriture de Ses paroles.",
      en: 'Glory is to Allah and praise is to Him, by the multitude of His creation, by His pleasure, by the weight of His Throne, and by the extent of His words.',
    },
    segments: [
      {
        ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        translit: 'SubhanAllahi wa bihamdihi',
        fr: 'Gloire et louange à Allah.',
        en: 'Glory and praise be to Allah.',
      },
      {
        ar: 'عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ',
        translit: "'Adada khalqihi wa rida nafsihi",
        fr: "Autant que le nombre de Ses créatures et selon Sa satisfaction.",
        en: 'By the number of His creation and by His pleasure.',
      },
      {
        ar: 'وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ',
        translit: "Wa zinata 'arshihi wa midada kalimatih",
        fr: "Du poids de Son Trône et autant que l'encre de Ses paroles.",
        en: 'By the weight of His Throne and the ink of His words.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: 'Sahih Muslim 2726',
      en: 'Sahih Muslim 2726',
      ar: 'صحيح مسلم ٢٧٢٦',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Le Prophète ﷺ a dit à Juwayriyah que ces 4 paroles dites 3 fois le matin pèsent plus lourd que des heures de dhikr.',
      en: 'The Prophet ﷺ told Juwayriyah that these four phrases said 3 times in the morning outweigh hours of remembrance.',
      ar: 'قال النبي ﷺ لجويرية: لقد قلت بعدك أربع كلمات ثلاث مرات لو وزنت بما قلت منذ اليوم لوزنتهن.',
    },
  },

  {
    id: 'morning-ilman-nafian',
    categories: ['morning'],
    title: {
      fr: 'Demande de science utile (Après le Fajr)',
      en: 'Asking for Beneficial Knowledge (After Fajr)',
      ar: 'اللهم إني أسألك علماً نافعاً',
    },
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    translation: {
      fr: 'Ô Allah, je Te demande une science utile, une subsistance licite et pure, et une œuvre agréée.',
      en: 'O Allah, I ask You for beneficial knowledge, goodly provision, and deeds that will be accepted.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا',
        translit: "Allahumma inni as'aluka 'ilman nafi'an",
        fr: 'Ô Allah, je Te demande une science utile.',
        en: 'O Allah, I ask You for beneficial knowledge.',
      },
      {
        ar: 'وَرِزْقًا طَيِّبًا',
        translit: 'Wa rizqan tayyiban',
        fr: 'Et une subsistance pure et licite.',
        en: 'And goodly, pure provision.',
      },
      {
        ar: 'وَعَمَلًا مُتَقَبَّلًا',
        translit: "Wa 'amalan mutaqabbalan",
        fr: 'Et une œuvre agréée.',
        en: 'And deeds that are accepted.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sunan Ibn Majah 925 (Sahih)',
      en: 'Sunan Ibn Majah 925 (Sahih)',
      ar: 'سنن ابن ماجه ٩٢٥ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Le Prophète ﷺ récitait cette invocation chaque matin après le salut final de la prière du Fajr.',
      en: 'The Prophet ﷺ used to say this supplication every morning right after the salam of Fajr prayer.',
      ar: 'كان النبي ﷺ يقولها إذا صلى الصبح حين يسلم.',
    },
  },

  // =========================================================================
  // 3. SHARED MORNING & EVENING
  // =========================================================================
  {
    id: 'sayyid-al-istighfar',
    categories: ['morning', 'evening'],
    title: {
      fr: 'Sayyid al-Istighfar (Maître du pardon)',
      en: 'Sayyid al-Istighfar (Master of Seeking Forgiveness)',
      ar: 'سيد الاستغفار',
    },
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bi-ni'matika 'alayya, wa abu'u bi-dhanbi, faghfir li fa-innahu la yaghfirudh-dhunuba illa Anta.",
    translation: {
      fr: "Ô Allah, Tu es mon Seigneur, point de divinité sauf Toi. Tu m'as créé et je suis Ton serviteur. Je me tiens à Ton pacte et à Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal de ce que j'ai commis. Je reconnais Tes bienfaits envers moi et je reconnais mon péché. Pardonne-moi donc, car nul ne pardonne les péchés si ce n'est Toi.",
      en: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I take refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ',
        translit: 'Allahumma Anta Rabbi la ilaha illa Anta',
        fr: 'Ô Allah, Tu es mon Seigneur, point de divinité sauf Toi.',
        en: 'O Allah, You are my Lord, none has the right to be worshipped except You.',
      },
      {
        ar: 'خَلَقْتَنِي وَأَنَا عَبْدُكَ',
        translit: "Khalaqtani wa ana 'abduka",
        fr: "Tu m'as créé et je suis Ton serviteur.",
        en: 'You created me and I am Your servant.',
      },
      {
        ar: 'وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
        translit: "Wa ana 'ala 'ahdika wa wa'dika mastata'tu",
        fr: 'Je respecte Ton pacte et Ta promesse autant que je le peux.',
        en: 'And I abide to Your covenant and promise as best I can.',
      },
      {
        ar: 'أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ',
        translit: "A'udhu bika min sharri ma sana'tu",
        fr: "Je cherche refuge auprès de Toi contre le mal de ce que j'ai fait.",
        en: 'I seek refuge in You from the evil of what I have done.',
      },
      {
        ar: 'أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي',
        translit: "Abu'u laka bi-ni'matika 'alayya wa abu'u bi-dhanbi",
        fr: 'Je reconnais Tes bienfaits sur moi et je reconnais mon péché.',
        en: 'I acknowledge Your favor upon me and I acknowledge my sin.',
      },
      {
        ar: 'فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
        translit: 'Faghfir li fa-innahu la yaghfirudh-dhunuba illa Anta',
        fr: "Pardonne-moi, car nul ne pardonne les péchés si ce n'est Toi.",
        en: 'So forgive me, for none forgives sins except You.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 6306',
      en: 'Sahih al-Bukhari 6306',
      ar: 'صحيح البخاري ٦٣٠٦',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Celui qui la récite le jour avec conviction et meurt avant le soir, ou la nuit et meurt avant le matin, est parmi les gens du Paradis.',
      en: 'Whoever recites it with conviction during the day and dies before evening, or at night and dies before morning, will be among the people of Paradise.',
      ar: 'من قالها من النهار موقناً بها فمات من يومه قبل أن يمسي فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها فمات قبل أن يصبح فهو من أهل الجنة.',
    },
  },

  {
    id: 'bismillah-la-yadurru',
    categories: ['morning', 'evening', 'protection'],
    title: {
      fr: "Au nom d'Allah, rien ne peut nuire",
      en: 'In the Name of Allah, Nothing Can Harm',
      ar: 'بسم الله الذي لا يضر مع اسمه شيء',
    },
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      "Bismillahi alladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim.",
    translation: {
      fr: "Au nom d'Allah, Tel qu'avec Son nom rien sur terre ni dans le ciel ne peut nuire, et Il est l'Audient, l'Omniscient.",
      en: 'In the Name of Allah, with whose Name nothing on earth or in the heaven can cause harm, and He is the All-Hearing, the All-Knowing.',
    },
    segments: [
      {
        ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ',
        translit: "Bismillahi alladhi la yadurru ma'as-mihi shay'un",
        fr: "Au nom d'Allah avec Lequel rien ne peut nuire.",
        en: 'In the Name of Allah with whose Name nothing can harm.',
      },
      {
        ar: 'فِي الْأَرْضِ وَلَا فِي السَّمَاءِ',
        translit: "Fil-ardi wa la fis-sama'i",
        fr: 'Sur terre ni dans le ciel.',
        en: 'On earth nor in the heaven.',
      },
      {
        ar: 'وَهُوَ السَّمِيعُ الْعَلِيمُ',
        translit: "Wa Huwas-Sami'ul-'Alim",
        fr: "Et Il est l'Audient, l'Omniscient.",
        en: 'And He is the All-Hearing, the All-Knowing.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: 'Abu Dawud 5088 • At-Tirmidhi 3388 (Sahih)',
      en: 'Abu Dawud 5088 • At-Tirmidhi 3388 (Sahih)',
      ar: 'سنن أبي داود ٥٠٨٨ • سنن الترمذي ٣٣٨٨ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Celui qui la dit 3 fois chaque matin et chaque soir ne sera atteint par aucun mal subit.',
      en: 'Whoever recites it 3 times every morning and evening will not be afflicted by any sudden harm.',
      ar: 'من قالها ثلاثاً إذا أصبح وثلاثاً إذا أمسى لم يضره شيء.',
    },
  },

  {
    id: 'raditu-billahi',
    categories: ['morning', 'evening'],
    title: {
      fr: "J'agrée Allah comme Seigneur",
      en: 'I Am Pleased With Allah as My Lord',
      ar: 'رضيت بالله رباً',
    },
    arabic:
      'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration:
      "Raditu billahi Rabban, wa bil-Islami dinan, wa bi-Muhammadin sallAllahu 'alayhi wa sallam nabiyyan.",
    translation: {
      fr: "J'agrée Allah comme Seigneur, l'Islam comme religion et Muhammad ﷺ comme Prophète.",
      en: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.',
    },
    segments: [
      {
        ar: 'رَضِيتُ بِاللَّهِ رَبًّا',
        translit: 'Raditu billahi Rabban',
        fr: "J'agrée Allah comme Seigneur.",
        en: 'I am pleased with Allah as my Lord.',
      },
      {
        ar: 'وَبِالْإِسْلَامِ دِينًا',
        translit: 'Wa bil-Islami dinan',
        fr: "Et l'Islam comme religion.",
        en: 'And with Islam as my religion.',
      },
      {
        ar: 'وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
        translit: "Wa bi-Muhammadin sallAllahu 'alayhi wa sallam nabiyyan",
        fr: 'Et Muhammad ﷺ comme Prophète.',
        en: 'And with Muhammad ﷺ as my Prophet.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: "Musnad Ahmad 18967 • Abu Dawud 5072 • An-Nasa'i 'Amal al-Yawm 4 (Hasan)",
      en: "Musnad Ahmad 18967 • Abu Dawud 5072 • An-Nasa'i 'Amal al-Yawm 4 (Hasan)",
      ar: 'مسند أحمد ١٨٩٦٧ • أبو داود ٥٠٧٢ • عمل اليوم والليلة للنسائي ٤ (حسن)',
    },
    authenticity: 'hasan',
    virtue: {
      fr: "Allah s'est engagé à satisfaire au Jour de la Résurrection celui qui la prononce 3 fois matin et soir.",
      en: 'Allah has promised to please on the Day of Resurrection whoever says it 3 times morning and evening.',
      ar: 'من قالها ثلاثاً حين يصبح وحين يمسي كان حقاً على الله أن يرضيه يوم القيامة.',
    },
  },

  {
    id: 'ya-hayyu-ya-qayyum',
    categories: ['morning', 'evening'],
    title: {
      fr: 'Ô Vivant, Ô Subsistant',
      en: 'O Ever-Living, O Sustainer',
      ar: 'يا حي يا قيوم برحمتك أستغيث',
    },
    arabic:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    transliteration:
      "Ya Hayyu ya Qayyum, bi-rahmatika astaghith, aslih li sha'ni kullahu wa la takilni ila nafsi tarfata 'ayn.",
    translation: {
      fr: "Ô le Vivant, Ô Celui qui subsiste par Lui-même, j'implore secours par Ta miséricorde. Réforme toute ma situation et ne m'abandonne pas à moi-même ne serait-ce que le temps d'un clin d'œil.",
      en: 'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all of my affairs and do not leave me to myself even for the blink of an eye.',
    },
    segments: [
      {
        ar: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
        translit: 'Ya Hayyu ya Qayyum bi-rahmatika astaghith',
        fr: "Ô Vivant, Ô Subsistant, j'implore secours par Ta miséricorde.",
        en: 'O Ever-Living, O Sustainer, in Your mercy I seek relief.',
      },
      {
        ar: 'أَصْلِحْ لِي شَأْنِي كُلَّهُ',
        translit: "Aslih li sha'ni kullahu",
        fr: 'Réforme toute ma situation.',
        en: 'Rectify all of my affairs.',
      },
      {
        ar: 'وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
        translit: "Wa la takilni ila nafsi tarfata 'ayn",
        fr: "Et ne m'abandonne pas à moi-même un seul clin d'œil.",
        en: 'And do not leave me to myself even for the blink of an eye.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: "An-Nasa'i al-Kubra 10405 • Al-Hakim 1/545 (Hasan)",
      en: "An-Nasa'i al-Kubra 10405 • Al-Hakim 1/545 (Hasan)",
      ar: 'السنن الكبرى للنسائي ١٠٤٠٥ • المستدرك للحاكم ١/٥٤٥ (حسن)',
    },
    authenticity: 'hasan',
    virtue: {
      fr: 'Recommandée par le Prophète ﷺ à sa fille Fatima (qu’Allah l’agrée) chaque matin et chaque soir.',
      en: 'Recommended by the Prophet ﷺ to his daughter Fatimah (may Allah be pleased with her) every morning and evening.',
      ar: 'وصية النبي ﷺ لابنته فاطمة رضي الله عنها أن تقولها حين تصبح وحين تمسي.',
    },
  },

  {
    id: 'allahumma-afini',
    categories: ['morning', 'evening'],
    title: {
      fr: 'Demande de santé et de préservation',
      en: 'Asking for Well-Being in Body, Hearing & Sight',
      ar: 'اللهم عافني في بدني',
    },
    arabic:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي لَا إِلَهَ إِلَّا أَنْتَ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ لَا إِلَهَ إِلَّا أَنْتَ',
    transliteration:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa Anta. Allahumma inni a'udhu bika minal-kufri wal-faqr, wa a'udhu bika min 'adhabil-qabr, la ilaha illa Anta.",
    translation: {
      fr: "Ô Allah, préserve mon corps ; Ô Allah, préserve mon ouïe ; Ô Allah, préserve ma vue. Point de divinité sauf Toi. Ô Allah, je cherche refuge auprès de Toi contre la mécréance et la pauvreté, et contre le châtiment de la tombe. Point de divinité sauf Toi.",
      en: 'O Allah, grant my body health; O Allah, grant my hearing health; O Allah, grant my sight health. None has the right to be worshipped except You. O Allah, I take refuge in You from disbelief and poverty, and I take refuge in You from the punishment of the grave. None has the right to be worshipped except You.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي',
        translit: "Allahumma 'afini fi badani",
        fr: 'Ô Allah, préserve mon corps.',
        en: 'O Allah, grant my body health.',
      },
      {
        ar: 'اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي',
        translit: "Allahumma 'afini fi sam'i, Allahumma 'afini fi basari",
        fr: 'Ô Allah, préserve mon ouïe ; Ô Allah, préserve ma vue.',
        en: 'O Allah, grant my hearing health; O Allah, grant my sight health.',
      },
      {
        ar: 'لَا إِلَهَ إِلَّا أَنْتَ',
        translit: 'La ilaha illa Anta',
        fr: 'Point de divinité sauf Toi.',
        en: 'None has the right to be worshipped except You.',
      },
      {
        ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ',
        translit: "Allahumma inni a'udhu bika minal-kufri wal-faqr",
        fr: 'Ô Allah, je cherche refuge auprès de Toi contre la mécréance et la pauvreté.',
        en: 'O Allah, I seek refuge in You from disbelief and poverty.',
      },
      {
        ar: 'وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ لَا إِلَهَ إِلَّا أَنْتَ',
        translit: "Wa a'udhu bika min 'adhabil-qabr, la ilaha illa Anta",
        fr: 'Et contre le châtiment de la tombe. Point de divinité sauf Toi.',
        en: 'And from the punishment of the grave. None is worthy of worship except You.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: 'Abu Dawud 5090 • Musnad Ahmad 20430 (Hasan)',
      en: 'Abu Dawud 5090 • Musnad Ahmad 20430 (Hasan)',
      ar: 'سنن أبي داود ٥٠٩٠ • مسند أحمد ٢٠٤٣٠ (حسن)',
    },
    authenticity: 'hasan',
    virtue: {
      fr: 'Invocation que le Prophète ﷺ répétait 3 fois chaque matin et 3 fois chaque soir.',
      en: 'A supplication the Prophet ﷺ repeated 3 times every morning and 3 times every evening.',
      ar: 'كان النبي ﷺ يكررها ثلاثاً حين يصبح وثلاثاً حين يمسي.',
    },
  },

  {
    id: 'allahumma-al-afwa',
    categories: ['morning', 'evening'],
    title: {
      fr: 'Demande de pardon et de protection complète',
      en: 'Asking for Pardon & Complete Protection',
      ar: 'اللهم إني أسألك العفو والعافية',
    },
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
    transliteration:
      "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah. Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali. Allahummas-tur 'awrati wa amin raw'ati. Allahummah-fazhni min bayni yadayya wa min khalfi wa 'an yamini wa 'an shimali wa min fawqi, wa a'udhu bi-'azhamatika an ughtala min tahti.",
    translation: {
      fr: "Ô Allah, je Te demande le pardon et la préservation ici-bas et dans l'au-delà. Ô Allah, je Te demande le pardon et la préservation dans ma religion, ma vie d'ici-bas, ma famille et mes biens. Ô Allah, voile mes défauts et apaise mes frayeurs. Ô Allah, protège-moi devant moi, derrière moi, à ma droite, à ma gauche et au-dessus de moi, et je cherche refuge auprès de Ta grandeur contre le fait d'être saisi par-dessous.",
      en: 'O Allah, I ask You for pardon and well-being in this life and the next. O Allah, I ask You for pardon and well-being in my religion, my worldly affairs, my family, and my wealth. O Allah, conceal my faults and calm my fears. O Allah, guard me from in front of me, behind me, on my right, on my left, and above me, and I seek refuge in Your greatness from being swallowed from beneath me.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
        translit: "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah",
        fr: "Ô Allah, je Te demande le pardon et la préservation ici-bas et dans l'au-delà.",
        en: 'O Allah, I ask You for pardon and well-being in this life and the next.',
      },
      {
        ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي',
        translit: "Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali",
        fr: 'Dans ma religion, ma vie présente, ma famille et mes biens.',
        en: 'In my religion, my worldly affairs, my family, and my wealth.',
      },
      {
        ar: 'اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي',
        translit: "Allahummas-tur 'awrati wa amin raw'ati",
        fr: 'Ô Allah, voile mes défauts et apaise mes frayeurs.',
        en: 'O Allah, conceal my faults and calm my fears.',
      },
      {
        ar: 'اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي',
        translit: 'Allahummah-fazhni min bayni yadayya wa min khalfi',
        fr: 'Ô Allah, protège-moi par-devant et par-derrière.',
        en: 'O Allah, guard me from in front of me and behind me.',
      },
      {
        ar: 'وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي',
        translit: "Wa 'an yamini wa 'an shimali wa min fawqi",
        fr: 'À ma droite, à ma gauche et au-dessus de moi.',
        en: 'On my right, on my left, and above me.',
      },
      {
        ar: 'وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
        translit: "Wa a'udhu bi-'azhamatika an ughtala min tahti",
        fr: "Et je cherche refuge en Ta grandeur contre un mal venant d'en dessous.",
        en: 'And I seek refuge in Your greatness from being struck from beneath me.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Abu Dawud 5074 • Ibn Majah 3871 (Sahih)',
      en: 'Abu Dawud 5074 • Ibn Majah 3871 (Sahih)',
      ar: 'سنن أبي داود ٥٠٧٤ • سنن ابن ماجه ٣٨٧١ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "Ibn 'Umar rapporte que le Messager d'Allah ﷺ ne délaissait jamais ces paroles matin et soir.",
      en: "Ibn 'Umar reported that the Messenger of Allah ﷺ never abandoned these supplications morning or evening.",
      ar: 'عن ابن عمر رضي الله عنهما: لم يكن رسول الله ﷺ يدع هؤلاء الدعوات حين يمسي وحين يصبح.',
    },
  },

  {
    id: 'allahumma-alim-al-ghayb',
    categories: ['morning', 'evening', 'sleep'],
    title: {
      fr: 'Connaisseur de l’Invisible et du Visible',
      en: 'Knower of the Unseen and the Seen',
      ar: 'اللهم عالم الغيب والشهادة',
    },
    arabic:
      'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
    transliteration:
      "Allahumma 'Alimal-ghaybi wash-shahadah, Fatiras-samawati wal-ard, Rabba kulli shay'in wa malikah, ashhadu an la ilaha illa Anta, a'udhu bika min sharri nafsi wa min sharrish-shaytani wa shirkih, wa an aqtarifa 'ala nafsi su'an aw ajurrahu ila muslim.",
    translation: {
      fr: "Ô Allah, Connaisseur de l'invisible et du visible, Créateur des cieux et de la terre, Seigneur et Souverain de toute chose, j'atteste qu'il n'y a de divinité que Toi. Je cherche refuge auprès de Toi contre le mal de mon âme, contre le mal du diable et son polythéisme, et contre le fait de commettre un mal contre moi-même ou de le faire subir à un musulman.",
      en: 'O Allah, Knower of the unseen and the seen, Creator of the heavens and the earth, Lord and Sovereign of all things, I bear witness that none has the right to be worshipped except You. I take refuge in You from the evil of my soul, from the evil and shirk of Shaytan, and from committing wrong against myself or bringing it upon another Muslim.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ',
        translit: "Allahumma 'Alimal-ghaybi wash-shahadah, Fatiras-samawati wal-ard",
        fr: "Ô Allah, Connaisseur de l'invisible et du visible, Créateur des cieux et de la terre.",
        en: 'O Allah, Knower of the unseen and seen, Creator of the heavens and earth.',
      },
      {
        ar: 'رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ',
        translit: "Rabba kulli shay'in wa malikah, ashhadu an la ilaha illa Anta",
        fr: "Seigneur et Maître de toute chose, j'atteste qu'il n'est de dieu que Toi.",
        en: 'Lord and Sovereign of all things, I testify there is no deity except You.',
      },
      {
        ar: 'أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ',
        translit: "A'udhu bika min sharri nafsi wa min sharrish-shaytani wa shirkih",
        fr: 'Je cherche refuge en Toi contre le mal de mon âme et du diable et son polythéisme.',
        en: 'I seek refuge in You from the evil of my soul and Shaytan and his shirk.',
      },
      {
        ar: 'وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
        translit: "Wa an aqtarifa 'ala nafsi su'an aw ajurrahu ila muslim",
        fr: 'Et de commettre un mal contre moi-même ou de le causer à un musulman.',
        en: 'And from wronging myself or bringing harm upon any Muslim.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'At-Tirmidhi 3392 • Abu Dawud 5067 (Sahih)',
      en: 'At-Tirmidhi 3392 • Abu Dawud 5067 (Sahih)',
      ar: 'سنن الترمذي ٣٣٩٢ • سنن أبي داود ٥٠٦٧ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Enseignée par le Prophète ﷺ à Abu Bakr as-Siddiq pour la dire matin, soir et au moment de se coucher.',
      en: 'Taught by the Prophet ﷺ to Abu Bakr as-Siddiq to recite in the morning, evening, and upon going to bed.',
      ar: 'علمها النبي ﷺ لأبي بكر الصديق وقال له: قلها إذا أصبحت وإذا أمسيت وإذا أخذت مضجعك.',
    },
  },

  {
    id: 'subhanallah-wa-bihamdihi-100',
    categories: ['morning', 'evening', 'general'],
    title: {
      fr: 'SubhanAllahi wa bihamdihi',
      en: 'SubhanAllahi wa bihamdihi',
      ar: 'سبحان الله وبحمده',
    },
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi.',
    translation: {
      fr: 'Gloire et louange à Allah.',
      en: 'Glory is to Allah and praise is to Him.',
    },
    segments: [
      {
        ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        translit: 'SubhanAllahi wa bihamdihi',
        fr: 'Gloire et louange à Allah.',
        en: 'Glory is to Allah and praise is to Him.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih al-Bukhari 6405 • Sahih Muslim 2692',
      en: 'Sahih al-Bukhari 6405 • Sahih Muslim 2692',
      ar: 'صحيح البخاري ٦٤٠٥ • صحيح مسلم ٢٦٩٢',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "Celui qui la dit 100 fois matin et soir verra ses péchés effacés même s'ils sont comme l'écume de la mer, et nul n'apportera mieux au Jour de la Résurrection.",
      en: 'Whoever says it 100 times morning and evening has their sins forgiven even if like the foam of the sea, and none brings better on the Day of Resurrection.',
      ar: 'من قالها حين يصبح وحين يمسي مائة مرة لم يأت أحد يوم القيامة بأفضل مما جاء به، وحُطّت خطاياه وإن كانت مثل زبد البحر.',
    },
  },

  // =========================================================================
  // 4. EVENING SPECIFIC
  // =========================================================================
  {
    id: 'evening-amsayna-mulk',
    categories: ['evening'],
    title: {
      fr: 'La royauté appartient à Allah (Soir)',
      en: 'We Have Reached Evening & Dominion is Allah’s',
      ar: 'أمسينا وأمسى الملك لله',
    },
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    transliteration:
      "Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir. Rabbi as'aluka khayra ma fi hadhihil-laylati wa khayra ma ba'daha, wa a'udhu bika min sharri ma fi hadhihil-laylati wa sharri ma ba'daha. Rabbi a'udhu bika minal-kasali wa su'il-kibar. Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr.",
    translation: {
      fr: "Nous voici au soir et la royauté appartient à Allah, et louange à Allah. Point de divinité sauf Allah, Seul sans associé. À Lui la royauté et la louange et Il est Omnipotent. Seigneur, je Te demande le bien de cette nuit et de ce qui la suit, et je cherche refuge auprès de Toi contre le mal de cette nuit et de ce qui la suit. Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse, et contre le châtiment du Feu et de la tombe.",
      en: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this night and the good of what follows it, and I take refuge in You from the evil of this night and the evil of what follows it. My Lord, I take refuge in You from laziness and senility, and from torment in the Fire and punishment in the grave.',
    },
    segments: [
      {
        ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
        translit: 'Amsayna wa amsal-mulku lillah, wal-hamdu lillah',
        fr: 'Nous voici au soir, la royauté et la louange appartiennent à Allah.',
        en: 'We have reached evening, and sovereignty and praise belong to Allah.',
      },
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        translit: 'La ilaha illAllahu wahdahu la sharika lah',
        fr: 'Point de divinité sauf Allah, Seul sans associé.',
        en: 'None has the right to be worshipped except Allah, alone without partner.',
      },
      {
        ar: 'لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        translit: "Lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir",
        fr: 'À Lui la royauté et la louange, et Il est Omnipotent.',
        en: 'To Him belongs sovereignty and praise, and He is over all things omnipotent.',
      },
      {
        ar: 'رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا',
        translit: "Rabbi as'aluka khayra ma fi hadhihil-laylati wa khayra ma ba'daha",
        fr: 'Seigneur, je Te demande le bien de cette nuit et de ce qui la suit.',
        en: 'My Lord, I ask You for the good of this night and what follows it.',
      },
      {
        ar: 'وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا',
        translit: "Wa a'udhu bika min sharri ma fi hadhihil-laylati wa sharri ma ba'daha",
        fr: 'Et je cherche refuge auprès de Toi contre le mal de cette nuit et ce qui la suit.',
        en: 'And I seek refuge in You from the evil of this night and what follows it.',
      },
      {
        ar: 'رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ',
        translit: "Rabbi a'udhu bika minal-kasali wa su'il-kibar",
        fr: 'Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse.',
        en: 'My Lord, I seek refuge in You from laziness and senility.',
      },
      {
        ar: 'رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
        translit: "Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr",
        fr: 'Seigneur, je cherche refuge auprès de Toi contre le châtiment du Feu et de la tombe.',
        en: 'My Lord, I seek refuge in You from torment in the Fire and in the grave.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih Muslim 2723',
      en: 'Sahih Muslim 2723',
      ar: 'صحيح مسلم ٢٧٢٣',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Invocation complète que le Prophète ﷺ récitait chaque soir pour demander le bien de la nuit et la protection.',
      en: 'The comprehensive supplication the Prophet ﷺ recited every evening seeking the night’s good and protection.',
      ar: 'كان النبي ﷺ يقوله إذا أمسى طلباً لخير الليلة والاستعاذة من شرها ومن الكسل وعذاب النار والقبر.',
    },
  },

  {
    id: 'evening-bika-amsayna',
    categories: ['evening'],
    title: {
      fr: 'Par Toi nous entrons dans le soir',
      en: 'By You We Enter the Evening',
      ar: 'اللهم بك أمسينا',
    },
    arabic:
      'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    transliteration:
      'Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu, wa ilaykal-masir.',
    translation: {
      fr: "Ô Allah, c'est par Toi que nous entrons dans le soir, par Toi que nous entrons dans le matin, par Toi que nous vivons, par Toi que nous mourons, et vers Toi est le retour.",
      en: 'O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by Your leave we live and die, and unto You is our return.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا',
        translit: 'Allahumma bika amsayna wa bika asbahna',
        fr: 'Ô Allah, par Toi nous entrons dans le soir et dans le matin.',
        en: 'O Allah, by You we reach evening and by You we reach morning.',
      },
      {
        ar: 'وَبِكَ نَحْيَا وَبِكَ نَمُوتُ',
        translit: 'Wa bika nahya wa bika namutu',
        fr: 'Par Toi nous vivons et par Toi nous mourons.',
        en: 'By You we live and by You we die.',
      },
      {
        ar: 'وَإِلَيْكَ الْمَصِيرُ',
        translit: 'Wa ilaykal-masir',
        fr: 'Et vers Toi est le retour.',
        en: 'And unto You is our return.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'At-Tirmidhi 3391 • Abu Dawud 5068 (Sahih)',
      en: 'At-Tirmidhi 3391 • Abu Dawud 5068 (Sahih)',
      ar: 'سنن الترمذي ٣٣٩١ • سنن أبي داود ٥٠٦٨ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Variante authentique du soir enseignée par le Prophète ﷺ.',
      en: 'The authentic evening wording taught by the Prophet ﷺ.',
      ar: 'اللفظ النبوي الصحيح عند المساء.',
    },
  },

  {
    id: 'evening-fitrat-islam',
    categories: ['evening'],
    title: {
      fr: "Sur la saine nature de l'Islam (Soir)",
      en: 'Upon the Natural Religion of Islam (Evening)',
      ar: 'أمسينا على فطرة الإسلام',
    },
    arabic:
      'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    transliteration:
      "Amsayna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallAllahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin.",
    translation: {
      fr: "Nous voici au soir sur la saine nature de l'Islam, sur la parole de la sincérité, sur la religion de notre Prophète Muhammad ﷺ et sur la voie de notre père Ibrahim, pur monothéiste et soumis, qui n'était point parmi les associateurs.",
      en: 'We enter the evening upon the fitrah of Islam, the word of pure faith, the religion of our Prophet Muhammad ﷺ, and the way of our forefather Ibrahim, who was upright and Muslim, and not of the polytheists.',
    },
    segments: [
      {
        ar: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ',
        translit: "Amsayna 'ala fitratil-Islam wa 'ala kalimatil-ikhlas",
        fr: "Nous voici au soir sur la nature de l'Islam et la parole de sincérité.",
        en: 'We enter evening upon the fitrah of Islam and the word of pure faith.',
      },
      {
        ar: 'وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
        translit: "Wa 'ala dini nabiyyina Muhammadin sallAllahu 'alayhi wa sallam",
        fr: 'Et sur la religion de notre Prophète Muhammad ﷺ.',
        en: 'And upon the religion of our Prophet Muhammad ﷺ.',
      },
      {
        ar: 'وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
        translit: "Wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin",
        fr: 'Et sur la voie de notre père Ibrahim, pur monothéiste soumis, non associateur.',
        en: 'And upon the way of our father Ibrahim, upright and Muslim, not a polytheist.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: "Musnad Ahmad 15360 • An-Nasa'i 'Amal al-Yawm 1 (Sahih)",
      en: "Musnad Ahmad 15360 • An-Nasa'i 'Amal al-Yawm 1 (Sahih)",
      ar: 'مسند أحمد ١٥٣٦٠ • عمل اليوم والليلة للنسائي ١ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Clôture la journée en renouvelant son attachement à la foi pure et à la Sunnah.',
      en: 'Closes the day by renewing attachment to pure monotheism and the Sunnah.',
      ar: 'ختم اليوم بتجديد عهد الفطرة والتوحيد الخالص.',
    },
  },

  {
    id: 'evening-kalimatillah-tammat',
    categories: ['evening', 'protection'],
    title: {
      fr: "Refuge auprès des paroles parfaites d'Allah",
      en: 'Refuge in the Perfect Words of Allah',
      ar: 'أعوذ بكلمات الله التامات',
    },
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: "A'udhu bi-kalimatillahi at-tammati min sharri ma khalaq.",
    translation: {
      fr: "Je cherche refuge auprès des paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
      en: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.',
    },
    segments: [
      {
        ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ',
        translit: "A'udhu bi-kalimatillahi at-tammati",
        fr: "Je cherche refuge auprès des paroles parfaites d'Allah.",
        en: 'I seek refuge in the perfect words of Allah.',
      },
      {
        ar: 'مِنْ شَرِّ مَا خَلَقَ',
        translit: 'Min sharri ma khalaq',
        fr: "Contre le mal de ce qu'Il a créé.",
        en: 'From the evil of that which He has created.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: 'Sahih Muslim 2708 & 2709',
      en: 'Sahih Muslim 2708 & 2709',
      ar: 'صحيح مسلم ٢٧٠٨ و ٢٧٠٩',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Récitée 3 fois le soir ou en arrivant dans un lieu, elle protège contre toute créature nuisible.',
      en: 'Recited 3 times in the evening or when arriving at a place, it protects against any harmful creature.',
      ar: 'من قالها حين يمسي ثلاث مرات أو عند نزول منزل لم يضره شيء بإذن الله.',
    },
  },

  // =========================================================================
  // 5. AFTER PRAYER
  // =========================================================================
  {
    id: 'prayer-istighfar-salam',
    categories: ['after_prayer'],
    title: {
      fr: 'Demande de pardon et Allahumma Anta as-Salam',
      en: 'Istighfar & Allahumma Anta as-Salam',
      ar: 'أستغفر الله (٣) واللهم أنت السلام',
    },
    arabic:
      'أَسْتَغْفِرُ اللَّهَ أَسْتَغْفِرُ اللَّهَ أَسْتَغْفِرُ اللَّهَ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration:
      'Astaghfirullah (3x). Allahumma Anta as-Salamu wa minka as-Salam, tabarakta ya Dhal-Jalali wal-Ikram.',
    translation: {
      fr: "Je demande pardon à Allah (3 fois). Ô Allah, Tu es la Paix et c'est de Toi que vient la paix. Béni sois-Tu, Ô Détenteur de la Majesté et de la Générosité.",
      en: 'I seek the forgiveness of Allah (3 times). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.',
    },
    segments: [
      {
        ar: 'أَسْتَغْفِرُ اللَّهَ أَسْتَغْفِرُ اللَّهَ أَسْتَغْفِرُ اللَّهَ',
        translit: 'Astaghfirullah, Astaghfirullah, Astaghfirullah',
        fr: 'Je demande pardon à Allah (3 fois).',
        en: 'I seek the forgiveness of Allah (3 times).',
      },
      {
        ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ',
        translit: 'Allahumma Anta as-Salamu wa minka as-Salam',
        fr: "Ô Allah, Tu es la Paix et de Toi vient la paix.",
        en: 'O Allah, You are Peace and from You comes peace.',
      },
      {
        ar: 'تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
        translit: 'Tabarakta ya Dhal-Jalali wal-Ikram',
        fr: 'Béni sois-Tu, Ô Détenteur de la Majesté et de la Générosité.',
        en: 'Blessed are You, O Possessor of Majesty and Honor.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih Muslim 591',
      en: 'Sahih Muslim 591',
      ar: 'صحيح مسلم ٥٩١',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Premières paroles que le Prophète ﷺ prononçait immédiatement après le salut final de chaque prière.',
      en: 'The very first words the Prophet ﷺ said immediately after finishing every obligatory prayer.',
      ar: 'كان رسول الله ﷺ إذا انصرف من صلاته استغفر ثلاثاً وقال: اللهم أنت السلام ومنك السلام...',
    },
  },

  {
    id: 'prayer-la-mania',
    categories: ['after_prayer'],
    title: {
      fr: 'Nul ne peut retenir ce que Tu donnes',
      en: 'None Can Withhold What You Give',
      ar: 'لا إله إلا الله... اللهم لا مانع لما أعطيت',
    },
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
    transliteration:
      "La ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir. Allahumma la mani'a lima a'tayta, wa la mu'tiya lima mana'ta, wa la yanfa'u dhal-jaddi minkal-jadd.",
    translation: {
      fr: "Point de divinité sauf Allah, Seul sans associé. À Lui la royauté et la louange, et Il est Omnipotent. Ô Allah, nul ne peut empêcher ce que Tu donnes, nul ne peut donner ce que Tu retiens, et la richesse du riche ne lui profite point auprès de Toi.",
      en: 'None has the right to be worshipped except Allah, alone without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent. O Allah, none can prevent what You have willed to bestow and none can bestow what You have willed to prevent, and no wealth or majesty can benefit anyone, as from You is all wealth and majesty.',
    },
    segments: [
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        translit: 'La ilaha illAllahu wahdahu la sharika lah',
        fr: 'Point de divinité sauf Allah, Seul sans associé.',
        en: 'None has the right to be worshipped except Allah, alone without partner.',
      },
      {
        ar: 'لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        translit: "Lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir",
        fr: 'À Lui la royauté et la louange, et Il est Omnipotent.',
        en: 'To Him belongs sovereignty and praise, and He is over all things omnipotent.',
      },
      {
        ar: 'اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ',
        translit: "Allahumma la mani'a lima a'tayta wa la mu'tiya lima mana'ta",
        fr: 'Ô Allah, nul ne retient ce que Tu donnes, nul ne donne ce que Tu retiens.',
        en: 'O Allah, none can withhold what You give nor give what You withhold.',
      },
      {
        ar: 'وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
        translit: "Wa la yanfa'u dhal-jaddi minkal-jadd",
        fr: 'Et la richesse du fortuné ne lui sert à rien face à Toi.',
        en: 'And the fortune of the wealthy avails them nothing before You.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 844 • Sahih Muslim 593',
      en: 'Sahih al-Bukhari 844 • Sahih Muslim 593',
      ar: 'صحيح البخاري ٨٤٤ • صحيح مسلم ٥٩٣',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Récitée par le Prophète ﷺ à la fin de chaque prière obligatoire.',
      en: 'Recited by the Prophet ﷺ at the conclusion of every obligatory prayer.',
      ar: 'كان النبي ﷺ يقولها في دبر كل صلاة مكتوبة.',
    },
  },

  {
    id: 'prayer-subhanallah-33',
    categories: ['after_prayer', 'sleep'],
    title: {
      fr: 'SubhanAllah (Tasbih)',
      en: 'SubhanAllah (Tasbih)',
      ar: 'سبحان الله',
    },
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah.',
    translation: {
      fr: 'Gloire et pureté à Allah.',
      en: 'Glory is to Allah.',
    },
    segments: [
      {
        ar: 'سُبْحَانَ اللَّهِ',
        translit: 'SubhanAllah',
        fr: 'Gloire et pureté à Allah.',
        en: 'Glory is to Allah.',
      },
    ],
    recommendedCount: 33,
    source: {
      fr: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      en: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      ar: 'صحيح مسلم ٥٩٧ • صحيح البخاري ٣٧٠٥',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "33 fois après chaque prière (suivi de Alhamdulillah 33, Allahu Akbar 33 et le Tahlil pour compléter 100) efface les péchés même s'ils égalent l'écume de la mer. Également recommandé avant de dormir.",
      en: '33 times after each prayer (with Alhamdulillah 33, Allahu Akbar 33 and Tahlil to make 100) forgives sins even if like sea foam. Also Sunnah before sleep.',
      ar: 'من سبح الله دبر كل صلاة ثلاثاً وثلاثين وحمد الله ثلاثاً وثلاثين وكبر الله ثلاثاً وثلاثين وختم المائة بالتهليل غفرت خطاياه وإن كانت مثل زبد البحر.',
    },
  },

  {
    id: 'prayer-alhamdulillah-33',
    categories: ['after_prayer', 'sleep'],
    title: {
      fr: 'Alhamdulillah (Tahmid)',
      en: 'Alhamdulillah (Tahmid)',
      ar: 'الحمد لله',
    },
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah.',
    translation: {
      fr: 'Louange à Allah.',
      en: 'All praise is due to Allah.',
    },
    segments: [
      {
        ar: 'الْحَمْدُ لِلَّهِ',
        translit: 'Alhamdulillah',
        fr: 'Louange à Allah.',
        en: 'All praise is due to Allah.',
      },
    ],
    recommendedCount: 33,
    source: {
      fr: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      en: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      ar: 'صحيح مسلم ٥٩٧ • صحيح البخاري ٣٧٠٥',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '« Alhamdulillah remplit la balance » (Sahih Muslim 223). 33 fois après chaque prière et avant de dormir.',
      en: '"Alhamdulillah fills the scales" (Sahih Muslim 223). 33 times after every prayer and before sleep.',
      ar: 'الحمد لله تملأ الميزان، وتقال ثلاثاً وثلاثين دبر كل صلاة وعند النوم.',
    },
  },

  {
    id: 'prayer-allahu-akbar-33',
    categories: ['after_prayer', 'sleep'],
    title: {
      fr: 'Allahu Akbar (Takbir)',
      en: 'Allahu Akbar (Takbir)',
      ar: 'الله أكبر',
    },
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar.',
    translation: {
      fr: 'Allah est le Plus Grand.',
      en: 'Allah is the Greatest.',
    },
    segments: [
      {
        ar: 'اللَّهُ أَكْبَرُ',
        translit: 'Allahu Akbar',
        fr: 'Allah est le Plus Grand.',
        en: 'Allah is the Greatest.',
      },
    ],
    recommendedCount: 33,
    countByCategory: {
      after_prayer: 33,
      sleep: 34,
    },
    source: {
      fr: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      en: 'Sahih Muslim 597 • Sahih al-Bukhari 3705',
      ar: 'صحيح مسلم ٥٩٧ • صحيح البخاري ٣٧٠٥',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '33 fois après la prière (avant le Tahlil pour compléter 100), et 34 fois au coucher (enseignement du Prophète ﷺ à Fatima et Ali).',
      en: '33 times after prayer (before the Tahlil to complete 100), and 34 times at bedtime as taught by the Prophet ﷺ to Fatimah and Ali.',
      ar: 'تقال ثلاثاً وثلاثين دبر كل صلاة، وأربعاً وثلاثين عند النوم وهي خير من خادم.',
    },
  },

  {
    id: 'prayer-ainni-ala-dhikrika',
    categories: ['after_prayer'],
    title: {
      fr: "Aide-moi à T'évoquer et Te remercier",
      en: 'Help Me Remember & Thank You',
      ar: 'اللهم أعني على ذكرك وشكرك',
    },
    arabic:
      'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration:
      "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik.",
    translation: {
      fr: "Ô Allah, aide-moi à T'évoquer, à Te remercier et à T'adorer de la meilleure manière.",
      en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ',
        translit: "Allahumma a'inni 'ala dhikrika",
        fr: "Ô Allah, aide-moi à T'évoquer.",
        en: 'O Allah, help me to remember You.',
      },
      {
        ar: 'وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
        translit: "Wa shukrika wa husni 'ibadatik",
        fr: "À Te remercier et à parfaire Ton adoration.",
        en: 'To thank You and to worship You well.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: "Abu Dawud 1522 • An-Nasa'i 1303 (Sahih)",
      en: "Abu Dawud 1522 • An-Nasa'i 1303 (Sahih)",
      ar: 'سنن أبي داود ١٥٢٢ • سنن النسائي ١٣٠٣ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "Le Prophète ﷺ a dit à Mu'adh : « Ô Mu'adh, par Allah je t'aime ! Ne délaisse jamais à la fin de chaque prière de dire cette invocation. »",
      en: 'The Prophet ﷺ said to Mu‘adh: "By Allah, I love you! Never leave off saying this at the end of every prayer."',
      ar: 'قال النبي ﷺ لمعاذ بن جبل: والله إني لأحبك، أوصيك يا معاذ لا تدعن في دبر كل صلاة أن تقولها.',
    },
  },

  // =========================================================================
  // 6. SLEEP
  // =========================================================================
  {
    id: 'sleep-bismika-amutu',
    categories: ['sleep'],
    title: {
      fr: 'En Ton nom je meurs et je vis',
      en: 'In Your Name I Die and Live',
      ar: 'باسمك اللهم أموت وأحيا',
    },
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amutu wa ahya.',
    translation: {
      fr: 'En Ton nom, Ô Allah, je meurs (m’endors) et je vis (me réveille).',
      en: 'In Your Name, O Allah, I die and I live.',
    },
    segments: [
      {
        ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        translit: 'Bismika Allahumma amutu wa ahya',
        fr: 'En Ton nom, Ô Allah, je meurs et je vis.',
        en: 'In Your Name, O Allah, I die and I live.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 6324',
      en: 'Sahih al-Bukhari 6324',
      ar: 'صحيح البخاري ٦٣٢٤',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Parole authentique que le Prophète ﷺ prononçait chaque nuit en rejoignant son lit.',
      en: 'The authentic supplication the Prophet ﷺ said every night when going to bed.',
      ar: 'كان النبي ﷺ إذا أخذ مضجعه من الليل قال: باسمك اللهم أموت وأحيا.',
    },
  },

  {
    id: 'sleep-baqarah-last-two',
    categories: ['sleep', 'protection'],
    title: {
      fr: "Les 2 derniers versets d'Al-Baqarah",
      en: 'Last Two Verses of Al-Baqarah (2:285-286)',
      ar: 'خواتيم سورة البقرة',
    },
    arabic:
      'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      "Amanar-rasulu bima unzila ilayhi min Rabbihi wal-mu'minun, kullun amana billahi wa mala'ikatihi wa kutubihi wa rusulih, la nufarriqu bayna ahadin min rusulih, wa qalu sami'na wa ata'na ghufranaka Rabbana wa ilaykal-masir. La yukallifullahu nafsan illa wus'aha, laha ma kasabat wa 'alayha maktasabat. Rabbana la tu'akhidhna in nasina aw akhta'na. Rabbana wa la tahmil 'alayna isran kama hamaltahu 'alal-ladhina min qablina. Rabbana wa la tuhammilna ma la taqata lana bih. Wa'fu 'anna waghfir lana warhamna, Anta Mawlana fansurna 'alal-qawmil-kafirin.",
    translation: {
      fr: "Le Messager a cru en ce qu'on a fait descendre vers lui venant de son Seigneur, et aussi les croyants : tous ont cru en Allah, en Ses anges, à Ses livres et en Ses messagers ; (en disant) : « Nous ne faisons aucune distinction entre Ses messagers. » Et ils ont dit : « Nous avons entendu et obéi. Seigneur, nous implorons Ton pardon. C'est à Toi que sera le retour. » Allah n'impose à aucune âme une charge supérieure à sa capacité. Elle sera récompensée du bien qu'elle aura fait, punie du mal qu'elle aura fait. « Seigneur, ne nous châtie pas s'il nous arrive d'oublier ou de commettre une erreur. Seigneur ! Ne nous charge pas d'un fardeau lourd comme Tu as chargé ceux qui vécurent avant nous. Seigneur ! Ne nous impose pas ce que nous ne pouvons supporter, efface nos fautes, pardonne-nous et fais-nous miséricorde. Tu es Notre Maître, accorde-nous donc la victoire sur les peuples infidèles. »",
      en: 'The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah and His angels and His books and His messengers, saying, "We make no distinction between any of His messengers." And they say, "We hear and we obey. We seek Your forgiveness, our Lord, and to You is the final destination." Allah does not charge a soul except with that within its capacity. It will have the consequence of what good it has gained, and it will bear the consequence of what evil it has earned. "Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people."',
    },
    segments: [
      {
        ar: 'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ',
        translit: "Amanar-rasulu bima unzila ilayhi min Rabbihi wal-mu'minun",
        fr: "Le Messager et les croyants ont cru en ce qui a été révélé de son Seigneur.",
        en: 'The Messenger and the believers have believed in what was revealed from his Lord.',
      },
      {
        ar: 'كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ',
        translit: "Kullun amana billahi wa mala'ikatihi wa kutubihi wa rusulih",
        fr: 'Tous ont cru en Allah, en Ses anges, Ses livres et Ses messagers.',
        en: 'All of them believed in Allah, His angels, His books, and His messengers.',
      },
      {
        ar: 'لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ',
        translit: 'La nufarriqu bayna ahadin min rusulih',
        fr: 'Nous ne faisons aucune distinction entre Ses messagers.',
        en: 'We make no distinction between any of His messengers.',
      },
      {
        ar: 'وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ',
        translit: "Wa qalu sami'na wa ata'na ghufranaka Rabbana wa ilaykal-masir",
        fr: 'Ils ont dit : Nous avons entendu et obéi. Ton pardon Seigneur, vers Toi est le retour.',
        en: 'They say: We hear and obey. Your forgiveness, our Lord, and to You is the return.',
      },
      {
        ar: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
        translit: "La yukallifullahu nafsan illa wus'aha",
        fr: "Allah n'impose à aucune âme une charge au-delà de sa capacité.",
        en: 'Allah does not burden any soul beyond its capacity.',
      },
      {
        ar: 'لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
        translit: "Laha ma kasabat wa 'alayha maktasabat",
        fr: "À elle le bien qu'elle acquiert, contre elle le mal qu'elle commet.",
        en: 'For it is what good it earns, and against it is what evil it earns.',
      },
      {
        ar: 'رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا',
        translit: "Rabbana la tu'akhidhna in nasina aw akhta'na",
        fr: 'Seigneur, ne nous tiens pas rigueur si nous oublions ou commettons une erreur.',
        en: 'Our Lord, do not hold us accountable if we forget or make a mistake.',
      },
      {
        ar: 'رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا',
        translit: "Rabbana wa la tahmil 'alayna isran kama hamaltahu 'alal-ladhina min qablina",
        fr: "Seigneur, ne nous charge pas d'un lourd fardeau comme ceux d'avant nous.",
        en: 'Our Lord, lay not upon us a burden like You laid upon those before us.',
      },
      {
        ar: 'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ',
        translit: 'Rabbana wa la tuhammilna ma la taqata lana bih',
        fr: 'Seigneur, ne nous impose pas ce que nous ne pouvons supporter.',
        en: 'Our Lord, burden us not with what we have no strength to bear.',
      },
      {
        ar: 'وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا',
        translit: "Wa'fu 'anna waghfir lana warhamna",
        fr: 'Efface nos fautes, pardonne-nous et fais-nous miséricorde.',
        en: 'And pardon us, forgive us, and have mercy upon us.',
      },
      {
        ar: 'أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
        translit: "Anta Mawlana fansurna 'alal-qawmil-kafirin",
        fr: 'Tu es notre Maître, accorde-nous la victoire sur les négateurs.',
        en: 'You are our Protector, so grant us victory over the disbelieving people.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Coran (Al-Baqarah 2:285-286) • Sahih al-Bukhari 5009 • Sahih Muslim 808',
      en: 'Quran (Al-Baqarah 2:285-286) • Sahih al-Bukhari 5009 • Sahih Muslim 808',
      ar: 'سورة البقرة (٢٨٥-٢٨٦) • صحيح البخاري ٥٠٠٩ • صحيح مسلم ٨٠٨',
    },
    authenticity: 'quran',
    virtue: {
      fr: '« Celui qui récite les deux derniers versets de la sourate Al-Baqarah durant la nuit, ils lui suffiront (contre tout mal). »',
      en: '"Whoever recites the last two verses of Surah Al-Baqarah at night, they will suffice him."',
      ar: 'من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه.',
    },
    isQuran: true,
  },

  {
    id: 'sleep-bismika-rabbi-wadatu',
    categories: ['sleep'],
    title: {
      fr: 'En Ton nom, Seigneur, je pose mon flanc',
      en: 'In Your Name, My Lord, I Lay Down',
      ar: 'باسمك ربي وضعت جنبي',
    },
    arabic:
      'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
    transliteration:
      "Bismika Rabbi wada'tu janbi wa bika arfa'uhu, fa-in amsakta nafsi farhamha, wa in arsaltaha fahfazhha bima tahfazhu bihi 'ibadakas-salihin.",
    translation: {
      fr: "En Ton nom, mon Seigneur, je pose mon flanc et par Toi je le relèverai. Si Tu retiens mon âme, fais-lui miséricorde ; et si Tu la renvoies, protège-la par ce par quoi Tu protèges Tes serviteurs pieux.",
      en: 'In Your Name, my Lord, I lie down and in Your Name I rise; so if You should take my soul then have mercy upon it, and if You should return it then protect it as You protect Your righteous servants.',
    },
    segments: [
      {
        ar: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ',
        translit: "Bismika Rabbi wada'tu janbi wa bika arfa'uhu",
        fr: 'En Ton nom, Seigneur, je pose mon flanc et par Toi je le relèverai.',
        en: 'In Your Name, my Lord, I lie down and by You I rise.',
      },
      {
        ar: 'فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا',
        translit: 'Fa-in amsakta nafsi farhamha',
        fr: 'Si Tu retiens mon âme, fais-lui miséricorde.',
        en: 'If You take my soul, then have mercy upon it.',
      },
      {
        ar: 'وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
        translit: "Wa in arsaltaha fahfazhha bima tahfazhu bihi 'ibadakas-salihin",
        fr: 'Et si Tu la renvoies, protège-la comme Tes pieux serviteurs.',
        en: 'And if You return it, protect it as You protect Your righteous servants.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 6320 • Sahih Muslim 2714',
      en: 'Sahih al-Bukhari 6320 • Sahih Muslim 2714',
      ar: 'صحيح البخاري ٦٣٢٠ • صحيح مسلم ٢٧١٤',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Recommandée après avoir épousseté son lit en se couchant sur le côté droit.',
      en: 'Recommended after dusting one’s bed and lying down on the right side.',
      ar: 'تقال عند الإيواء إلى الفراش بعد نفضه والاضطجاع على الشق الأيمن.',
    },
  },

  {
    id: 'sleep-atamana-wa-saqana',
    categories: ['sleep'],
    title: {
      fr: 'Louange à Allah qui nous a nourris et abreuvés',
      en: 'Praise to Allah Who Fed Us & Gave Us Shelter',
      ar: 'الحمد لله الذي أطعمنا وسقانا',
    },
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَكَفَانَا وَآوَانَا فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ',
    transliteration:
      "Al-hamdu lillahi alladhi at'amana wa saqana, wa kafana wa awana, fa-kam mimman la kafiya lahu wa la mu'wi.",
    translation: {
      fr: "Louange à Allah qui nous a nourris, abreuvés, suffi et abrités ; combien nombreux sont ceux qui n'ont personne pour leur suffire ni pour les abriter !",
      en: 'All praise is for Allah, Who fed us and gave us drink, and Who is sufficient for us and has sheltered us, for how many have none to suffice them or shelter them!',
    },
    segments: [
      {
        ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا',
        translit: "Al-hamdu lillahi alladhi at'amana wa saqana",
        fr: 'Louange à Allah qui nous a nourris et abreuvés.',
        en: 'All praise is for Allah Who fed us and gave us drink.',
      },
      {
        ar: 'وَكَفَانَا وَآوَانَا',
        translit: 'Wa kafana wa awana',
        fr: 'Et qui nous a suffi et abrités.',
        en: 'And sufficed us and sheltered us.',
      },
      {
        ar: 'فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ',
        translit: "Fa-kam mimman la kafiya lahu wa la mu'wi",
        fr: "Combien n'ont personne pour leur suffire ni pour les abriter.",
        en: 'For how many have none to suffice them nor shelter them.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih Muslim 2715',
      en: 'Sahih Muslim 2715',
      ar: 'صحيح مسلم ٢٧١٥',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Cultive la gratitude profonde chaque soir au moment de s’endormir.',
      en: 'Cultivates deep gratitude every night upon retiring to bed.',
      ar: 'كان النبي ﷺ إذا أوى إلى فراشه حمد الله بها استشعاراً لنعمه.',
    },
  },

  // =========================================================================
  // 7. GENERAL / FREE DHIKR (Includes all 7 v1 templates for seamless migration)
  // =========================================================================
  {
    id: 'tahlil-100',
    categories: ['general', 'morning', 'evening', 'after_prayer'],
    title: {
      fr: 'Tahlil complet (La ilaha illAllah)',
      en: 'Complete Tahlil (La ilaha illAllah)',
      ar: 'لا إله إلا الله وحده لا شريك له',
    },
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      "La ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadir.",
    translation: {
      fr: "Point de divinité digne d'adoration sauf Allah, Seul sans associé. À Lui la royauté, à Lui la louange et Il est Omnipotent.",
      en: 'None has the right to be worshipped except Allah, alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    },
    segments: [
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        translit: 'La ilaha illAllahu wahdahu la sharika lah',
        fr: 'Point de divinité sauf Allah, Seul sans associé.',
        en: 'None has the right to be worshipped except Allah, alone without partner.',
      },
      {
        ar: 'لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ',
        translit: 'Lahul-mulku wa lahul-hamd',
        fr: 'À Lui la royauté et à Lui la louange.',
        en: 'To Him belongs all sovereignty and praise.',
      },
      {
        ar: 'وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        translit: "Wa Huwa 'ala kulli shay'in Qadir",
        fr: 'Et Il est Omnipotent sur toute chose.',
        en: 'And He is over all things omnipotent.',
      },
    ],
    recommendedCount: 100,
    countByCategory: {
      general: 100,
      morning: 10,
      evening: 10,
      after_prayer: 1,
    },
    source: {
      fr: 'Sahih al-Bukhari 3293 • Sahih Muslim 2691 & 597',
      en: 'Sahih al-Bukhari 3293 • Sahih Muslim 2691 & 597',
      ar: 'صحيح البخاري ٣٢٩٣ • صحيح مسلم ٢٦٩١ و ٥٩٧',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '100 fois par jour équivaut à affranchir 10 esclaves, inscrit 100 bonnes actions, efface 100 péchés et protège du diable toute la journée. 1 fois complète la centaine après la prière.',
      en: '100 times a day equals freeing 10 slaves, records 100 good deeds, erases 100 sins, and protects from Shaytan all day. Once completes the hundred after prayer.',
      ar: 'من قالها في يوم مائة مرة كانت له عدل عشر رقاب، وكتبت له مائة حسنة، ومحيت عنه مائة سيئة، وكانت له حرزاً من الشيطان يومه ذلك.',
    },
  },

  {
    id: 'subhanallah-al-azim',
    categories: ['general'],
    title: {
      fr: 'Deux paroles aimées du Tout-Miséricordieux',
      en: 'Two Words Beloved to the Most Merciful',
      ar: 'سبحان الله وبحمده، سبحان الله العظيم',
    },
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: "SubhanAllahi wa bihamdihi, SubhanAllahi al-'Azim.",
    translation: {
      fr: "Gloire et louange à Allah, gloire à Allah l'Immense.",
      en: 'Glory and praise is to Allah, glory is to Allah the Supreme.',
    },
    segments: [
      {
        ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        translit: 'SubhanAllahi wa bihamdihi',
        fr: 'Gloire et louange à Allah.',
        en: 'Glory and praise is to Allah.',
      },
      {
        ar: 'سُبْحَانَ اللَّهِ الْعَظِيمِ',
        translit: "SubhanAllahi al-'Azim",
        fr: "Gloire à Allah l'Immense.",
        en: 'Glory is to Allah the Supreme.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih al-Bukhari 6406 • Sahih Muslim 2694',
      en: 'Sahih al-Bukhari 6406 • Sahih Muslim 2694',
      ar: 'صحيح البخاري ٦٤٠٦ • صحيح مسلم ٢٦٩٤',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '« Deux paroles légères sur la langue, lourdes dans la balance, aimées du Tout-Miséricordieux. »',
      en: '"Two phrases are light on the tongue, heavy on the scale, and beloved to the Most Merciful."',
      ar: 'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن.',
    },
  },

  {
    id: 'baqiyat-salihat',
    categories: ['general'],
    title: {
      fr: 'Les quatre paroles les plus aimées',
      en: 'The Four Most Beloved Words',
      ar: 'الباقيات الصالحات',
    },
    arabic:
      'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
    transliteration:
      'SubhanAllah, wal-hamdu lillah, wa la ilaha illAllah, wallahu Akbar.',
    translation: {
      fr: 'Gloire à Allah, louange à Allah, point de divinité sauf Allah et Allah est le Plus Grand.',
      en: 'Glory is to Allah, praise is to Allah, none has the right to be worshipped except Allah, and Allah is the Greatest.',
    },
    segments: [
      {
        ar: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ',
        translit: 'SubhanAllah wal-hamdu lillah',
        fr: 'Gloire à Allah et louange à Allah.',
        en: 'Glory is to Allah and praise is to Allah.',
      },
      {
        ar: 'وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
        translit: 'Wa la ilaha illAllah wallahu Akbar',
        fr: 'Point de divinité sauf Allah et Allah est le Plus Grand.',
        en: 'None is worthy of worship except Allah, and Allah is the Greatest.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih Muslim 2137 & 2695',
      en: 'Sahih Muslim 2137 & 2695',
      ar: 'صحيح مسلم ٢١٣٧ و ٢٦٩٥',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '« Prononcer ces quatre paroles m’est plus cher que tout ce sur quoi le soleil se lève. »',
      en: '"Saying these four phrases is dearer to me than everything upon which the sun rises."',
      ar: 'لأن أقولها أحب إلي مما طلعت عليه الشمس، وهي أحب الكلام إلى الله.',
    },
  },

  {
    id: 'hawqalah',
    categories: ['general'],
    title: {
      fr: 'Al-Hawqalah (Trésor du Paradis)',
      en: 'Al-Hawqalah (Treasure of Paradise)',
      ar: 'لا حول ولا قوة إلا بالله',
    },
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'La hawla wa la quwwata illa billah.',
    translation: {
      fr: "Il n'y a de force ni de puissance que par Allah.",
      en: 'There is no might nor power except with Allah.',
    },
    segments: [
      {
        ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        translit: 'La hawla wa la quwwata illa billah',
        fr: "Il n'y a de force ni de puissance que par Allah.",
        en: 'There is no might nor power except with Allah.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih al-Bukhari 4205 • Sahih Muslim 2704',
      en: 'Sahih al-Bukhari 4205 • Sahih Muslim 2704',
      ar: 'صحيح البخاري ٤٢٠٥ • صحيح مسلم ٢٧٠٤',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '« C’est l’un des trésors du Paradis. »',
      en: '"It is one of the treasures of Paradise."',
      ar: 'كنز من كنوز الجنة.',
    },
  },

  {
    id: 'istighfar-kabir',
    categories: ['general'],
    title: {
      fr: 'Grand Istighfar',
      en: 'Great Istighfar',
      ar: 'أستغفر الله الذي لا إله إلا هو',
    },
    arabic:
      'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
    transliteration:
      'Astaghfirullaha alladhi la ilaha illa Huwa al-Hayyal-Qayyuma wa atubu ilayh.',
    translation: {
      fr: "Je demande pardon à Allah, Celui en dehors duquel il n'y a point de divinité, le Vivant, le Subsistant, et je me repens à Lui.",
      en: 'I seek the forgiveness of Allah, besides Whom there is no deity, the Ever-Living, the Sustainer, and I repent to Him.',
    },
    segments: [
      {
        ar: 'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ',
        translit: 'Astaghfirullaha alladhi la ilaha illa Huwa',
        fr: "Je demande pardon à Allah en dehors duquel il n'est de dieu.",
        en: 'I seek forgiveness from Allah besides Whom there is no deity.',
      },
      {
        ar: 'الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
        translit: 'Al-Hayyal-Qayyuma wa atubu ilayh',
        fr: 'Le Vivant, le Subsistant, et je me repens à Lui.',
        en: 'The Ever-Living, the Sustainer, and I repent to Him.',
      },
    ],
    recommendedCount: 3,
    source: {
      fr: 'Abu Dawud 1517 • At-Tirmidhi 3577 (Sahih)',
      en: 'Abu Dawud 1517 • At-Tirmidhi 3577 (Sahih)',
      ar: 'سنن أبي داود ١٥١٧ • سنن الترمذي ٣٥٧٧ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Celui qui la prononce sincèrement obtient le pardon de ses péchés même majeurs.',
      en: 'Whoever recites it sincerely is forgiven even major sins.',
      ar: 'من قالها غُفر له وإن كان فرّ من الزحف.',
    },
  },

  {
    id: 'salawat-short',
    categories: ['general'],
    title: {
      fr: 'Prière sur le Prophète ﷺ (courte)',
      en: 'Blessings upon the Prophet ﷺ (Short)',
      ar: 'الصلاة على النبي ﷺ (مختصرة)',
    },
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    transliteration: "Allahumma salli wa sallim 'ala nabiyyina Muhammad.",
    translation: {
      fr: 'Ô Allah, prie sur notre Prophète Muhammad et accorde-lui la paix.',
      en: 'O Allah, send prayers and peace upon our Prophet Muhammad.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
        translit: "Allahumma salli wa sallim 'ala nabiyyina Muhammad",
        fr: 'Ô Allah, prie sur notre Prophète Muhammad et accorde-lui la paix.',
        en: 'O Allah, send prayers and peace upon our Prophet Muhammad.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih Muslim 408 • At-Tabarani (Hasan)',
      en: 'Sahih Muslim 408 • At-Tabarani (Hasan)',
      ar: 'صحيح مسلم ٤٠٨ • الطبراني (حسن)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: '« Celui qui prie sur moi une seule fois, Allah prie sur lui dix fois. »',
      en: '"Whoever sends one blessing upon me, Allah sends ten blessings upon him."',
      ar: 'من صلى علي صلاة صلى الله عليه بها عشراً.',
    },
  },

  {
    id: 'istighfar-daily',
    categories: ['general'],
    title: {
      fr: 'Istighfar quotidien (x100)',
      en: 'Daily Istighfar (x100)',
      ar: 'أستغفر الله وأتوب إليه',
    },
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullaha wa atubu ilayh.',
    translation: {
      fr: 'Je demande pardon à Allah et je me repens à Lui.',
      en: 'I seek the forgiveness of Allah and repent to Him.',
    },
    segments: [
      {
        ar: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
        translit: 'Astaghfirullaha wa atubu ilayh',
        fr: 'Je demande pardon à Allah et je me repens à Lui.',
        en: 'I seek the forgiveness of Allah and repent to Him.',
      },
    ],
    recommendedCount: 100,
    source: {
      fr: 'Sahih al-Bukhari 6307 • Sahih Muslim 2702',
      en: 'Sahih al-Bukhari 6307 • Sahih Muslim 2702',
      ar: 'صحيح البخاري ٦٣٠٧ • صحيح مسلم ٢٧٠٢',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Le Prophète ﷺ demandait pardon et se repentait à Allah plus de 70 à 100 fois par jour.',
      en: 'The Prophet ﷺ sought forgiveness and repented to Allah more than 70 to 100 times each day.',
      ar: 'كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين وفي رواية مائة مرة.',
    },
  },

  {
    id: 'dua-yunus',
    categories: ['general', 'protection'],
    title: {
      fr: 'Invocation du Prophète Yunus (عليه السلام)',
      en: 'Supplication of Prophet Yunus (AS)',
      ar: 'دعاء ذي النون',
    },
    arabic:
      'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta subhanaka inni kuntu minazh-zhalimin.',
    translation: {
      fr: "Point de divinité sauf Toi ! Gloire à Toi ! Certes, j'ai été du nombre des injustes.",
      en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    },
    segments: [
      {
        ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ',
        translit: 'La ilaha illa Anta subhanaka',
        fr: 'Point de divinité sauf Toi ! Gloire à Toi !',
        en: 'There is no deity except You; exalted are You.',
      },
      {
        ar: 'إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
        translit: 'Inni kuntu minazh-zhalimin',
        fr: "Certes, j'ai été du nombre des injustes.",
        en: 'Indeed, I have been of the wrongdoers.',
      },
    ],
    recommendedCount: 33,
    source: {
      fr: 'Coran (Al-Anbiya 21:87) • At-Tirmidhi 3505 (Sahih)',
      en: 'Quran (Al-Anbiya 21:87) • At-Tirmidhi 3505 (Sahih)',
      ar: 'سورة الأنبياء (٨٧) • سنن الترمذي ٣٥٠٥ (صحيح)',
    },
    authenticity: 'quran',
    virtue: {
      fr: '« Aucun musulman ne l’invoque pour une chose sans qu’Allah ne l’exauce. »',
      en: '"No Muslim supplicates with it regarding anything except that Allah responds to him."',
      ar: 'لم يدعُ بها رجل مسلم في شيء قط إلا استجاب الله له.',
    },
    isQuran: true,
  },

  {
    id: 'salat-ibrahimiyyah',
    categories: ['general'],
    title: {
      fr: 'As-Salat al-Ibrahimiyyah',
      en: 'As-Salat al-Ibrahimiyyah',
      ar: 'الصلاة الإبراهيمية',
    },
    arabic:
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration:
      "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid.",
    translation: {
      fr: "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d'Ibrahim, Tu es certes Digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d'Ibrahim, Tu es certes Digne de louange et de gloire.",
      en: 'O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; indeed You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; indeed You are Praiseworthy and Glorious.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
        translit: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad",
        fr: 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad.',
        en: 'O Allah, send prayers upon Muhammad and the family of Muhammad.',
      },
      {
        ar: 'كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        translit: "Kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid",
        fr: "Comme Tu as prié sur Ibrahim et sa famille, Tu es Digne de louange et de gloire.",
        en: 'As You sent prayers upon Ibrahim and his family; You are Praiseworthy and Glorious.',
      },
      {
        ar: 'اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
        translit: "Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad",
        fr: 'Ô Allah, bénis Muhammad et la famille de Muhammad.',
        en: 'O Allah, bless Muhammad and the family of Muhammad.',
      },
      {
        ar: 'كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        translit: "Kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid",
        fr: "Comme Tu as béni Ibrahim et sa famille, Tu es Digne de louange et de gloire.",
        en: 'As You blessed Ibrahim and his family; You are Praiseworthy and Glorious.',
      },
    ],
    recommendedCount: 10,
    source: {
      fr: 'Sahih al-Bukhari 3370 • Sahih Muslim 406',
      en: 'Sahih al-Bukhari 3370 • Sahih Muslim 406',
      ar: 'صحيح البخاري ٣٣٧٠ • صحيح مسلم ٤٠٦',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'La formule la plus complète et la plus méritoire de prière sur le Prophète ﷺ, particulièrement recommandée le vendredi.',
      en: 'The most complete and meritorious formula of sending blessings upon the Prophet ﷺ, especially recommended on Fridays.',
      ar: 'أفضل وأكمل صيغ الصلاة على النبي ﷺ، ويتأكد الإكثار منها يوم الجمعة.',
    },
  },

  // =========================================================================
  // 8. DAILY PROTECTION & MOMENTS
  // =========================================================================
  {
    id: 'wake-up-dua',
    categories: ['protection'],
    title: {
      fr: 'Au réveil',
      en: 'Upon Waking Up',
      ar: 'دعاء الاستيقاظ من النوم',
    },
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration:
      "Al-hamdu lillahi alladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translation: {
      fr: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir (dormir), et vers Lui est la résurrection.',
      en: 'All praise is for Allah Who gave us life after having taken it from us, and unto Him is the resurrection.',
    },
    segments: [
      {
        ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا',
        translit: "Al-hamdu lillahi alladhi ahyana ba'da ma amatana",
        fr: 'Louange à Allah qui nous a rendu la vie après le sommeil.',
        en: 'All praise is for Allah Who gave us life after sleep.',
      },
      {
        ar: 'وَإِلَيْهِ النُّشُورُ',
        translit: 'Wa ilayhin-nushur',
        fr: 'Et vers Lui est la résurrection.',
        en: 'And unto Him is the resurrection.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 6312',
      en: 'Sahih al-Bukhari 6312',
      ar: 'صحيح البخاري ٦٣١٢',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Première parole de gratitude que le Prophète ﷺ prononçait au réveil.',
      en: 'The first words of gratitude the Prophet ﷺ spoke upon waking up.',
      ar: 'كان النبي ﷺ إذا استيقظ من منامه قالها.',
    },
  },

  {
    id: 'leaving-home-dua',
    categories: ['protection'],
    title: {
      fr: 'En sortant de la maison',
      en: 'When Leaving the Home',
      ar: 'دعاء الخروج من المنزل',
    },
    arabic:
      'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration:
      "Bismillahi tawakkaltu 'alAllahi wa la hawla wa la quwwata illa billah.",
    translation: {
      fr: "Au nom d'Allah, je place ma confiance en Allah, et il n'y a de force ni de puissance que par Allah.",
      en: 'In the Name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.',
    },
    segments: [
      {
        ar: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ',
        translit: "Bismillahi tawakkaltu 'alAllah",
        fr: "Au nom d'Allah, je place ma confiance en Allah.",
        en: 'In the Name of Allah, I place my trust in Allah.',
      },
      {
        ar: 'وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        translit: 'Wa la hawla wa la quwwata illa billah',
        fr: "Et il n'y a de force ni de puissance que par Allah.",
        en: 'And there is no might nor power except with Allah.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Abu Dawud 5095 • At-Tirmidhi 3426 (Sahih)',
      en: 'Abu Dawud 5095 • At-Tirmidhi 3426 (Sahih)',
      ar: 'سنن أبي داود ٥٠٩٥ • سنن الترمذي ٣٤٢٦ (صحيح)',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Il est dit à celui qui la prononce : « Tu as été guidé, tu as été suffi et tu as été protégé », et le diable s’écarte de lui.',
      en: 'It is said to them: "You are guided, defended, and protected," and Shaytan turns away from them.',
      ar: 'يقال له: هُديت وكُفيت ووُقيت، وتنحى عنه الشيطان.',
    },
  },

  {
    id: 'entering-mosque-dua',
    categories: ['protection'],
    title: {
      fr: 'En entrant à la mosquée',
      en: 'When Entering the Mosque',
      ar: 'دعاء دخول المسجد',
    },
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahummaf-tah li abwaba rahmatik.',
    translation: {
      fr: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
      en: 'O Allah, open for me the gates of Your mercy.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        translit: 'Allahummaf-tah li abwaba rahmatik',
        fr: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
        en: 'O Allah, open for me the gates of Your mercy.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih Muslim 713',
      en: 'Sahih Muslim 713',
      ar: 'صحيح مسلم ٧١٣',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Sunnah authentique en entrant du pied droit à la mosquée (après avoir dit Bismillah et prié sur le Prophète ﷺ).',
      en: 'Authentic Sunnah when stepping into the mosque with the right foot.',
      ar: 'إذا دخل أحدكم المسجد فليقل: اللهم افتح لي أبواب رحمتك.',
    },
  },

  {
    id: 'after-adhan-dua',
    categories: ['protection'],
    title: {
      fr: "Après l'appel à la prière (Adhan)",
      en: 'After the Call to Prayer (Adhan)',
      ar: 'الدعاء بعد الأذان',
    },
    arabic:
      'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    transliteration:
      "Allahumma Rabba hadhihid-da'watit-tammah, was-salatil-qa'imah, ati Muhammadan al-wasilata wal-fadilah, wab'ath-hu maqaman mahmudan alladhi wa'adtah.",
    translation: {
      fr: "Ô Allah, Seigneur de cet appel parfait et de la prière qui va s'accomplir, accorde à Muhammad le rang d'al-Wasilah et l'excellence, et élève-le à la station louée que Tu lui as promise.",
      en: 'O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the praised station that You have promised him.',
    },
    segments: [
      {
        ar: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ',
        translit: "Allahumma Rabba hadhihid-da'watit-tammah was-salatil-qa'imah",
        fr: "Ô Allah, Seigneur de cet appel parfait et de la prière qui s'établit.",
        en: 'O Allah, Lord of this perfect call and established prayer.',
      },
      {
        ar: 'آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ',
        translit: 'Ati Muhammadan al-wasilata wal-fadilah',
        fr: "Accorde à Muhammad al-Wasilah et l'excellence.",
        en: 'Grant Muhammad al-Wasilah and favor.',
      },
      {
        ar: 'وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
        translit: "Wab'ath-hu maqaman mahmudan alladhi wa'adtah",
        fr: 'Et élève-le à la station louée que Tu lui as promise.',
        en: 'And raise him to the praised station that You promised him.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 614',
      en: 'Sahih al-Bukhari 614',
      ar: 'صحيح البخاري ٦١٤',
    },
    authenticity: 'sahih',
    virtue: {
      fr: "« Mon intercession sera acquise au Jour de la Résurrection à celui qui dit cette invocation après avoir entendu l'Adhan. »",
      en: '"My intercession will be permissible on the Day of Resurrection for whoever says this after hearing the Adhan."',
      ar: 'من قالها حين يسمع النداء حلت له شفاعتي يوم القيامة.',
    },
  },

  {
    id: 'distress-relief-dua',
    categories: ['protection'],
    title: {
      fr: "Invocation en cas d'angoisse ou de détresse",
      en: 'Supplication in Distress & Anguish',
      ar: 'دعاء الكرب',
    },
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
    transliteration:
      "La ilaha illAllahu al-'Azimul-Halim, la ilaha illAllahu Rabbul-'Arshil-'Azim, la ilaha illAllahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim.",
    translation: {
      fr: "Point de divinité sauf Allah, l'Immense, le Longanime. Point de divinité sauf Allah, Seigneur du Trône immense. Point de divinité sauf Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du Noble Trône.",
      en: 'None has the right to be worshipped except Allah, the Supreme, the Forbearing. None has the right to be worshipped except Allah, Lord of the Magnificent Throne. None has the right to be worshipped except Allah, Lord of the heavens, Lord of the earth, and Lord of the Noble Throne.',
    },
    segments: [
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ',
        translit: "La ilaha illAllahu al-'Azimul-Halim",
        fr: "Point de divinité sauf Allah, l'Immense, le Longanime.",
        en: 'None is worthy of worship except Allah, the Supreme, the Forbearing.',
      },
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ',
        translit: "La ilaha illAllahu Rabbul-'Arshil-'Azim",
        fr: 'Point de divinité sauf Allah, Seigneur du Trône immense.',
        en: 'None is worthy of worship except Allah, Lord of the Magnificent Throne.',
      },
      {
        ar: 'لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
        translit: "La ilaha illAllahu Rabbus-samawati wa Rabbul-ardi wa Rabbul-'Arshil-Karim",
        fr: 'Point de divinité sauf Allah, Seigneur des cieux, de la terre et du Noble Trône.',
        en: 'None is worthy of worship except Allah, Lord of the heavens, earth, and Noble Throne.',
      },
    ],
    recommendedCount: 1,
    source: {
      fr: 'Sahih al-Bukhari 6346 • Sahih Muslim 2730',
      en: 'Sahih al-Bukhari 6346 • Sahih Muslim 2730',
      ar: 'صحيح البخاري ٦٣٤٦ • صحيح مسلم ٢٧٣٠',
    },
    authenticity: 'sahih',
    virtue: {
      fr: 'Invocation que le Prophète ﷺ récitait dans les moments d’épreuve et d’affliction intense.',
      en: 'The supplication the Prophet ﷺ recited in times of distress and hardship.',
      ar: 'كان النبي ﷺ يدعو بها عند الكرب والشدة.',
    },
  },

];

const CATEGORY_ORDER: Partial<Record<AdhkarCategory, readonly string[]>> = {
  after_prayer: [
    'prayer-istighfar-salam',
    'prayer-la-mania',
    'prayer-subhanallah-33',
    'prayer-alhamdulillah-33',
    'prayer-allahu-akbar-33',
    'tahlil-100',
    'ayat-al-kursi',
    'surah-al-ikhlas',
    'surah-al-falaq',
    'surah-an-nas',
    'prayer-ainni-ala-dhikrika',
  ],
  sleep: [
    'ayat-al-kursi',
    'sleep-baqarah-last-two',
    'surah-al-ikhlas',
    'surah-al-falaq',
    'surah-an-nas',
    'sleep-atamana-wa-saqana',
    'prayer-subhanallah-33',
    'prayer-alhamdulillah-33',
    'prayer-allahu-akbar-33',
    'allahumma-alim-al-ghayb',
    'sleep-bismika-rabbi-wadatu',
    'sleep-bismika-amutu',
  ],
  morning: [
    'ayat-al-kursi',
    'surah-al-ikhlas',
    'surah-al-falaq',
    'surah-an-nas',
    'morning-asbahna-mulk',
    'morning-bika-asbahna',
    'sayyid-al-istighfar',
    'bismillah-la-yadurru',
    'raditu-billahi',
    'ya-hayyu-ya-qayyum',
    'allahumma-afini',
    'allahumma-al-afwa',
    'allahumma-alim-al-ghayb',
    'morning-fitrat-islam',
    'morning-adada-khalqihi',
    'morning-ilman-nafian',
    'tahlil-100',
    'subhanallah-wa-bihamdihi-100',
  ],
  evening: [
    'ayat-al-kursi',
    'surah-al-ikhlas',
    'surah-al-falaq',
    'surah-an-nas',
    'evening-amsayna-mulk',
    'evening-bika-amsayna',
    'sayyid-al-istighfar',
    'bismillah-la-yadurru',
    'evening-kalimatillah-tammat',
    'raditu-billahi',
    'ya-hayyu-ya-qayyum',
    'allahumma-afini',
    'allahumma-al-afwa',
    'allahumma-alim-al-ghayb',
    'evening-fitrat-islam',
    'tahlil-100',
    'subhanallah-wa-bihamdihi-100',
  ],
};

export function getAdhkarCountForCategory(
  dikr: AuthenticDikr,
  category?: AdhkarCategory
): number {
  if (category && dikr.countByCategory && dikr.countByCategory[category] !== undefined) {
    return dikr.countByCategory[category]!;
  }
  return dikr.recommendedCount;
}

export function getAdhkarsByCategory(category: AdhkarCategory): AuthenticDikr[] {
  const filtered = AUTHENTIC_ADHKARS.filter(item => item.categories.includes(category));
  const order = CATEGORY_ORDER[category];
  if (!order) return filtered;

  const rank = new Map(order.map((id, idx) => [id, idx]));
  return [...filtered].sort((a, b) => {
    const rankA = rank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const rankB = rank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return rankA - rankB;
  });
}

export function findAuthenticDikrById(id: string): AuthenticDikr | undefined {
  return AUTHENTIC_ADHKARS.find(item => item.id === id);
}
