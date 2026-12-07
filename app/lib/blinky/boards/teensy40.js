// PJRC Teensy 4.0 — 35.56 × 17.78 mm, 600 MHz ARM Cortex-M7 (i.MX RT1062 BGA), Micro-USB on the left.
import { Board } from '../core/board.js';
import { bga, qfn, soic, sot23, led, crystalSMD, button, header, passives } from '../core/parts-ic.js';
import { usbMicro } from '../core/parts-conn.js';

const W = 35.56, H = 17.78, CY = H / 2;
const HX = (i) => 1.27 + 2.54 * i;           // 14 pins per row (1.27 .. 34.29)
const YB = CY - 7.62, YT = CY + 7.62;        // 15.24 mm (600 mil) spacing

// Oriented with Micro-USB on the left (90° CCW vs USB-up card):
// Bottom row: GND, 0..12. Top row: Vin, GND, 3.3V, 23..13.
const BOTTOM_ROW = [
  ['G', 'GND', 'ground', 'gnd'],
  ['0', 'Pin 0', 'RX1 (UART6) · PWM · CRX2 (CAN2 RX)', 'com'],
  ['1', 'Pin 1', 'TX1 (UART6) · PWM · CTX2 (CAN2 TX)', 'com'],
  ['2', 'Pin 2', 'digital I/O · PWM · FlexPWM4_2A', 'dig'],
  ['3', 'Pin 3', 'digital I/O · PWM · FlexPWM4_2B', 'dig'],
  ['4', 'Pin 4', 'digital I/O · PWM · FlexPWM2_0A', 'dig'],
  ['5', 'Pin 5', 'digital I/O · PWM · FlexPWM2_1A', 'dig'],
  ['6', 'Pin 6', 'digital I/O · PWM · FlexPWM2_2A', 'dig'],
  ['7', 'Pin 7', 'RX2 (UART4) · PWM · I2S1 OUT1A', 'com'],
  ['8', 'Pin 8', 'TX2 (UART4) · PWM · I2S1 IN1', 'com'],
  ['9', 'Pin 9', 'digital I/O · PWM · FlexPWM2_2B', 'dig'],
  ['10', 'Pin 10', 'SPI0 CS · PWM · MQSR', 'com'],
  ['11', 'Pin 11', 'SPI0 MOSI · PWM · CTX1 (CAN1 TX)', 'com'],
  ['12', 'Pin 12', 'SPI0 MISO · PWM · CRX1 (CAN1 RX)', 'com'],
];

const TOP_ROW = [
  ['Vin', 'Vin', 'power input 3.6–5.5 V (or 5 V out from USB)', 'pwr'],
  ['G', 'GND', 'ground', 'gnd'],
  ['3V', '3.3V', '3.3 V output from on-board regulator (250 mA max)', 'pwr'],
  ['23', 'Pin 23 (A9)', 'analog input A9 · PWM · CRX1', 'ana'],
  ['22', 'Pin 22 (A8)', 'analog input A8 · PWM · CTX1', 'ana'],
  ['21', 'Pin 21 (A7)', 'analog input A7 · RX5 · BCLK1', 'ana'],
  ['20', 'Pin 20 (A6)', 'analog input A6 · TX5 · LRCLK1', 'ana'],
  ['19', 'Pin 19 (A5)', 'analog input A5 · I2C0 SCL · PWM', 'com'],
  ['18', 'Pin 18 (A4)', 'analog input A4 · I2C0 SDA · PWM', 'com'],
  ['17', 'Pin 17 (A3)', 'analog input A3 · TX4 · SDA1', 'ana'],
  ['16', 'Pin 16 (A2)', 'analog input A2 · RX4 · SCL1', 'ana'],
  ['15', 'Pin 15 (A1)', 'analog input A1 · PWM · S/PDIF IN', 'ana'],
  ['14', 'Pin 14 (A0)', 'analog input A0 · TX3 · S/PDIF OUT', 'ana'],
  ['13', 'Pin 13', 'SPI0 SCK · built-in orange LED', 'dig'],
];

