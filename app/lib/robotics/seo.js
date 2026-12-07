// Per-locale SEO for the landing page (/ and /vi/). Locale-independent tags live in nuxt.config.ts.
export const SEO_BASE = { en: 'https://blinky.io.vn/', vi: 'https://blinky.io.vn/vi/' };
const IMAGE = 'https://blinky.io.vn/og-image.png';

const TEXT = {
  en: {
    title: 'Blinky — Free 3D Arduino, ESP32 & Pico Circuit Simulator in Your Browser',
    description: 'Explore 13 Arduino, ESP32, Raspberry Pi Pico and STM32 boards in 3D, wire circuits pin to pin on a virtual breadboard with live electrical checks, and practice soldering. Free, no install.',
    keywords: 'Arduino simulator, ESP32 simulator, 3D circuit simulator, breadboard simulator online, Raspberry Pi Pico, STM32, electronics learning, maker, robotics',
    imageAlt: 'Blinky 3D board inspector showing an Arduino Uno R3 with numbered part labels',
    ogLocale: 'en_US', ogLocaleAlt: 'vi_VN',
    features: [
      '3D inspector for 13 maker boards: Arduino Uno, Nano, Mega, ESP32, ESP32-S3, ESP32-C3, NodeMCU, Raspberry Pi Pico, Pico W, Raspberry Pi 4, STM32 Blue Pill, Black Pill, Teensy 4.0',
      'Virtual breadboard workbench with pin-to-pin wiring and 14 modules',
      'Real-time electrical rule checks (shorts, 5 V into 3.3 V GPIO, missing GND)',
      '11 guided missions and free build mode',
      'Find-the-part quiz and 3D soldering assembly practice',
      'Side-by-side board comparison',
    ],
  },
  vi: {
    title: 'Blinky — Mô phỏng mạch điện Arduino, ESP32, Pico 3D miễn phí trên trình duyệt',
    description: 'Khám phá 13 bo mạch Arduino, ESP32, Raspberry Pi Pico và STM32 dạng 3D, đi dây từng chân trên breadboard ảo với kiểm tra lỗi điện theo thời gian thực, và thực hành hàn mạch. Miễn phí, không cần cài đặt.',
    keywords: 'mô phỏng Arduino, mô phỏng ESP32, mô phỏng mạch điện 3D, breadboard online, Raspberry Pi Pico, STM32, học điện tử, maker, robotics',
    imageAlt: 'Trình xem bo mạch 3D của Blinky: Arduino Uno R3 với nhãn đánh số từng linh kiện',
    ogLocale: 'vi_VN', ogLocaleAlt: 'en_US',
    features: [
      'Xem 3D 13 bo mạch maker: Arduino Uno, Nano, Mega, ESP32, ESP32-S3, ESP32-C3, NodeMCU, Raspberry Pi Pico, Pico W, Raspberry Pi 4, STM32 Blue Pill, Black Pill, Teensy 4.0',
      'Bàn mạch breadboard ảo, đi dây từng chân với 14 module',
      'Kiểm tra lỗi điện theo thời gian thực (chập mạch, cấp 5 V vào GPIO 3.3 V, thiếu GND)',
      '11 nhiệm vụ có hướng dẫn và chế độ lắp tự do',
      'Trắc nghiệm tìm linh kiện và thực hành tháo lắp, hàn mạch 3D',
      'So sánh các bo mạch cạnh nhau',
    ],
  },
};

export function seoFor(locale) {
  const l = locale === 'vi' ? 'vi' : 'en';
  return { ...TEXT[l], url: SEO_BASE[l], image: IMAGE };
}

export function jsonLdFor(locale) {
  const s = seoFor(locale);
  const lang = locale === 'vi' ? 'vi' : 'en';
  const org = { '@type': 'Organization', '@id': 'https://metoolzy.com/#organization', name: 'Metoolzy', url: 'https://metoolzy.com/', logo: 'https://metoolzy.com/logo-mark.svg' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebSite', '@id': `${SEO_BASE.en}#website`, url: SEO_BASE.en, name: 'Blinky', inLanguage: ['en', 'vi'], publisher: { '@id': org['@id'] } },
      {
        '@type': 'WebApplication',
        '@id': `${s.url}#app`,
        name: 'Blinky',
        url: s.url,
        description: s.description,
        applicationCategory: 'EducationalApplication',
        applicationSubCategory: 'Electronics circuit simulator',
        operatingSystem: 'Any (web browser with WebGL)',
        browserRequirements: 'Requires JavaScript and WebGL',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        image: s.image,
        screenshot: ['hero-inspector', 'workbench-lab', 'assembly-mode'].map((n) => `https://raw.githubusercontent.com/tannht/blinky/main/docs/screenshots/${n}.png`),
        featureList: s.features,
        inLanguage: lang,
        publisher: { '@id': org['@id'] },
        sameAs: ['https://github.com/tannht/blinky'],
      },
    ],
  };
}
