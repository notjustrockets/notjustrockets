import { mkdir, readFile, writeFile } from "node:fs/promises";

const width = 192;
const height = 108;
const frameCount = 18;
const delay = 12;
const palette = [
  [17, 20, 45], [34, 34, 64], [48, 43, 73], [72, 56, 88],
  [121, 100, 132], [173, 151, 170], [235, 214, 192], [246, 224, 187],
  [126, 155, 189], [89, 123, 171], [81, 132, 119], [132, 181, 145],
  [207, 139, 137], [218, 164, 141], [233, 188, 120], [151, 197, 210],
  [235, 234, 247], [105, 110, 151], [58, 55, 82], [30, 30, 50],
  [191, 177, 203], [215, 188, 171], [80, 157, 166], [190, 94, 112],
  [105, 78, 109], [63, 93, 111], [221, 202, 147], [255, 239, 198],
  [65, 73, 107], [91, 116, 146], [181, 125, 127], [145, 119, 137],
];

const colors = {
  sky: 0, deep: 1, roof: 2, mauve: 3, stone: 4, pale: 5, cream: 6, moon: 7,
  blue: 8, panel: 9, board: 10, led: 11, rose: 12, peach: 13, gold: 14, cyan: 15,
  white: 16, slate: 17, dark: 18, black: 19, lavender: 20, skin: 21, teal: 22,
  red: 23, purple: 24, steel: 25, sand: 26, highlight: 27, dusk: 28,
};