export default {
  id: 'teensy40',
  name: 'Teensy 4.0',
  maker: 'PJRC',
  year: 2019,
  tagline: '600 MHz Cortex-M7 in a stamp footprint',
  level: 'Advanced',
  accent: '#15803d',
  summary: 'One of the fastest microcontroller boards in a 35.6 × 17.8 mm breadboard footprint. Built around NXP’s i.MX RT1062 ARM Cortex-M7 running at 600 MHz with 1 MB RAM, dual-issue superscalar execution, high-speed USB (480 Mbps), three CAN-FD buses and hardware FPU — ideal when an Uno or ESP32 cannot keep up with real-time math.',
  specs: [
    ['Microcontroller', 'NXP i.MX RT1062 (ARM Cortex-M7, dual-issue 600 MHz)'],
    ['Flash memory', '2 MB QSPI Flash'],
    ['RAM', '1024 KB (512 KB tightly-coupled SRAM)'],
    ['Logic level', '3.3 V ONLY (not 5 V tolerant)'],
    ['Header pins', '28 side pins + bottom-side SDIO/USB host pads'],
    ['Analog inputs', '14 channels (10-bit / 12-bit ADC)'],
    ['PWM outputs', 'Up to 31 PWM pins'],
    ['Buses', '7 × Serial, 3 × I²C, 3 × SPI, 3 × CAN (1 CAN-FD), 2 × I²S'],
    ['USB', 'USB 2.0 High-Speed 480 Mbps (Micro-USB)'],
    ['Size', '35.56 × 17.78 mm (1.4 × 0.7 in)'],
  ],
  compare: { mcu: 'i.MX RT1062 (M7)', clock: '600 MHz', flash: '2 MB', ram: '1 MB', gpio: '40 (24 side)', analog: '14 (12-bit)', wireless: '—', logic: '3.3 V', price: '≈ $24' },
  highlights: [
    '600 MHz Cortex-M7 executes two instructions per clock with 64-bit hardware double-precision FPU',
    '480 Mbps High-Speed USB lets you stream multi-channel audio, camera data or fast telemetry',
    'Built-in CAN-FD transceiver support and FlexIO programmable digital state machines',
    'Massive 1 MB RAM easily buffers FFTs, audio delays and real-time control logs',
  ],
  cautions: [
    'Strictly 3.3 V on EVERY I/O pin — even 5 V briefly can permanently destroy the i.MX RT1062.',
    'Do not source motors or heavy loads from the 3.3V pin (250 mA max limit).',
    'The button on the end is PROGRAM, not RESET — pressing it puts the board into bootloader upload mode.',
    'At 600 MHz the CPU runs warm under sustained load; active dynamic frequency scaling lowers power automatically when idle.',
  ],
  uses: [
    'High-rate quadcopter/rocket control loop or brushless gimbal controller',
    'Polyphonic real-time audio synthesizer or multi-band DSP effects box',
    'CAN-FD automotive or robotic actuator bus gateway',
    'CNC motion interpolator or high-FPS LED matrix driver',
  ],
  parts: {
    mcu: { name: 'i.MX RT1062 BGA SoC', text: '600 MHz ARM Cortex-M7 crossover processor in a 10×10 mm BGA package — the engine behind Teensy 4.0.' },
    bootmcu: { name: 'MKL02 bootloader chip', text: 'Dedicated helper microcontroller that handles PJRC’s unbrickable pushbutton bootloader over SWD.' },
    flash: { name: '2 MB QSPI Flash (W25Q16)', text: 'External quad-SPI memory storing your compiled firmware and lookup tables.' },
    crystal: { name: '24 MHz reference crystal', text: 'Feeds the on-chip PLL to generate the 600 MHz CPU clock and 480 MHz USB PHY clock.' },
    usb: { name: 'Micro-USB connector', text: 'Supplies 5 V to Vin and handles 480 Mbps High-Speed USB uploads, Serial, MIDI and Audio.' },
    reg3v3: { name: 'TLV75733P 3.3 V regulator', text: 'Powers the board’s 3.3 V rail and internal core power sequencing.' },
    prog: { name: 'PROGRAM pushbutton', text: 'Forces the MKL02 chip to halt the RT1062 and enter HalfKay USB bootloader mode.' },
    led13: { name: 'Orange LED (pin 13)', text: 'User LED connected to digital pin 13 / SPI0 SCK.' },
    hdr_top: { name: 'Top header (Vin … 13)', text: 'Vin (3.6–5.5 V), GND, 3.3V, pins 23–14 (analog + I²C0 on 18/19) and LED pin 13.' },
    hdr_bottom: { name: 'Bottom header (GND … 12)', text: 'GND plus digital/PWM/UART/SPI0 pins 0 through 12.' },
  },
  partOrder: ['mcu', 'bootmcu', 'flash', 'crystal', 'reg3v3', 'led13', 'prog', 'usb', 'hdr_top', 'hdr_bottom'],
  pinNotes: [
    { title: '3.3 V only', text: 'Every signal pin is strictly 3.3 V. Always use a level shifter or resistor divider before reading 5 V sensors.' },
    { title: 'I²C & SPI defaults', text: 'Primary I²C0 is on pin 18 (SDA0) and pin 19 (SCL0). Primary SPI0 is 10 (CS), 11 (MOSI), 12 (MISO), 13 (SCK).' },
    { title: 'Serial ports', text: 'Serial1 uses pins 0 (RX1) and 1 (TX1), Serial2 uses pins 7 (RX2) and 8 (TX2) — completely independent of USB Serial.' },
  ],
  code: {
    title: 'First sketch: blink pin 13 at 600 MHz',
    lang: 'cpp',
    src: `// PJRC Teensy 4.0 — built-in orange LED is on pin 13
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(13, HIGH);
  Serial.println("600 MHz tick!");
  delay(250);
  digitalWrite(13, LOW);
  delay(250);
}`,
  },
  quiz: [
    { q: 'Find the 600 MHz i.MX RT1062 Cortex-M7 processor', part: 'mcu', hint: 'Large square BGA chip centered on the board' },
    { q: 'Where is the 2 MB QSPI Flash storing your firmware?', part: 'flash', hint: '8-pin SOIC memory chip to the right of the main processor' },
    { q: 'Which chip manages the unbrickable bootloader?', part: 'bootmcu', hint: 'Tiny QFN chip near the USB end' },
    { q: 'Find the PROGRAM button used for manual bootloader entry', part: 'prog', hint: 'Pushbutton at the right-hand edge opposite USB' },
    { q: 'Where is the built-in orange LED on pin 13?', part: 'led13', hint: 'Tiny SMD LED near the USB end' },
  ],
  facts: [
    'Teensy 4.0 keeps the exact 35.56 × 17.78 mm pin footprint of Teensy 3.2 despite jumping from 72 MHz Cortex-M4 to 600 MHz Cortex-M7.',
    'Because the i.MX RT1062 lacks internal flash, Teensy 4.0 fetches and caches code at high speed from the external Winbond QSPI flash chip.',
  ],

  build(opts = {}) {
    const b = new Board({ w: W, h: H, t: 1.6, r: 0.7, theme: 'green', finish: 'gold', quality: opts.quality ?? 1 });
    const T = (pts, w = 0.18) => b.trace(pts, { w });
    const TB = (pts, w = 0.18) => b.trace(pts, { w, side: 'bottom' });

    b.tag(header(b, { x: HX(6.5), y: YT, nx: 14, type: 'maleDown', pin1: false }), 'hdr_top');
    b.tag(header(b, { x: HX(6.5), y: YB, nx: 14, type: 'maleDown', pin1: false }), 'hdr_bottom');

    for (let i = 0; i < 14; i++) {
      const t = TOP_ROW[i], q = BOTTOM_ROW[i];
      b.pin(HX(i), YT, t[1], t[2], t[3]);
      b.pin(HX(i), YB, q[1], q[2], q[3]);
      for (const side of ['top', 'bottom']) {
        const o = { size: 0.68, side, rot: side === 'bottom' ? 180 : 0 };
        b.text(t[0], HX(i), H - 0.75, o);
        b.text(q[0], HX(i), 0.75, o);
      }
      if (i > 1 && i < 12) {
        T([[HX(i), YT], [HX(i), CY + 4.8], [17.5, CY + 2.8]], 0.16);
        TB([[HX(i), YB], [HX(i), CY - 4.8], [17.5, CY - 2.8]], 0.16);
      }
    }

    // Core silicon + flash + bootloader
    b.tag(bga(b, { x: 17.5, y: CY, size: 10.0, h: 1.15, lid: false, pitch: 0.65, text: ['MIMXRT1062', 'DVL6A', 'ARM M7'] }), 'mcu');
    b.tag(soic(b, { x: 26.8, y: CY - 1.6, rot: 90, n: 8, pitch: 1.27, bodyW: 3.9, bodyL: 4.9, span: 6.0, h: 1.4, text: ['W25Q16'] }), 'flash');
    b.tag(qfn(b, { x: 9.2, y: CY + 3.0, body: 3.0, pins: 4, pitch: 0.5, h: 0.65, text: ['MKL02'] }), 'bootmcu');
    b.tag(crystalSMD(b, { x: 9.6, y: CY - 2.8, size: [2.5, 2.0], h: 0.65, text: '24M' }), 'crystal');
    b.tag(sot23(b, { x: 6.0, y: CY - 0.2, n: 5, text: '757' }), 'reg3v3');
    b.tag(led(b, { x: 6.0, y: CY + 3.4, rot: 90, color: 'orange' }), 'led13');
    b.tag(button(b, { x: 32.0, y: CY, type: 'smd', cap: 'white' }), 'prog');
    b.tag(usbMicro(b, { x: -1.1, y: CY }), 'usb');

    passives(b, [
      ['cap', 14.5, CY + 5.2, 0], ['cap', 20.5, CY + 5.2, 0],
      ['cap', 14.5, CY - 5.2, 0], ['cap', 20.5, CY - 5.2, 0],
      ['res', 7.8, CY + 3.4, 90, { text: '471' }],
    ]);

    b.text('Teensy 4.0', 26.8, CY + 3.5, { size: 0.9, weight: 700 });
    b.text('PJRC.COM', 17.5, CY, { size: 1.0, weight: 700, side: 'bottom', rot: 180 });

    return b.finish();
  },
};
