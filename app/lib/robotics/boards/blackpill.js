// STM32 "Black Pill" (WeAct Studio STM32F411CEU6) — 52.81 × 20.78 mm, matte black PCB, ENIG gold finish, USB-C.
// Orientation: USB-C on the left, SWD header on the right. P1 is the TOP row, P2 is the BOTTOM row.
import { Board } from '../core/board.js';
import { Builder, M } from '../core/builder.js';
import { qfn, sot23, soic, led, crystalSMD, crystalCyl, button, header, passives } from '../core/parts-ic.js';
import { usbC } from '../core/parts-conn.js';

const W = 52.81, H = 20.78, CY = H / 2;
const HX = (i) => 2.54 + 2.54 * i;           // 20 pins per row (2.54 .. 50.80)
const YT = CY + 7.62, YB = CY - 7.62;        // 15.24 mm (600 mil) row spacing
const FT = ' · 5 V tolerant';

// P1 (top row, from USB-C end towards SWD)
const TOP_ROW = [
  ['5V', '5V', '5 V VBUS from USB-C (or 5 V supply input, never both at once)', 'pwr'],
  ['G', 'GND', 'ground', 'gnd'],
  ['3V3', '3V3', '3.3 V output of the onboard regulator (max ~300 mA)', 'pwr'],
  ['B10', 'PB10', 'I2C2 SCL · SPI2 SCK · USART1 TX (alt)' + FT, 'com'],
  ['B2', 'PB2', 'BOOT1 strap · GPIO' + FT, 'ctl'],
  ['B1', 'PB1', 'analog input ADC1_IN9 · PWM TIM3_CH4 · 3.3 V only', 'ana'],
  ['B0', 'PB0', 'analog input ADC1_IN8 · PWM TIM3_CH3 · 3.3 V only', 'ana'],
  ['A7', 'PA7', 'SPI1 MOSI · ADC1_IN7 · PWM TIM3_CH2 · 3.3 V only', 'ana'],
  ['A6', 'PA6', 'SPI1 MISO · ADC1_IN6 · PWM TIM3_CH1 · 3.3 V only', 'ana'],
  ['A5', 'PA5', 'SPI1 SCK · ADC1_IN5 · PWM TIM2_CH1 · 3.3 V only', 'ana'],
  ['A4', 'PA4', 'SPI1 NSS · ADC1_IN4 · 3.3 V only', 'ana'],
  ['A3', 'PA3', 'USART2 RX · ADC1_IN3 · PWM TIM2_CH4 · 3.3 V only', 'ana'],
  ['A2', 'PA2', 'USART2 TX · ADC1_IN2 · PWM TIM2_CH3 · 3.3 V only', 'ana'],
  ['A1', 'PA1', 'ADC1_IN1 · PWM TIM2_CH2 · 3.3 V only', 'ana'],
  ['A0', 'PA0', 'KEY user button · WKUP · ADC1_IN0 · 3.3 V only', 'ana'],
  ['R', 'NRST', 'hardware reset — pull LOW to restart the chip', 'ctl'],
  ['C15', 'PC15', '32.768 kHz RTC crystal (OSC32 OUT) · 3 mA max', 'dig'],
  ['C14', 'PC14', '32.768 kHz RTC crystal (OSC32 IN) · 3 mA max', 'dig'],
  ['C13', 'PC13', 'built-in blue user LED (active LOW) · 3 mA max', 'dig'],
  ['VB', 'VBAT', 'RTC backup supply (1.65–3.6 V)', 'pwr'],
];

