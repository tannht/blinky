// ESP32-S3-DevKitC-1 (44 pins) with an ESP32-S3-WROOM-1 module and dual USB-C ports.
// Board 62.74 × 25.40 mm, antenna at the left edge, UART + Native USB-C side by side on the right edge.
import { Board } from '../core/board.js';
import { Builder, colorMat, M, ledMat } from '../core/builder.js';
import { header, qfn, sot223, sot23, button, led, tantalum, diode, passives } from '../core/parts-ic.js';
import { rfModule, usbC } from '../core/parts-conn.js';

const W = 62.74, H = 25.4;
const HX = (i) => 6.35 + 2.54 * i;           // 22 pins per row (span 53.34 mm)
const YB = 1.27, YT = 24.13;                 // bottom (J1) / top (J3) header rows (22.86 mm apart)
const MX0 = 0.3, MCY = H / 2;                // module 25.5 × 18 mm, antenna at left edge
const MCX = MX0 + 12.75;
const MX1 = MX0 + 25.5;

// Left-to-right from antenna edge to USB-C edge.
// J1 (bottom edge, facing user in bench orientation)
const J1_BOTTOM = [
  ['3V3', '3.3 V power output from the on-board regulator (do not feed external 5 V here)', 'pwr'],
  ['3V3', '3.3 V power output (second pin, tied to the same 3.3 V rail)', 'pwr'],
  ['RST', 'CHIP_PU reset — pull LOW to restart the ESP32-S3 (same as the RST button)', 'ctl'],
  ['4', 'GPIO4 · digital I/O · PWM · ADC1_CH3 · touch T4 · RTC GPIO4', 'ana'],
  ['5', 'GPIO5 · digital I/O · PWM · ADC1_CH4 · touch T5 · RTC GPIO5', 'ana'],
  ['6', 'GPIO6 · digital I/O · PWM · ADC1_CH5 · touch T6 · RTC GPIO6', 'ana'],
  ['7', 'GPIO7 · digital I/O · PWM · ADC1_CH6 · touch T7 · RTC GPIO7', 'ana'],
  ['15', 'GPIO15 · digital I/O · PWM · ADC2_CH4 · XTAL_32K_P', 'dig'],
  ['16', 'GPIO16 · digital I/O · PWM · ADC2_CH5 · XTAL_32K_N', 'dig'],
  ['17', 'GPIO17 · digital I/O · PWM · ADC2_CH6 · U1TXD', 'com'],
  ['18', 'GPIO18 · digital I/O · PWM · ADC2_CH7 · U1RXD', 'com'],
  ['8', 'GPIO8 · digital I/O · PWM · I²C SDA (Arduino default) · ADC1_CH7', 'com'],
  ['3', 'GPIO3 · strapping pin (JTAG source) · ADC1_CH2 · touch T3', 'ana'],
  ['46', 'GPIO46 · strapping pin (ROM print / boot mode) · input-heavy at boot', 'ctl'],
  ['9', 'GPIO9 · digital I/O · PWM · I²C SCL (Arduino default) · ADC1_CH8', 'com'],
  ['10', 'GPIO10 · digital I/O · PWM · SPI CS · ADC1_CH9 · touch T10', 'com'],
  ['11', 'GPIO11 · digital I/O · PWM · SPI MOSI · ADC2_CH0 · touch T11', 'com'],
  ['12', 'GPIO12 · digital I/O · PWM · SPI SCK · ADC2_CH1 · touch T12', 'com'],
  ['13', 'GPIO13 · digital I/O · PWM · SPI MISO · ADC2_CH2 · touch T13', 'com'],
  ['14', 'GPIO14 · digital I/O · PWM · ADC2_CH3 · touch T14', 'dig'],
  ['5V', '5 V power input/output (USB VBUS through a Schottky protection diode)', 'pwr'],
  ['G', 'GND — common ground', 'gnd'],
];

