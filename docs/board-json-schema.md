# Blinky Board JSON Schema & Catalog API (Cách B)

Blinky loads external boards dynamically at runtime from `<boardsApiUrl>/catalog.json` (default: `/boards/catalog.json`) and lazy-loads each board's full 3D definition from `<boardsApiUrl>/<file>` (e.g. `/boards/esp32c3.json`) when selected or rendered in the Workbench/Rail.

## Configuration

Override the API base URL via environment variable (works locally and on Cloudflare Pages/R2/Workers):

```env
NUXT_PUBLIC_BOARDS_API_URL=/boards
# or remote R2 / Workers API:
# NUXT_PUBLIC_BOARDS_API_URL=https://api.blinky.io.vn/boards
```

## Endpoints

1. `GET <boardsApiUrl>/catalog.json`
   ```json
   {
     "version": 1,
     "boards": [
       {
         "id": "esp32c3",
         "name": "ESP32-C3 SuperMini",
         "maker": "Generic",
         "year": 2023,
         "tagline": "...",
         "level": "Beginner",
         "accent": "#2563eb",
         "file": "esp32c3.json",
         "compare": { "mcu": "...", "clock": "...", "flash": "...", "ram": "...", "gpio": "...", "analog": "...", "wireless": "...", "logic": "3.3 V", "price": "..." },
         "lab": { "plug": "bread", "logic": 3.3, "glow": "#3b8cff" }
       }
     ]
   }
   ```
2. `GET <boardsApiUrl>/<file>`
   Full declarative schema consumed by `buildBoardFromJson(schema, opts)` in `app/lib/robotics/core/boardSchema.js`:
   - `pcb`: `{ w, h, t, r, theme, bottomTheme, finish, holes }`
   - `keepouts`, `pads`, `th`, `traces`, `vias`, `circles`, `texts`
   - `headers`: pin header blocks (`pins: [[silk, name, function, kind], ...]`)
   - `components`: array of `{ fn, tag, x, y, rot, side, ... }` matching builders in `parts-ic.js` & `parts-conn.js` (`qfn`, `qfp`, `soic`, `bga`, `sot23`, `sot223`, `usbC`, `usbMicro`, `rfModule`, `shieldCan`, `chipAntenna`, `crystalSMD`, `button`, `led`, `rgbLed`, ...)
   - `passives`: `[[kind, x, y, rot, opts], ...]`
   - Educational metadata: `summary`, `specs`, `highlights`, `cautions`, `uses`, `parts`, `partOrder`, `pinNotes`, `code`, `quiz`, `facts`
   - Mode configs: `assembly` (`{ skip, ride, names, order, power }`) & `lab` (`{ plug, logic, glow, strips }`)