function makeFrame(frame) {
  const pixels = new Uint8Array(width * height);
  const rect = (x, y, w, h, color) => {
    for (let py = Math.max(0, y); py < Math.min(height, y + h); py++) {
      pixels.fill(color, py * width + Math.max(0, x), py * width + Math.min(width, x + w));
    }
  };
  const line = (x1, y1, x2, y2, color) => {
    const dx = Math.abs(x2 - x1);
    const sx = x1 < x2 ? 1 : -1;
    const dy = -Math.abs(y2 - y1);
    const sy = y1 < y2 ? 1 : -1;
    let error = dx + dy;
    while (true) {
      rect(x1, y1, 1, 1, color);
      if (x1 === x2 && y1 === y2) break;
      const twice = 2 * error;
      if (twice >= dy) { error += dy; x1 += sx; }
      if (twice <= dx) { error += dx; y1 += sy; }
    }
  };

  rect(0, 0, width, height, colors.sky);
  for (let y = 0; y < 62; y += 6) {
    for (let x = (y % 2) * 3; x < width; x += 19) {
      const sparkle = (x * 7 + y * 11) % 17 === 0;
      rect(x, y, sparkle ? 2 : 1, sparkle ? 2 : 1, sparkle && frame % 3 === 0 ? colors.cyan : colors.white);
    }
  }

  rect(146, 12, 19, 19, colors.moon);
  rect(150, 10, 14, 3, colors.highlight);
  rect(151, 18, 4, 3, colors.pale);
  rect(159, 23, 3, 2, colors.stone);
  rect(153, 27, 3, 2, colors.stone);

  line(112, 26, 137, 26, colors.rose);
  line(115, 27, 134, 27, colors.gold);
  line(112, 29, 137, 29, colors.panel);
  rect(120, 22, 9, 11, colors.black);
  rect(122, 23, 5, 9, colors.dark);
  rect(171, 36, 6, 6, colors.red);
  rect(173, 35, 3, 2, colors.peach);
  rect(170, 38, 2, 2, colors.rose);
  rect(176, 40, 2, 2, colors.peach);

  rect(21, 24, 24, 2, colors.purple);
  rect(27, 22, 15, 2, colors.purple);
  rect(124, 35, 25, 2, colors.purple);
  rect(130, 33, 15, 2, colors.purple);
  rect(0, 70, width, 38, colors.deep);
  rect(0, 75, width, 33, colors.roof);
  rect(0, 75, width, 2, colors.mauve);

  rect(20, 52, 5, 21, colors.roof);
  rect(17, 52, 11, 2, colors.stone);
  rect(22, 55, 2, 14, colors.rose);
  rect(8, 67, 34, 2, colors.stone);
  rect(11, 69, 2, 5, colors.stone);
  rect(35, 69, 2, 5, colors.stone);
  if (frame < 17) {
    const rocketY = 57 - Math.max(0, frame - 1) * 3;
    rect(20, rocketY, 6, 12, colors.pale);
    rect(21, rocketY - 2, 4, 2, colors.cream);
    rect(21, rocketY + 3, 4, 3, colors.blue);
    rect(18, rocketY + 8, 2, 3, colors.rose);
    rect(26, rocketY + 8, 2, 3, colors.rose);
    if (frame < 13) {
      rect(22, rocketY + 12, 2, 2 + frame % 2, colors.gold);
      rect(21, rocketY + 14, 4, 2, colors.rose);
    }
  }

  rect(102, 45, 9, 9, colors.blue);
  rect(105, 44, 3, 10, colors.board);
  rect(98, 48, 5, 2, colors.panel);
  rect(110, 48, 5, 2, colors.panel);
  rect(99, 49, 4, 1, colors.white);
  rect(110, 49, 4, 1, colors.white);
  rect(103 + frame % 5, 47, 2, 2, colors.led);
  rect(101, 56, 11, 2, colors.lavender);

  rect(36, 43, 35, 31, colors.roof);
  rect(39, 39, 29, 5, colors.stone);
  rect(44, 32, 20, 10, colors.stone);
  rect(48, 34, 12, 7, colors.blue);
  rect(51, 37, 8, 4, colors.moon);
  rect(36, 52, 35, 3, colors.stone);
  rect(50, 55, 7, 19, colors.deep);
  rect(39, 58, 29, 2, colors.deep);
  rect(41, 63, 6, 7, colors.gold);
  rect(58, 63, 6, 7, colors.gold);
  line(48, 49, 60, 46, colors.pale);

  rect(75, 71, 99, 2, colors.pale);
  rect(80, 62, 4, 10, colors.stone);
  rect(111, 62, 4, 10, colors.stone);
  rect(84, 44, 32, 19, colors.black);
  rect(86, 46, 13, 14, colors.dark);
  rect(100, 46, 14, 14, colors.dusk);
  for (let row = 0; row < 5; row++) {
    rect(87, 48 + row * 2, 4 + ((row + frame) % 3) * 2, 1, row % 2 ? colors.rose : colors.cyan);
  }
  rect(75, 61, 3, 9, colors.stone);
  rect(77, 60, 4, 3, colors.stone);
  rect(80, 61, 4, 2, colors.gold);
  rect(78, 69, 6, 2, colors.pale);
  rect(78, 69, 2, 2, colors.led);
  rect(102, 48, 8, 2, colors.blue);
  rect(105 + frame % 2, 49, 2, 7, colors.pale);
  rect(102, 57, 9, 1, colors.lavender);
  rect(97, 63, 6, 7, colors.stone);
  rect(93, 70, 14, 2, colors.pale);

  rect(121, 45, 32, 18, colors.black);
  rect(123, 47, 28, 14, colors.dark);
  rect(124, 48, 9, 10, colors.steel);
  rect(133, 48, 9, 10, colors.blue);
  rect(142, 48, 8, 10, colors.red);
  rect(124, 58, 9, 3, colors.teal);
  rect(133, 58, 9, 3, colors.sand);
  rect(142, 58, 8, 3, colors.gold);
  rect(125 + frame % 10, 47, 2, 1, colors.white);
  rect(134, 62, 5, 5, colors.stone);
  rect(129, 67, 15, 2, colors.pale);

  rect(88, 65, 8, 9, colors.skin);
  rect(86, 62, 12, 6, colors.purple);
  rect(86, 72, 13, 14, colors.blue);
  rect(88, 70, 9, 3, colors.lavender);
  rect(87, 82, 4, 6, colors.dark);
  rect(94, 82, 4, 6, colors.dark);
  rect(86, 87, 6, 2, colors.pale);
  rect(93, 87, 6, 2, colors.pale);
  rect(73, 73, 8, 4, colors.steel);
  rect(74, 77, 2, 2, colors.black);
  rect(79, 77, 2, 2, colors.black);
  rect(84, 62, 4, 4, colors.purple);
  rect(96, 62, 4, 5, colors.purple);
  if (frame === 12) rect(88, 67, 2, 1, colors.dark);
  else {
    rect(88 + (frame % 4 === 0 ? 1 : 0), 67, 2, 2, colors.cyan);
    rect(94 + (frame % 4 === 0 ? 1 : 0), 67, 2, 2, colors.cyan);
  }
  rect(91, 74, 3, 4, colors.dusk);
  rect(92, 75, 1, 2, colors.cyan);

  rect(0, 93, width, 15, colors.black);
  rect(15, 82, 11, 10, colors.purple);
  rect(17, 79, 6, 4, colors.stone);
  rect(18, 76, 4, 3, colors.gold);
  rect(156, 84, 17, 8, colors.roof);
  rect(161, 81, 6, 3, colors.skin);

  rect(81, 30, 7, 7, colors.blue);
  rect(81, 32, 2, 2, colors.board);
  rect(85, 34, 2, 2, colors.board);

  const angle = (frame / frameCount) * Math.PI * 2;
  const sx = Math.round(84 + 8 * Math.cos(angle));
  const sy = Math.round(33 + 6 * Math.sin(angle));
  rect(sx, sy, 5, 3, colors.gold);
  rect(sx - 4, sy, 4, 3, colors.panel);
  rect(sx + 5, sy, 4, 3, colors.panel);

  return pixels;
}