// J3 (top edge)
const J3_TOP = [
  ['G', 'GND — common ground', 'gnd'],
  ['TX', 'GPIO43 · U0TXD — default UART0 transmit wired to the CP2102N USB-UART port', 'com'],
  ['RX', 'GPIO44 · U0RXD — default UART0 receive wired to the CP2102N USB-UART port', 'com'],
  ['1', 'GPIO1 · digital I/O · PWM · ADC1_CH0 · touch T1', 'ana'],
  ['2', 'GPIO2 · digital I/O · PWM · ADC1_CH1 · touch T2', 'ana'],
  ['42', 'GPIO42 · JTAG MTMS · digital I/O · PWM', 'dig'],
  ['41', 'GPIO41 · JTAG MTDI · digital I/O · PWM', 'dig'],
  ['40', 'GPIO40 · JTAG MTDO · digital I/O · PWM', 'dig'],
  ['39', 'GPIO39 · JTAG MTCK · digital I/O · PWM', 'dig'],
  ['38', 'GPIO38 · digital I/O · PWM · onboard RGB LED on DevKitC v1.0', 'dig'],
  ['37', 'GPIO37 · Octal SPI / PSRAM line (avoid if your module has Octal PSRAM)', 'ctl'],
  ['36', 'GPIO36 · Octal SPI / PSRAM line (avoid if your module has Octal PSRAM)', 'ctl'],
  ['35', 'GPIO35 · Octal SPI / PSRAM line (avoid if your module has Octal PSRAM)', 'ctl'],
  ['0', 'GPIO0 · BOOT strapping pin — hold LOW during reset for firmware download', 'ctl'],
  ['45', 'GPIO45 · VDD_SPI voltage strap (keep LOW for 3.3 V flash)', 'ctl'],
  ['48', 'GPIO48 · drives the on-board addressable WS2812 RGB LED (v1.1+)', 'dig'],
  ['47', 'GPIO47 · digital I/O · PWM', 'dig'],
  ['21', 'GPIO21 · digital I/O · PWM', 'dig'],
  ['20', 'GPIO20 · native USB OTG D+ (wired directly to the USB USB-C port)', 'com'],
  ['19', 'GPIO19 · native USB OTG D− (wired directly to the USB USB-C port)', 'com'],
  ['G', 'GND — common ground', 'gnd'],
  ['G', 'GND — common ground', 'gnd'],
];

const BLACK = { pour: '#1a1c1f', base: '#0b0c0e', trace: '#32363c', silk: '#eeeeea', edge: '#6b675a' };
const BLACK_BOTTOM = { ...BLACK, pour: '#303439', base: '#121416', trace: '#565c65' };

function cham(pts, c = 0.4) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y);
    if (l1 < 1e-6 || l2 < 1e-6) continue;
    const k = Math.min(c, l1 / 2, l2 / 2);
    out.push([x - (x - px) / l1 * k, y - (y - py) / l1 * k], [x + (nx - x) / l2 * k, y + (ny - y) / l2 * k]);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** 5050 addressable RGB LED (WS2812B-style ceramic cavity + tinted lens). */
function rgbLed5050(b, x, y) {
  const f = b.local(x, y, 0);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const [px, py] = f(sx * 1.65, sy * 0.85);
    b.pad(px, py, 1.1, 0.85);
  }
  const B = new Builder();
  B.rbox(3.5, 3.5, 0.72, 0.14, M.ceramic, 0, 0, 0.04);
  B.box(2.2, 2.2, 0.15, colorMat('#d9edf7', 0.25, 0.1), 0, 0, 0.66);
  B.box(0.5, 0.5, 0.18, ledMat('#44e8ff', false), 0, 0, 0.72);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) B.box(0.7, 0.6, 0.24, M.tin, sx * 1.65, sy * 0.85, 0.04);
  return b.place(B.build('rgbLed'), x, y, 0);
}

