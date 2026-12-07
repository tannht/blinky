# Blinky

Interactive 3D electronics & maker hardware studio running directly in your browser — powered by **Nuxt 4**, **Vue 3**, and **Three.js (WebGL)**.

**Live:** [blinky.io.vn](https://blinky.io.vn/)

Every board, copper trace, silkscreen label, breadboard, and electronic module in Blinky is **generated procedurally by code** — no pre-made 3D model files or photos.

![Board inspector — Arduino Uno R3 with numbered part labels](docs/screenshots/hero-inspector.png)

---

## Screenshots

| 3D Workbench — *Parking sensor* mission | 3D Soldering Assembly |
|---|---|
| ![Workbench: Arduino Uno wired to an HC-SR04 ultrasonic sensor and buzzer, with live Serial output](docs/screenshots/workbench-lab.png) | ![Assembly mode: Arduino Uno parts laid out on a tray, ready to place and solder](docs/screenshots/assembly-mode.png) |

---

## Features

- **Interactive 3D Board Inspector**
  - Switch between `3/4`, `Top`, `Bottom`, and `Front` camera views, auto-rotate, or toggle part labels.
  - Click any microcontroller, voltage regulator, crystal, USB connector, header, or button on the PCB to inspect what it does.
  - Light and Dark studio themes.
- **3D Hardware Workbench (`#lab`)**
  - **11 Guided Missions** (from *Hello, LED* and *Push to light* to *Parking sensor*, *Level shift*, *I2C display*, *Wi-Fi node*, and *Robot brain*) plus **Free build** mode.
  - **14 Interactive Modules:** LED, RGB LED, Push Button, Potentiometer, Piezo Buzzer, Servo, DC Motor, Motor Driver, Battery Pack, Ultrasonic Sensor, OLED Display, DHT11, LDR Photoresistor, and Logic Level Shifter.
  - **Pin-to-Pin Wiring & ERC:** Automatic solderless breadboard mounting for pins-down boards, color-coded jumper wires, and real-time Electrical Rule Checks (short circuits, mismatched supplies, `5 V` into `3.3 V` GPIO warnings, `TX–TX` collisions, missing shared `GND`).
  - **Editing & Productivity:** **Undo** (`Ctrl/Cmd + Z`), **Redo** (`Ctrl/Cmd + Shift + Z` / `Ctrl/Cmd + Y`), **Reset**, **Wire it for me** / **Show me**, Rotate (`R`), Delete (`Del`/`Backspace`), **Top view**, **Full screen** (`F`), Serial Monitor output, and ambient Lofi audio.
- **Practice Modes**
  - **Find the part Quiz:** Locate functional parts on the 3D PCB with hints and scoring.
  - **3D Soldering Assembly:** Take a board apart onto a parts tray, place each component onto its PCB footprint, and hold to solder every joint back in place.
- **Side-by-Side Board Comparison**
  - Compare MCU, clock speed, Flash, RAM, GPIO, analog channels, wireless support, logic voltage (`3.3 V` vs `5 V`), and typical street price.

---

## Supported Boards (13)

| Family | Boards | Logic |
|---|---|---|
| **Arduino AVR** | Arduino Uno R3, Arduino Nano, Arduino Mega 2560 | 5 V |
| **Espressif** | ESP32 DevKit, ESP32-S3, NodeMCU (ESP8266), ESP32-C3 SuperMini | 3.3 V |
| **Raspberry Pi** | Raspberry Pi Pico, Raspberry Pi Pico W, Raspberry Pi 4 Model B | 3.3 V |
| **ARM Cortex-M** | STM32 Blue Pill, STM32 Black Pill, Teensy 4.0 | 3.3 V |

> `ESP32-C3 SuperMini` and `Raspberry Pi Pico W` are loaded dynamically via the JSON board catalog (`public/boards/catalog.json`). See [docs/board-json-schema.md](docs/board-json-schema.md) for the schema.

---

## Project Structure

```text
blinky/
├── app/
│   ├── assets/css/              # Studio, workbench, and assembly styles
│   ├── lib/robotics/
│   │   ├── app.js               # Main stage, lessons, quiz, comparison table
│   │   ├── boards/              # Built-in procedural 3D board definitions
│   │   ├── core/                # Procedural geometry builder, viewer, assembly, schema
│   │   └── lab/                 # 3D Workbench (lab.js), missions, and 14 modules
│   └── pages/index.vue
├── docs/
│   ├── board-json-schema.md     # Dynamic board JSON schema documentation
│   ├── cloudflare-r2-lofi.md    # R2 streaming & caching guide for lofi audio
│   └── screenshots/             # README screenshots
├── public/
│   ├── _headers                 # Cloudflare Pages caching & CORS headers
│   ├── audio/                   # Local lofi audio tracks
│   └── boards/                  # Dynamic JSON board catalog
├── scripts/
│   └── upload-lofi-r2.sh        # Helper to upload lofi audio to Cloudflare R2
└── nuxt.config.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start Nuxt dev server
npm run dev

# Build for production (Node SSR)
npm run build

# Generate static output (.output/public) for Cloudflare Pages / static hosting
npm run generate

# Preview production build locally
npm run preview
```

### Environment Variables

See [.env.example](.env.example):

- `NUXT_PUBLIC_LOFI_URL` *(optional)* — Custom Cloudflare R2 / CDN URL for the lofi track (defaults to `/audio/lofi.m4a`).
- `NUXT_PUBLIC_BOARDS_API_URL` *(optional)* — Custom API endpoint for dynamic board JSONs (defaults to `/boards`).

---

## Deployment

Blinky generates a static bundle in `.output/public` via `npm run generate` and deploys cleanly to Cloudflare Pages:

```bash
npm run generate
npx wrangler pages deploy .output/public --project-name=blinky --branch=main
```