function gifBytes(frames) {
  const bytes = [];
  const push = (...values) => bytes.push(...values);
  const ascii = (text) => push(...Buffer.from(text, "ascii"));
  const word = (value) => push(value & 255, value >> 8);
  const byteBlocks = (data) => {
    for (let offset = 0; offset < data.length; offset += 255) {
      const chunk = data.subarray(offset, offset + 255);
      push(chunk.length, ...chunk);
    }
    push(0);
  };
  const encodeFrame = (pixels) => {
    const output = [];
    let bits = 0;
    let bitCount = 0;
    const emit = (code) => {
      bits |= code << bitCount;
      bitCount += 6;
      while (bitCount >= 8) {
        output.push(bits & 255);
        bits >>>= 8;
        bitCount -= 8;
      }
    };
    for (const pixel of pixels) {
      emit(32);
      emit(pixel);
    }
    emit(33);
    if (bitCount) output.push(bits & 255);
    return Uint8Array.from(output);
  };

  ascii("GIF89a");
  word(width);
  word(height);
  push(0xf4, 0, 0);
  for (const [r, g, b] of palette) push(r, g, b);
  push(0x21, 0xff, 0x0b);
  ascii("NETSCAPE2.0");
  push(3, 1, 0, 0, 0);

  for (const frame of frames) {
    push(0x21, 0xf9, 4, 4);
    word(delay);
    push(0, 0);
    push(0x2c);
    word(0); word(0); word(width); word(height);
    push(0, 5);
    byteBlocks(encodeFrame(frame));
  }
  push(0x3b);
  return Uint8Array.from(bytes);
}

await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", await readFile("index.html"));
await writeFile("dist/universe-preview.gif", gifBytes(Array.from({ length: frameCount }, (_, index) => makeFrame(index))));
await writeFile("dist/.nojekyll", "");
console.log(`Built Pages site and ${width}x${height} ${frameCount}-frame animated preview.`);