export default {
  id: 'esp32s3',
  name: 'ESP32-S3 DevKitC', maker: 'Espressif Systems', year: 2022,
  tagline: 'Dual USB-C, AI vector ops and 44 pins',
  level: 'Intermediate',
  accent: '#18758a',
  summary: 'Espressif’s modern flagship microcontroller board built around the ESP32-S3-WROOM-1 module: two 240 MHz Xtensa LX7 cores with vector instructions for edge AI, Wi-Fi 4, Bluetooth 5 LE, and two USB-C sockets — one bridged through UART and one wired directly to the chip’s native USB-OTG/JTAG controller.',
  specs: [
    ['Module', 'ESP32-S3-WROOM-1 (Xtensa LX7 dual-core)'],
    ['Clock speed', 'Up to 240 MHz (vector / SIMD instructions)'],
    ['Memory', '512 KB SRAM · 8 MB / 16 MB Flash · optional Octal PSRAM'],
    ['Wireless', 'Wi-Fi 802.11 b/g/n (2.4 GHz) + Bluetooth 5 (LE)'],
    ['USB ports', '2 × USB-C: native USB-OTG/JTAG + CP2102N USB-UART'],
    ['Logic level', '3.3 V (not 5 V tolerant)'],
    ['Header pins', '44 pins across J1 and J3 (36 usable GPIOs)'],
    ['Analog', '20 × 12-bit ADC channels (ADC1 & ADC2)'],
    ['On-board LED', 'Addressable WS2812 RGB LED (GPIO48) + PWR LED'],
    ['Peripherals', 'LCD/Camera DVP, 4 × SPI, 2 × I²C, 3 × UART, 2 × I²S, RMT, TWAI'],
    ['Size', '62.74 × 25.40 mm'],
  ],
  compare: { mcu: 'ESP32-S3 (2 × LX7)', clock: '240 MHz', flash: '8–16 MB', ram: '512 KB', gpio: '36', analog: '20 (12-bit)', wireless: 'Wi-Fi + BLE 5', logic: '3.3 V', price: '≈ $7–10' },
  highlights: [
    'Two USB-C connectors: flash over either native USB-JTAG or the rock-solid CP2102N serial bridge',
    'Built-in vector instructions speed up audio DSP, wake-word detection and tiny vision models',
    'Native USB OTG lets it act as a USB keyboard, mouse, MIDI device or webcam host',
    'Bluetooth 5 LE + Long Range plus ESP-NOW support for low-latency robot remotes',
  ],
  cautions: [
    'Pins GPIO35, GPIO36 and GPIO37 are wired internally to Octal PSRAM on N8R8/N16R8 modules — leave them free on boards with 8 MB PSRAM.',
    'Strict 3.3 V I/O: connecting 5 V signals directly to GPIO pins can permanently damage the chip.',
    'If you plug into the native USB port instead of UART, enable "USB CDC On Boot" in Arduino IDE so Serial prints appear.',
    'GPIO0, GPIO3, GPIO45 and GPIO46 are strapping pins — keep external pull resistors off them during reset.',
  ],
  uses: [
    'Camera rover or tiny edge-AI vision node streaming over Wi-Fi',
    'Voice-controlled robot using an I²S MEMS microphone and LX7 vector instructions',
    'Custom USB HID controller, telemetry bridge or JTAG hardware debugger',
    'Multi-axis telemetry hub with addressable RGB status indicators',
  ],
  parts: {
    module: { name: 'ESP32-S3-WROOM-1 module', text: 'Shielded radio module holding the dual-core ESP32-S3 SoC, quad/octal SPI flash, optional PSRAM and 40 MHz crystal.' },
    antenna: { name: '2.4 GHz PCB antenna', text: 'Copper meander at the overhanging edge of the WROOM-1 module. Keep metal brackets and jumper wires away from this corner.' },
    usb_uart: { name: 'USB-C (UART) connector', text: 'Wired to the CP2102N bridge chip for plug-and-play serial console logs and automatic DTR/RTS flashing.' },
    usb_native: { name: 'USB-C (native USB) connector', text: 'Wired straight to GPIO19 (D−) and GPIO20 (D+) for native USB OTG, USB CDC serial and built-in hardware JTAG debugging.' },
    usbchip: { name: 'CP2102N USB-to-UART bridge', text: 'Tiny QFN-28 chip that turns the UART USB-C port into a virtual COM port on your computer.' },
    reg3v3: { name: '3.3 V LDO voltage regulator', text: 'Steps 5 V from either USB-C socket or the 5V pin down to a clean 3.3 V supply for the ESP32-S3 and sensors.' },
    rgb: { name: 'WS2812 RGB LED (GPIO48)', text: 'An addressable 5050 NeoPixel-compatible LED driven over a single data wire (GPIO48 on v1.1+, GPIO38 on early v1.0).' },
    led_pwr: { name: 'Red power LED', text: 'Glows whenever the 3.3 V rail is active.' },
    btn_rst: { name: 'RST button', text: 'Hardware reset switch tied to CHIP_PU — restarts firmware immediately.' },
    btn_boot: { name: 'BOOT button', text: 'Pulls GPIO0 to ground. Hold while tapping RST if the chip ever refuses an automatic upload.' },
    autoreset: { name: 'Auto-program transistors', text: 'Dual NPN pair controlled by CP2102N DTR/RTS lines to trigger bootloader mode hands-free.' },
    diode: { name: 'Schottky protection diode', text: 'Prevents reverse current between USB VBUS and an external 5 V bench supply.' },
    tant: { name: 'Bulk decoupling capacitor', text: 'Buffers high-current Wi-Fi TX bursts so the 3.3 V rail does not droop.' },
    hdr_bottom: { name: 'J1 pin header (3V3 … G)', text: '22 pins carrying 3.3 V power, RST, ADC1/ADC2 inputs, default I²C (GPIO8/9), SPI (GPIO10–13) and 5 V VBUS.' },
    hdr_top: { name: 'J3 pin header (G … G)', text: '22 pins carrying UART0 TX/RX, JTAG pins, strapping/PSRAM lines, RGB LED pin 48 and native USB GPIO19/20.' },
  },
  partOrder: ['module', 'antenna', 'usbchip', 'autoreset', 'diode', 'reg3v3', 'tant', 'rgb', 'led_pwr', 'btn_rst', 'btn_boot', 'usb_uart', 'usb_native', 'hdr_top', 'hdr_bottom'],
  pinNotes: [
    { title: 'Dual USB-C ports', text: 'The bottom right USB-C port goes through the CP2102N (labeled UART); the upper right USB-C port connects directly to GPIO19/20 (labeled USB).' },
    { title: 'Default I²C & SPI', text: 'Any GPIO can be remapped via the GPIO matrix, though common defaults use GPIO8 (SDA), GPIO9 (SCL) and GPIO10–13 for SPI.' },
    { title: 'RGB status LED', text: 'Driven via RMT/NeoPixel protocol on GPIO48 (rather than a simple high/low pin), so one pin sets any 24-bit color.' },
    { title: 'PSRAM warning', text: 'On N8R8 / N16R8 Octal PSRAM variants, GPIO35–37 are reserved internally for high-speed memory lines.' },
  ],
  code: {
    title: 'First sketch: blink the RGB LED (GPIO48)',
    lang: 'cpp',
    src: `// Built-in WS2812 RGB LED on ESP32-S3-DevKitC-1 v1.1 (GPIO48)
#define RGB_PIN 48

void setup() {
  Serial.begin(115200);
}

void loop() {
  neopixelWrite(RGB_PIN, 0, 32, 48);   // cyan
  delay(500);
  neopixelWrite(RGB_PIN, 0, 0, 0);     // off
  delay(500);
}`,
  },
  quiz: [
    { q: 'Find the ESP32-S3-WROOM-1 wireless module', part: 'module', hint: 'Large shielded module occupying the left half of the board' },
    { q: 'Which USB-C port connects directly to GPIO19 and GPIO20 without a bridge chip?', part: 'usb_native', hint: 'The upper USB-C connector labeled USB on the right edge' },
    { q: 'Find the CP2102N USB-to-UART converter chip', part: 'usbchip', hint: 'Small square QFN chip directly behind the lower UART USB-C port' },
    { q: 'Where is the programmable WS2812 RGB LED?', part: 'rgb', hint: 'The white square 5050 package with a lens near the center-right' },
    { q: 'Which button forces firmware download mode when held during reset?', part: 'btn_boot', hint: 'Tactile switch connected to GPIO0' },
  ],
  facts: [
    'Unlike the original ESP32, the ESP32-S3 drops Bluetooth Classic BR/EDR in favor of Bluetooth 5 LE with Coded PHY long range.',
    'The Xtensa LX7 cores add 128-bit vector instructions designed specifically to accelerate neural network convolutions and dot products.',
  ],

  build(opts = {}) {
    const hole = 2.0, ho = 2.4;
    const b = new Board({
      w: W, h: H, t: 1.6, r: 1.4, theme: BLACK, finish: 'gold', quality: opts.quality ?? 1,
      holes: [{ x: W - ho, y: ho, d: hole }, { x: W - ho, y: H - ho, d: hole }],
    });
    if (typeof b._paint === 'function') {
      const paint = b._paint.bind(b);
      b._paint = (side) => { b.theme = side === 'bottom' ? BLACK_BOTTOM : BLACK; try { return paint(side); } finally { b.theme = BLACK; } };
    }
    const T = (pts, w = 0.2, side = 'top', c = 0.35) => b.trace(cham(pts, c), { w, side });
    const BT = (pts, w = 0.2) => T(pts, w, 'bottom');

    b.keepout(3.2, MCY, 6.4, 18.6, { side: 'bottom' });

    // Headers
    for (const [list, y, s] of [[J1_BOTTOM, YB, +1], [J3_TOP, YT, -1]]) {
      list.forEach(([name, fn, kind], i) => {
        const x = HX(i);
        b.pin(x, y, name, fn, kind);
        b.text(name, x, y + s * 1.05, { size: 0.56, rot: 90, align: s > 0 ? 'left' : 'right', weight: 700 });
        b.text(name, x, y + s * 1.65, { size: 0.72, rot: -90, align: s > 0 ? 'left' : 'right', weight: 700, side: 'bottom' });
      });
    }
    b.tag(header(b, { x: HX(10.5), y: YB, nx: 22, type: 'maleDown', pin1: false }), 'hdr_bottom');
    b.tag(header(b, { x: HX(10.5), y: YT, nx: 22, type: 'maleDown', pin1: false }), 'hdr_top');

    // Bottom fan-out traces
    for (let i = 2; i < 20; i++) {
      const tx = Math.min(25.0, 9.0 + i * 0.85);
      BT([[HX(i), YB], [HX(i), YB + 1.8], [tx, YB + 3.2], [tx, YB + 5.0]]);
      b.via(tx, YB + 5.0);
    }
    for (let i = 1; i < 18; i++) {
      const tx = Math.min(25.0, 9.0 + i * 0.88);
      BT([[HX(i), YT], [HX(i), YT - 1.8], [tx, YT - 3.2], [tx, YT - 5.0]]);
      b.via(tx, YT - 5.0);
    }

    // Module + separate antenna overlay
    b.tag(rfModule(b, { x: MCX, y: MCY, rot: 0, type: 'esp32-wroom', text: ['ESP32-S3', 'WROOM-1', 'N16R8'] }), 'module');
    {
      const A = new Builder(), top = 0.86, len = 25.5, wid = 18, ant = 6.3;
      const maskM = colorMat('#121315', 0.5), cuM = colorMat('#30343a', 0.36);
      A.box(ant - 0.06, wid - 0.06, 0.015, maskM, -len / 2 + ant / 2, 0, top + 0.052);
      const xa = -len / 2 + 0.75, xb = -len / 2 + ant - 2.1, xs = -len / 2 + ant + 0.2, y0 = -wid / 2 + 1.1, steps = 8, dy = (wid - 2.2) / steps;
      const trace = [[xs, y0]];
      for (let i = 0; i < steps; i++) {
        const y = y0 + i * dy;
        trace.push([i % 2 ? xb : xa, y], [i % 2 ? xb : xa, y + dy]);
      }
      trace.push([xs, y0 + steps * dy]);
      for (let i = 1; i < trace.length; i++) {
        const [x1, y1] = trace[i - 1], [x2, y2] = trace[i];
        A.box(Math.abs(x2 - x1) + 0.45, Math.abs(y2 - y1) + 0.45, 0.04, cuM, (x1 + x2) / 2, (y1 + y2) / 2, top + 0.065);
      }
      b.tag(b.place(A.build('s3-ant'), MCX, MCY), 'antenna');
    }

    // Dual USB-C on right edge (y=7.7 UART, y=17.7 Native USB)
    b.tag(usbC(b, { x: W + 0.5, y: 7.7, rot: 180 }), 'usb_uart');
    b.tag(usbC(b, { x: W + 0.5, y: 17.7, rot: 180 }), 'usb_native');
    b.text('UART', 53.6, 7.7, { size: 0.78, rot: 90, weight: 700 });
    b.text('USB', 53.6, 17.7, { size: 0.78, rot: 90, weight: 700 });

    // Bridge, power, LEDs, switches
    b.tag(qfn(b, { x: 48.2, y: 7.7, body: 5.0, pins: 7, pitch: 0.5, h: 0.75, text: ['CP2102N', 'GQ24', '2241'] }), 'usbchip');
    b.tag(sot223(b, { x: 32.0, y: 17.7, rot: 90, text: ['AMS1117', '3.3'] }), 'reg3v3');
    b.tag(tantalum(b, { x: 37.8, y: 18.2, rot: 0, size: 'B', text: ['476', '16V'] }), 'tant');
    b.tag(diode(b, { x: 43.4, y: 18.2, rot: 180, pkg: 'sod123', text: 'S4' }), 'diode');

    b.tag(button(b, { x: 32.0, y: 7.5, type: 'smd', cap: 'white' }), 'btn_rst');
    b.tag(button(b, { x: 38.8, y: 7.5, type: 'smd', cap: 'white' }), 'btn_boot');
    b.text('RST', 32.0, 10.6, { size: 0.75, weight: 700 });
    b.text('BOOT', 38.8, 10.6, { size: 0.75, weight: 700 });

    b.tag(rgbLed5050(b, 47.0, 13.8), 'rgb');
    b.text('RGB', 47.0, 16.4, { size: 0.68, weight: 700 });
    b.tag(led(b, { x: 52.0, y: 12.7, rot: 90, color: 'red' }), 'led_pwr');
    b.text('PWR', 52.0, 14.5, { size: 0.68, weight: 700 });

    b.tag(sot23(b, { x: 42.8, y: 8.6, n: 3, text: 'J3Y' }), 'autoreset');
    b.tag(sot23(b, { x: 42.8, y: 6.2, n: 3, text: 'J3Y' }), 'autoreset');

    passives(b, [
      ['res', 49.5, 11.4, 0, { text: '102' }],
      ['cap', 35.0, 15.6, 0], ['cap', 35.0, 19.6, 0],
      ['res', 35.4, 7.5, 90, { text: '103' }], ['res', 42.2, 11.2, 0, { text: '103' }],
      ['cap', 52.4, 8.8, 90], ['cap', 52.4, 6.4, 90],
    ]);

    // Visible copper routing on top
    T([[HX(18), YT], [HX(18), 21.0], [51.0, 21.0], [55.2, 18.2]], 0.22); // GPIO20 -> USB D+
    T([[HX(19), YT], [HX(19), 20.3], [51.5, 20.3], [55.2, 17.4]], 0.22); // GPIO19 -> USB D-
    T([[55.2, 7.4], [51.0, 7.4]], 0.22);
    T([[55.2, 8.0], [51.0, 8.0]], 0.22);
    T([[33.5, 17.7], [36.0, 17.7], [36.0, 18.2]], 0.5);
    T([[30.2, 17.7], [27.4, 17.7], [27.4, 15.0], [MX1 + 1.0, 15.0]], 0.5);
    T([[47.0, 15.6], [47.0, 20.6], [HX(15), 20.6], [HX(15), YT]], 0.22); // GPIO48 -> RGB

    b.text('ESP32-S3', 38.0, 13.6, { size: 1.4, weight: 700 });
    b.text('DevKitC-1', 38.0, 12.1, { size: 0.95, weight: 600 });
    b.text('ESP32-S3-DevKitC-1', 42.0, 12.7, { size: 1.15, weight: 700, side: 'bottom', rot: 180 });

    return b.finish();
  },
};
