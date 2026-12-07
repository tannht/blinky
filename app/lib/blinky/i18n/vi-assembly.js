// Vietnamese strings for assembly mode (core/assembly.js) and the Lofi button (lofi.js).
export default {
  // kit part names (KITS[..].names in assembly.js)
  'Digital header, pins 8–13': 'Hàng chân digital, chân 8–13',
  'Digital header, pins 0–7': 'Hàng chân digital, chân 0–7',
  '16 MHz crystal': 'Thạch anh 16 MHz',
  '16 MHz ceramic resonator': 'Bộ cộng hưởng gốm 16 MHz',
  'PWM header, pins 8–13': 'Hàng chân PWM, chân 8–13',
  'PWM header, pins 0–7': 'Hàng chân PWM, chân 0–7',
  'Analog header A0–A7': 'Hàng chân analog A0–A7',
  'Analog header A8–A15': 'Hàng chân analog A8–A15',
  'ICSP header (ATmega2560)': 'Hàng chân ICSP (ATmega2560)',
  'ICSP header (ATmega16U2)': 'Hàng chân ICSP (ATmega16U2)',
  'Micro-HDMI port HDMI0': 'Cổng Micro-HDMI HDMI0',
  'Micro-HDMI port HDMI1': 'Cổng Micro-HDMI HDMI1',
  'PWR LED (red)': 'LED PWR (đỏ)',
  'ACT LED (green)': 'LED ACT (xanh lá)',
  '{base} ({n} of {total})': '{base} ({n}/{total})',

  // toasts
  'Carry it over the board and click its footprint.': 'Đưa linh kiện lên bo mạch và bấm vào vị trí hàn của nó.',
  'Not there — that spot is for the {part}.': 'Không phải chỗ đó — vị trí này dành cho {part}.',
  'Not there — the {part} goes somewhere else. Try Hint.': 'Không phải chỗ đó — {part} nằm ở chỗ khác. Thử Gợi ý.',
  'Not quite — aim for the pulsing outline.': 'Chưa đúng — hãy nhắm vào đường viền đang nhấp nháy.',
  'It is only tacked in place — hold the iron on it to solder.': 'Linh kiện mới chỉ được đặt tạm — giữ mỏ hàn lên nó để hàn.',

  // finish card
  'Board assembled · {time}': 'Đã lắp xong bo mạch · {time}',
  '{n} part placed and soldered': '{n} linh kiện đã đặt và hàn',
  '{n} parts placed and soldered': '{n} linh kiện đã đặt và hàn',
  '{n} hint': '{n} gợi ý',
  '{n} hints': '{n} gợi ý',
  '{n} misplaced drop': '{n} lần đặt sai',
  '{n} misplaced drops': '{n} lần đặt sai',
  '. Power is on — the LED is lit.': '. Đã cấp nguồn — LED đã sáng.',
  'Board assembled': 'Đã lắp xong bo mạch',
  'Power on': 'Cấp nguồn',

  // panel
  'Assembly mode': 'Chế độ lắp ráp',
  'Assembly kit': 'Bộ kit lắp ráp',
  'Exit assembly mode': 'Thoát chế độ lắp ráp',
  'Exit': 'Thoát',
  'Elapsed time': 'Thời gian đã trôi qua',
  'What this part does': 'Linh kiện này làm gì',
  'Kit parts · low parts first': 'Linh kiện trong kit · linh kiện thấp trước',
  'Hint': 'Gợi ý',
  'Auto-place next': 'Tự đặt linh kiện tiếp',
  'Hide the pulsing footprint: you have to know where each part goes': 'Ẩn vị trí hàn nhấp nháy: bạn phải tự biết mỗi linh kiện nằm ở đâu',
  'Challenge': 'Thử thách',
  'on': 'bật',
  'off': 'tắt',
  'Start over': 'Làm lại từ đầu',
  'Small SMD parts come pre-soldered, like a real kit.': 'Các linh kiện SMD nhỏ đã được hàn sẵn, giống kit thật.',
  'Board': 'Bo mạch',
  ' / {total} soldered': ' / {total} đã hàn',

  // part states in the kit list
  'tray': 'trong khay',
  'in hand': 'đang cầm',
  'placing': 'đang đặt',
  'tacked': 'đã đặt tạm',
  'soldering': 'đang hàn',
  'soldered': 'đã hàn',

  // step / instruction line
  'Finished': 'Hoàn tất',
  'Unpacking': 'Đang tháo rời',
  'Step {n} of {total}': 'Bước {n}/{total}',
  'Taking the board apart… every part goes to the tray.': 'Đang tháo rời bo mạch… mọi linh kiện được đưa vào khay.',
  'Every part is soldered. Powering the board on.': 'Mọi linh kiện đã được hàn. Đang cấp nguồn cho bo mạch.',
  'Where does the {part} go? Click its place on the board.': '{part} nằm ở đâu? Bấm vào vị trí của nó trên bo mạch.',
  'Place the {part} on its pulsing footprint.': 'Đặt {part} lên vị trí hàn đang nhấp nháy.',
  'Now hold the iron on the {part} to solder it.': 'Giờ hãy giữ mỏ hàn lên {part} để hàn.',
  'Pick the {part} from the tray.': 'Lấy {part} từ khay.',
  'Finishing the last joint…': 'Đang hoàn thiện mối hàn cuối…',

  // lofi.js
  'Lofi music': 'Nhạc Lofi',
  'Next Lofi track': 'Bài Lofi tiếp theo',
  'Lofi ({i}/{total}): {title} — click to pause': 'Lofi ({i}/{total}): {title} — bấm để tạm dừng',
  'Lofi ({i}/{total}): {title} — click to play': 'Lofi ({i}/{total}): {title} — bấm để phát',
};
