export const site = {
  name: 'पंडित सौरभ जी',
  nameEn: 'Pandit Sourabh Ji',
  phoneDisplay: '+91 6265066857',
  phone: '+916265066857',
  email: 'monuuguruujn@gmail.com',
  whatsapp: 'https://wa.me/916265066857',
  city: 'उज्जैन',
  state: 'मध्य प्रदेश',
  url: 'https://mangaldoshpuja.co.in',
};

export const createWhatsAppUrl = (message = 'नमस्ते, मुझे पूजा की जानकारी चाहिए।') =>
  `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const services = [
  {
    slug: 'kaal-sarp-dosh-puja',
    name: 'कालसर्प दोष पूजा',
    enName: 'Kaal Sarp Dosh Puja',
    image: '/images/kaal.png',
    short: 'कालसर्प दोष से संबंधित वैदिक अनुष्ठान, संकल्प और विधि की जानकारी एवं बुकिंग।',
  },
  {
    slug: 'mangal-dosh-puja',
    name: 'मंगल दोष / भात पूजा',
    enName: 'Mangal Dosh Puja',
    image: '/images/mangalbhat.png',
    short: 'मंगल दोष और मंगलनाथ मंदिर से संबंधित भात पूजा की जानकारी एवं व्यक्तिगत परामर्श।',
  },
  {
    slug: 'navgrah-shanti-puja',
    name: 'नवग्रह शांति पूजा',
    enName: 'Navgrah Shanti Puja',
    image: '/images/navgahre.png',
    short: 'नवग्रह शांति से जुड़ी वैदिक पूजन, मंत्र और हवन प्रक्रिया की जानकारी।',
  },
  {
    slug: 'rudrabhishek',
    name: 'रुद्राभिषेक',
    enName: 'Rudrabhishek',
    image: '/images/rudra.png',
    short: 'शिव आराधना के लिए रुद्राभिषेक की विधि, तैयारी और बुकिंग प्रक्रिया।',
  },
  {
    slug: 'mahamrityunjay-jaap',
    name: 'महामृत्युंजय जाप',
    enName: 'Mahamrityunjay Jaap',
    image: '/images/gallery-4.webp',
    short: 'महामृत्युंजय मंत्र जाप की संख्या, संकल्प और आयोजन की जानकारी।',
  },
  {
    slug: 'guru-chandal-dosh-puja',
    name: 'गुरु चांडाल दोष पूजा',
    enName: 'Guru Chandal Dosh Puja',
    image: '/images/gallery-5.webp',
    short: 'गुरु चांडाल योग से संबंधित परामर्श और वैदिक शांति विधि की जानकारी।',
  },
  {
    slug: 'vastu-shanti-puja',
    name: 'वास्तु शांति पूजा',
    enName: 'Vastu Shanti Puja',
    image: '/images/gallery-6.webp',
    short: 'नव निर्माण, गृह प्रवेश या वास्तु संबंधी पूजा की तैयारी एवं परामर्श।',
  },
  {
    slug: 'pitri-dosh-puja',
    name: 'पितृ दोष पूजा',
    enName: 'Pitri Dosh Puja',
    image: '/images/gallery-7.webp',
    short: 'पितृ संबंधी दोष, श्राद्ध और पिंडदान प्रक्रिया की जानकारी।',
  },
  {
    slug: 'grahan-dosh-puja',
    name: 'ग्रहण दोष शांति',
    enName: 'Grahan Dosh Puja',
    image: '/images/chamundajap.png',
    short: 'ग्रहीय स्थिति और ग्रहण काल से जुड़ी शांति अनुष्ठान की जानकारी।',
  },
  {
    slug: 'kundali-vishleshan',
    name: 'कुंडली विश्लेषण',
    enName: 'Kundali Vishleshan',
    image: '/images/kundali-chart.webp',
    short: 'जन्म तिथि, समय और स्थान के आधार पर व्यक्तिगत कुंडली परामर्श।',
  },
  {
    slug: 'baglamukhi-hawan',
    name: 'बगलामुखी हवन',
    enName: 'Baglamukhi Hawan',
    image: '/images/bhagla.png',
    short: 'मां बगलामुखी हवन की विधि, संकल्प और आयोजन की जानकारी।',
  },
];

export const gallery = [
  ['gallery-2.webp', 'दीप और पूजा की तैयारी'],
  ['gallery-4.webp', 'मंत्र जाप और पूजा स्थल'],
  ['gallery-5.webp', 'यजमान के लिए वैदिक पूजन'],
  ['gallery-6.webp', 'पूजा सामग्री और व्यवस्था'],
  ['gallery-7.webp', 'उज्जैन में धार्मिक कार्यक्रम'],
  ['gallery-8.webp', 'पूजा की पारंपरिक सजावट'],
  ['gallery-9.webp', 'वैदिक अनुष्ठान की झलक'],
];