// P2 (bottom row, from USB-C end towards SWD)
const BOTTOM_ROW = [
  ['B12', 'PB12', 'SPI2 NSS · I2C2 SMBA' + FT, 'com'],
  ['B13', 'PB13', 'SPI2 SCK · TIM1_CH1N' + FT, 'com'],
  ['B14', 'PB14', 'SPI2 MISO · TIM1_CH2N' + FT, 'com'],
  ['B15', 'PB15', 'SPI2 MOSI · TIM1_CH3N' + FT, 'com'],
  ['A8', 'PA8', 'PWM TIM1_CH1 · MCO1 clock out · I2C3 SCL' + FT, 'dig'],
  ['A9', 'PA9', 'USART1 TX · PWM TIM1_CH2' + FT, 'com'],
  ['A10', 'PA10', 'USART1 RX · PWM TIM1_CH3' + FT, 'com'],
  ['A11', 'PA11', 'USB OTG D− · PWM TIM1_CH4' + FT, 'com'],
  ['A12', 'PA12', 'USB OTG D+' + FT, 'com'],
  ['A15', 'PA15', 'SPI1 NSS / JTDI · PWM TIM2_CH1' + FT, 'dig'],
  ['B3', 'PB3', 'SPI1 SCK / JTDO · PWM TIM2_CH2' + FT, 'dig'],
  ['B4', 'PB4', 'SPI1 MISO / NJTRST · I2C3 SDA' + FT, 'dig'],
  ['B5', 'PB5', 'SPI1 MOSI · PWM TIM3_CH2 · 3.3 V only', 'dig'],
  ['B6', 'PB6', 'I2C1 SCL · USART1 TX (alt) · PWM TIM4_CH1' + FT, 'com'],
  ['B7', 'PB7', 'I2C1 SDA · USART1 RX (alt) · PWM TIM4_CH2' + FT, 'com'],
  ['B8', 'PB8', 'I2C1 SCL (alt) · PWM TIM4_CH3' + FT, 'dig'],
  ['B9', 'PB9', 'I2C1 SDA (alt) · PWM TIM4_CH4' + FT, 'dig'],
  ['5V', '5V', '5 V VBUS from USB-C (or 5 V supply input)', 'pwr'],
  ['G', 'GND', 'ground', 'gnd'],
  ['3V3', '3V3', '3.3 V output of the onboard regulator', 'pwr'],
];

const SWD = [
  ['3V3', '3V3', '3.3 V reference for ST-Link debugger', 'pwr'],
  ['DIO', 'SWDIO', 'PA13 · SWD debug data', 'ctl'],
  ['CLK', 'SWCLK', 'PA14 · SWD debug clock', 'ctl'],
  ['GND', 'GND', 'ground', 'gnd'],
];

const BLACK = { pour: '#1a1c1f', base: '#0a0b0d', trace: '#32363d', silk: '#f1f1ec', edge: '#8b7745' };
const BLACK_BOTTOM = { ...BLACK, pour: '#2d3137', base: '#121417', trace: '#525862' };

