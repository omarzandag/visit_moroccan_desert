import { Injectable, signal } from '@angular/core';

export type Language = 'EN' | 'FR' | 'AR';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang = signal<Language>('EN');

  private translations: Record<Language, Record<string, string>> = {
    'EN': {
       'nav.home': 'Home',
       'nav.destinations': 'Destinations',
       'nav.contact': 'Contact',
       'nav.book': 'Book a Visit',
       'hero.subtitle': 'Discover the Magic',
       'hero.title1': 'Journey Into The Heart Of',
       'hero.title2': 'Moroccan Sands',
       'hero.desc': 'Experience unforgettable nights under the stars, majestic golden dunes, and authentic nomad culture.',
       'hero.explore': 'Explore Destinations',
       'hero.contact': 'Contact Us',
       'dest.subtitle': 'Our Packages',
       'dest.title': 'Explore Moroccan Deserts',
       'dest.desc': 'Choose your perfect desert getaway. Scroll through the pictures to see the real experience!',
       'dest.pricePerPerson': '/ person',
       'dest.readMore': 'Read More',
       'dest.readLess': 'Read Less',
       'dest.book': 'Book This Trip',
       'contact.subtitle': 'Book Your Visit',
       'contact.title': 'Contact Us',
       'contact.desc': 'Fill out the form below and our team will get back to you to organize your unforgettable desert trip.',
       'contact.name': 'Full Name',
       'contact.email': 'Email Address',
       'contact.phone': 'Phone Number',
       'contact.dest': 'Preferred Destination',
       'contact.dest.select': 'Select a destination',
       'contact.dest.other': 'Other / Custom Trip',
       'contact.msg': 'Your Message / Requests',
       'contact.send': 'Send Inquiry',
       'dest.merzouga.desc': 'Experience the towering dunes of Erg Chebbi, camel trekking, and a night in a luxury desert camp under the stars.',
       'dest.zagora.desc': 'A perfect short trip featuring the Draa Valley oasis, ancient kasbahs, and a peaceful desert landscape.',
       'dest.agafay.desc': 'Just outside Marrakech, the Agafay rocky desert offers a stunning lunar-like landscape for quad biking and sunset dinners.',
       'dest.ouarzazate.desc': 'The gateway to the Sahara — discover UNESCO kasbahs, dramatic Atlas mountains, and the legendary film studios of Ouarzazate.',
       'dest.mhamid.desc': 'The last oasis before the great Sahara, Mhamid El Ghezlan offers raw, untouched dunes and authentic Saharan stargazing experiences.',
       'dest.errachidia.desc': 'A vibrant oasis city nestled in the Ziz Valley, offering lush palm groves, ancient ksour, and access to the Saharan dunes of Merzouga.',
       'footer.desc': 'Your gateway to authentic desert experiences in Morocco. We offer the best camps and excursions across the majestic dunes.',
       'footer.links': 'Quick Links',
       'footer.contact': 'Contact Info',
       'footer.location': 'Location',
       'footer.rights': 'Moroccan Desert Visit. All rights reserved.',
       'scroll.hint': 'Scroll 👉'
    },
    'FR': {
       'nav.home': 'Accueil',
       'nav.destinations': 'Destinations',
       'nav.contact': 'Contact',
       'nav.book': 'Réserver',
       'hero.subtitle': 'Découvrez la Magie',
       'hero.title1': 'Voyage au Cœur des',
       'hero.title2': 'Sables Marocains',
       'hero.desc': 'Vivez des nuits inoubliables sous les étoiles, des dunes dorées majestueuses et une culture nomade authentique.',
       'hero.explore': 'Explorer Destinations',
       'hero.contact': 'Contactez-nous',
       'dest.subtitle': 'Nos Forfaits',
       'dest.title': 'Explorer les Déserts',
       'dest.desc': 'Choisissez votre escapade idéale. Faites défiler les photos pour voir la vraie expérience !',
       'dest.pricePerPerson': '/ personne',
       'dest.readMore': 'Lire la suite',
       'dest.readLess': 'Réduire',
       'dest.book': 'Réserver ce voyage',
       'contact.subtitle': 'Réservez votre visite',
       'contact.title': 'Contactez-nous',
       'contact.desc': 'Remplissez le formulaire ci-dessous et notre équipe vous contactera pour organiser votre voyage inoubliable.',
       'contact.name': 'Nom complet',
       'contact.email': 'Adresse e-mail',
       'contact.phone': 'Numéro de téléphone',
       'contact.dest': 'Destination préférée',
       'contact.dest.select': 'Sélectionnez une destination',
       'contact.dest.other': 'Autre / Voyage sur mesure',
       'contact.msg': 'Votre message / Demandes',
       'contact.send': 'Envoyer la demande',
       'dest.merzouga.desc': 'Découvrez les dunes imposantes de l\'Erg Chebbi, les randonnées à dos de chameau et une nuit dans un camp de luxe.',
       'dest.zagora.desc': 'Un voyage court parfait avec l\'oasis de la vallée du Draa, les anciennes kasbahs et un paysage paisible.',
       'dest.agafay.desc': 'Le désert rocheux d\'Agafay offre un paysage lunaire époustouflant pour le quad et les dîners au coucher du soleil.',
       'dest.ouarzazate.desc': 'La porte du Sahara — découvrez les kasbahs classées par l\'UNESCO, les majestueuses montagnes du Haut Atlas et les célèbres studios de cinéma.',
       'dest.mhamid.desc': 'Dernière oasis avant le grand Sahara, Mhamid El Ghezlan offre des dunes vierges et des nuits d\'étoiles authentiques au cœur du désert.',
       'dest.errachidia.desc': 'Une ville oasis nichée dans la vallée du Ziz, avec ses palmeraies luxuriantes, ses anciens ksour et un accès aux dunes sahariennes.',
       'footer.desc': 'Votre porte d\'entrée vers des expériences authentiques dans le désert au Maroc. Nous proposons les meilleurs camps.',
       'footer.links': 'Liens rapides',
       'footer.contact': 'Coordonnées',
       'footer.location': 'Emplacement',
       'footer.rights': 'Visite du Désert Marocain. Tous droits réservés.',
       'scroll.hint': 'Défiler 👉'
    },
    'AR': {
       'nav.home': 'الرئيسية',
       'nav.destinations': 'الوجهات',
       'nav.contact': 'تواصل معنا',
       'nav.book': 'احجز رحلة',
       'hero.subtitle': 'اكتشف السحر',
       'hero.title1': 'رحلة إلى قلب',
       'hero.title2': 'الرمال المغربية',
       'hero.desc': 'عش ليالي لا تُنسى تحت النجوم، والكثبان الذهبية الساحرة، وثقافة البدو الأصيلة.',
       'hero.explore': 'استكشف الوجهات',
       'hero.contact': 'تواصل معنا',
       'dest.subtitle': 'باقاتنا',
       'dest.title': 'استكشف الصحاري المغربية',
       'dest.desc': 'اختر رحلتك الصحراوية المثالية. تصفح الصور لرؤية التجربة الحقيقية!',
       'dest.pricePerPerson': '/ للشخص',
       'dest.readMore': 'اقرأ المزيد',
       'dest.readLess': 'اقرأ أقل',
       'dest.book': 'احجز هذه الرحلة',
       'contact.subtitle': 'احجز زيارتك',
       'contact.title': 'تواصل معنا',
       'contact.desc': 'املأ النموذج أدناه وسيتواصل معك فريقنا لتنظيم رحلتك الصحراوية التي لا تُنسى.',
       'contact.name': 'الاسم الكامل',
       'contact.email': 'البريد الإلكتروني',
       'contact.phone': 'رقم الهاتف',
       'contact.dest': 'الوجهة المفضلة',
       'contact.dest.select': 'اختر وجهة',
       'contact.dest.other': 'أخرى / رحلة مخصصة',
       'contact.msg': 'رسالتك / طلباتك',
       'contact.send': 'إرسال الطلب',
       'dest.merzouga.desc': 'جرب الكثبان الرملية الشاهقة في عرق الشبي، وركوب الجمال، وقضاء ليلة في مخيم صحراوي تحث النجوم.',
       'dest.zagora.desc': 'رحلة قصيرة مثالية تتميز بواحة وادي درعة والقصبات القديمة والمناظر الطبيعية الصحراوية الهادئة.',
       'dest.agafay.desc': 'خارج مراكش، تقدم صحراء أكفاي الصخرية مناظر طبيعية مذهلة لركوب الدراجات الرباعية وعشاء الغروب.',
       'dest.ouarzazate.desc': 'بوابة الصحراء — اكتشف قصبات مدرجة على قائمة اليونسكو وجبال الأطلس وأشهر استوديوهات السينما في ورزازات.',
       'dest.mhamid.desc': 'آخر واحة قبل الصحراء الكبرى، تقدم مْحاميد الغزلان كثباناً رملية بكراً وتجربة مشاهدة النجوم في عمق الصحراء الأصيلة.',
       'dest.errachidia.desc': 'مدينة واحية تقع في وادي زيز، تزخر بغابات النخيل وقصور الصخر العتيقة والكثبان الصحراوية المتاخمة لمرزوكة.',
       'footer.desc': 'بوابتك لتجارب صحراوية أصيلة في المغرب. نقدم أفضل المخيمات والرحلات عبر الكثبان المهيبة.',
       'footer.links': 'روابط سريعة',
       'footer.contact': 'معلومات الاتصال',
       'footer.location': 'الموقع',
       'footer.rights': 'زيارة الصحراء المغربية. كل الحقوق محفوظة.',
       'scroll.hint': 'تصفح 👈'
    }
  };

  setLanguage(lang: Language) {
    this.currentLang.set(lang);
    if (lang === 'AR') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = lang.toLowerCase();
    }
  }

  translate(key: string): string {
    return this.translations[this.currentLang()][key] || key;
  }
}