export default {
  id: 'blackpill',
  name: 'STM32F411 Black Pill',
  maker: 'WeAct Studio (STM32F411CEU6)',
  year: 2019,
  tagline: '100 MHz Cortex-M4F with USB-C DFU',
  level: 'Intermediate',
  accent: '#3069d4',
  summary: 'The modern successor to the Blue Pill: a matte-black ENIG gold PCB built around ST’s STM32F411CEU6 (100 MHz ARM Cortex-M4 with hardware floating-point DSP, 512 KB Flash, 128 KB RAM) and a USB-C connector with built-in DFU bootloader so you can flash firmware straight over USB without an extra adapter.',
  specs: [
    ['Microcontroller', 'STM32F411CEU6 (ARM Cortex-M4F, 32-bit)'],
    ['Clock speed', '100 MHz (25 MHz HSE crystal)'],
    ['Flash memory', '512 KB (plus optional SOIC-8 SPI flash on bottom)'],
    ['RAM', '128 KB SRAM'],
    ['Logic level', '3.3 V (non-ADC pins mostly 5 V tolerant)'],
    ['Header pins', '40 side pins + 4 SWD pins'],
    ['Analog inputs', '10 channels, 12-bit ADC'],
    ['On-board I/O', 'Blue LED (PC13, active-low) + User KEY button (PA0)'],
    ['Boot & Reset', 'BOOT0 & NRST push-buttons + factory USB DFU'],
    ['USB', 'USB Type-C (native Full-Speed USB OTG on PA11/PA12)'],
    ['Size', '52.81 × 20.78 mm'],
  ],
  compare: { mcu: 'STM32F411CEU6', clock: '100 MHz', flash: '512 KB', ram: '128 KB', gpio: '32', analog: '10 (12-bit)', wireless: '—', logic: '3.3 V', price: '≈ $5–7' },
  highlights: [
    'Hardware FPU (Cortex-M4F) crunches quaternion IMUs, Kalman filters and PID loops effortlessly',
    'Built-in factory USB DFU bootloader: hold BOOT0 + tap NRST to flash straight over USB-C',
    'Huge memory upgrade over Blue Pill: 512 KB flash and 128 KB RAM in the exact same pocket width',
    'Dedicated User KEY button on PA0 and gold-plated ENIG pads',
  ],
  cautions: [
    'Do NOT apply 5 V to analog pins PA0–PA7, PB0, PB1, PB5 or PC13–PC15 — they are strictly 3.3 V.',
    'Do not feed 5 V into the 5V pin while USB-C is plugged in unless your supply matches USB VBUS safely.',
    'If flashing with USB DFU fails to appear, hold BOOT0 before pressing NRST, release NRST first, then release BOOT0.',
    'The user LED on PC13 is wired to 3.3 V, so digitalWrite(PC13, LOW) turns it ON.',
  ],
  uses: [
    'Drone flight controller or balancing robot running 1 kHz+ IMU sensor fusion',
    'Brushless motor FOC controller using 16-bit/32-bit hardware timers',
    'High-speed USB MIDI, HID gamepad or USB-to-CAN instrument',
    'CircuitPython / MicroPython microcontroller with 512 KB built-in flash',
  ],
  parts: {
    mcu: { name: 'STM32F411CEU6 (UFQFPN-48)', text: '100 MHz ARM Cortex-M4F in a compact leadless 7×7 mm QFN package rotated 45° for clean trace fan-out.' },
    usb: { name: 'USB Type-C port', text: 'Delivers 5 V VBUS power and connects native Full-Speed USB (PA11/PA12) for DFU firmware uploads and virtual serial.' },
    btn_boot: { name: 'BOOT0 button', text: 'Push-button replacing the old jumpers: hold it down while tapping NRST to enter ST’s built-in USB DFU bootloader.' },
    btn_rst: { name: 'NRST button', text: 'Resets the STM32F411 immediately.' },
    btn_key: { name: 'KEY user button (PA0)', text: 'A programmable button connected directly to PA0 — great for mode switching or starting robot runs.' },
    crystal: { name: '25 MHz SMD crystal', text: 'High-accuracy 25 MHz crystal multiplied internally to 100 MHz system clock and 48 MHz USB clock.' },
    crystal32k: { name: '32.768 kHz RTC crystal', text: 'Watch crystal on PC14/PC15 for the low-power real-time clock.' },
    swd: { name: 'SWD 4-pin debug port', text: 'Connect an ST-Link debugger here (3V3, SWDIO, SWCLK, GND) for hardware breakpoints and single-step debugging.' },
    led_c13: { name: 'Blue LED (PC13)', text: 'User LED driven active-LOW by pin PC13.' },
    led_pwr: { name: 'Red PWR LED', text: 'Indicates 3.3 V supply rail is active.' },
    reg3v3: { name: '3.3 V LDO regulator (bottom)', text: 'Steps USB 5 V down to 3.3 V for the microcontroller and sensors.' },
    flash_pads: { name: 'SPI Flash footprint (bottom)', text: 'Empty SOIC-8 pads on the underside for optional W25Q32/64 external SPI flash.' },
    hdr_top: { name: 'P1 pin row (5V … VB)', text: '20 gold-plated pins: 5V, GND, 3V3, PA0–PA7 analog/SPI1, KEY, NRST and RTC crystal pins.' },
    hdr_bottom: { name: 'P2 pin row (B12 … 3V3)', text: '20 gold-plated pins: SPI2 (PB12–15), USART1, USB D−/D+, I2C1 and timer PWM.' },
  },
  partOrder: ['mcu', 'led_c13', 'led_pwr', 'crystal', 'crystal32k', 'btn_boot', 'btn_rst', 'btn_key', 'usb', 'swd', 'hdr_top', 'hdr_bottom'],
  pinNotes: [
    { title: 'USB DFU built in', text: 'Unlike the Blue Pill, Black Pill ships with ST’s factory USB DFU bootloader in ROM — hold BOOT0, tap NRST, and flash directly via USB-C.' },
    { title: 'SPI1 & I2C1', text: 'I2C1 is on PB6 (SCL) and PB7 (SDA), or PB8/PB9. SPI1 uses PA5 (SCK), PA6 (MISO), PA7 (MOSI).' },
    { title: '5 V tolerant pins', text: 'Check the tooltip per pin: PB12–PB15, PA8–PA15, PB3–PB9 tolerate 5 V digital inputs; analog ADC pins PA0–PA7 and PB0–PB1 are strictly 3.3 V.' },
  ],
  code: {
    title: 'First sketch: blink PC13 & read KEY (PA0)',
    lang: 'cpp',
    src: `// WeAct STM32F411 Black Pill: LED = PC13 (active LOW), KEY = PA0 (active LOW)
void setup() {
  pinMode(PC13, OUTPUT);
  pinMode(PA0, INPUT_PULLUP);
}

void loop() {
  int speedMs = digitalRead(PA0) == LOW ? 100 : 400;
  digitalWrite(PC13, LOW);   // LED ON
  delay(speedMs);
  digitalWrite(PC13, HIGH);  // LED OFF
  delay(speedMs);
}`,
  },
  quiz: [
    { q: 'Find the STM32F411CEU6 Cortex-M4F microcontroller', part: 'mcu', hint: 'Leadless square chip rotated 45° near the center' },
    { q: 'Which button do you hold with NRST to enter USB DFU bootloader mode?', part: 'btn_boot', hint: 'Small push-button labeled BOOT0 near the USB-C end' },
    { q: 'Find the programmable user button wired to PA0', part: 'btn_key', hint: 'Push-button labeled KEY near the MCU' },
    { q: 'Where do you attach an ST-Link hardware debugger?', part: 'swd', hint: '4-pin right-angle header on the far right edge' },
    { q: 'Find the high-speed 25 MHz crystal', part: 'crystal', hint: 'Small rectangular ceramic/metal SMD crystal next to the MCU' },
  ],
  facts: [
    'WeAct Studio’s Black Pill popularized matte-black ENIG gold solder finish on budget STM32 boards.',
    'An unpopulated SOIC-8 footprint on the underside lets makers solder extra Winbond SPI flash for CircuitPython storage.',
  ],

  build(opts = {}) {
    const b = new Board({ w: W, h: H, t: 1.6, r: 0.9, theme: BLACK, finish: 'gold', quality: opts.quality ?? 1 });
    if (typeof b._paint === 'function') {
      const paint = b._paint.bind(b);
      b._paint = (side) => { b.theme = side === 'bottom' ? BLACK_BOTTOM : BLACK; try { return paint(side); } finally { b.theme = BLACK; } };
    }
    const T = (pts, w = 0.2) => b.trace(pts, { w });
    const TB = (pts, w = 0.2) => b.trace(pts, { w, side: 'bottom' });

    // MCU UFQFPN-48 diamond
    const CX = 31.8;
    b.tag(qfn(b, { x: CX, y: CY, rot: 135, body: 7.0, pins: 12, pitch: 0.5, h: 0.65, text: ['STM32F411', 'CEU6', 'ARM M4F'] }), 'mcu');

    // Pin rows
    b.tag(header(b, { x: HX(9.5), y: YT, nx: 20, type: 'maleDown', pin1: false }), 'hdr_top');
    b.tag(header(b, { x: HX(9.5), y: YB, nx: 20, type: 'maleDown', pin1: false }), 'hdr_bottom');
    for (let i = 0; i < 20; i++) {
      const t = TOP_ROW[i], q = BOTTOM_ROW[i];
      b.pin(HX(i), YT, t[1], t[2], t[3]);
      b.pin(HX(i), YB, q[1], q[2], q[3]);
      for (const side of ['top', 'bottom']) {
        const o = { size: 0.72, side, rot: side === 'bottom' ? 180 : 0 };
        b.text(t[0], HX(i), H - 0.95, o);
        b.text(q[0], HX(i), 0.95, o);
      }
      if (i >= 3 && i <= 17) {
        T([[HX(i), YT], [HX(i), CY + 4.4], [CX + (i - 10) * 0.4, CY + 2.5]], 0.18);
        TB([[HX(i), YB], [HX(i), CY - 4.4], [CX + (i - 10) * 0.4, CY - 2.5]], 0.18);
      }
    }

    // SWD right-angle header
    const SX = 51.4;
    b.tag(header(b, { x: SX, y: CY, rot: 90, nx: 4, type: 'maleRA' }), 'swd');
    b.tag(b.place(new Builder().box(2.36, 10.0, 0.08, M.black, 0, 0, 0.03).build('bp-swd-base'), SX + 2.75, CY), 'swd');
    SWD.forEach((s, i) => {
      const y = CY + (i - 1.5) * 2.54;
      b.pin(SX, y, s[1], s[2], s[3]);
      b.text(s[0], 48.6, y, { size: 0.68 });
    });

    // USB-C on left edge
    b.tag(usbC(b, { x: -0.6, y: CY }), 'usb');

    // Crystals
    b.tag(crystalSMD(b, { x: 22.8, y: CY - 1.8, size: [3.2, 2.5], h: 0.75, text: '25.000' }), 'crystal');
    b.tag(crystalCyl(b, { x: 43.2, y: CY + 2.2, len: 5.5, d: 1.8 }), 'crystal32k');

    // Buttons: BOOT0, NRST, KEY
    b.tag(button(b, { x: 11.2, y: CY + 2.3, type: 'smd', cap: 'white' }), 'btn_boot');
    b.text('BOOT0', 11.2, CY + 4.9, { size: 0.65, weight: 700 });
    b.tag(button(b, { x: 11.2, y: CY - 2.3, type: 'smd', cap: 'white' }), 'btn_rst');
    b.text('NRST', 11.2, CY - 4.9, { size: 0.65, weight: 700 });
    b.tag(button(b, { x: 17.6, y: CY + 2.1, type: 'smd', cap: 'white' }), 'btn_key');
    b.text('KEY', 17.6, CY + 4.6, { size: 0.65, weight: 700 });

    // LEDs
    b.tag(led(b, { x: 42.0, y: CY - 2.2, rot: 90, color: 'blue' }), 'led_c13');
    b.text('C13', 42.0, CY - 3.9, { size: 0.65, weight: 700 });
    b.tag(led(b, { x: 8.0, y: CY + 3.4, rot: 90, color: 'red' }), 'led_pwr');
    b.text('PWR', 8.0, CY + 4.9, { size: 0.62, weight: 700 });

    // Bottom LDO + empty SOIC-8 SPI flash pads
    b.tag(sot23(b, { x: 11.5, y: CY, n: 5, side: 'bottom', text: '33K' }), 'reg3v3');
    b.tag(soic(b, { x: 24.5, y: CY, n: 8, pitch: 1.27, bodyW: 3.9, bodyL: 4.9, span: 6.0, h: 1.4, side: 'bottom', text: ['W25Q64'] }), 'flash_pads');

    passives(b, [
      ['cap', 22.8, CY + 1.8, 0], ['cap', 25.4, CY + 2.6, 90],
      ['res', 39.2, CY - 2.2, 90, { text: '102' }],
      ['res', 8.2, CY - 3.2, 0, { text: '220' }],
      ['res', 14.5, CY - 2.4, 90, { text: '103' }],
    ]);

    T([[6.8, CY + 0.3], [14.0, CY + 0.3], [15.8, CY - 1.8], [22.0, CY - 1.8]], 0.22);
    T([[6.8, CY - 0.3], [14.0, CY - 0.3], [15.8, CY - 2.4], [22.0, CY - 2.4]], 0.22);

    b.text('BlackPill', 21.0, CY + 4.5, { size: 1.05, weight: 700 });
    b.text('STM32F411', 21.0, CY - 4.7, { size: 0.85, weight: 600 });
    b.text('WeAct BlackPill V3.0', 36.0, CY, { size: 1.05, weight: 700, side: 'bottom', rot: 180 });

    return b.finish();
  },
};
