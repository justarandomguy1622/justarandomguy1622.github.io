const canvas = document.querySelector('.graph');
const context = canvas.getContext('2d');

if (context) {
  const width = canvas.width;
  const height = canvas.height;
  const scale = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);

  const origin = { x: 126, y: 75 };
  const grid = 19;

  function drawLine(x1, y1, x2, y2, color) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.strokeStyle = color;
    context.stroke();
  }

  for (let x = 12; x < width; x += grid) {
    drawLine(x, 0, x, height, '#253a4c');
  }
  for (let y = 18; y < height; y += grid) {
    drawLine(0, y, width, y, '#253a4c');
  }
  drawLine(origin.x, 0, origin.x, height, '#4b748d');
  drawLine(0, origin.y, width, origin.y, '#4b748d');

  function plot(x) {
    const t = (x - origin.x) / grid;
    return origin.y - grid * (t ** 3 / 21 - t * 0.65);
  }

  context.beginPath();
  context.moveTo(0, plot(0));
  for (let x = 1; x <= width; x += 1) {
    context.lineTo(x, plot(x));
  }
  context.strokeStyle = '#6ad8ff';
  context.lineWidth = 1.5;
  context.stroke();

  for (const x of [origin.x - 3 * grid, origin.x, origin.x + 3 * grid]) {
    context.beginPath();
    context.arc(x, plot(x), 3.1, 0, 2 * Math.PI);
    context.fillStyle = '#a9eaff';
    context.fill();
  }

  const fade = context.createLinearGradient(0, 0, width, 0);
  fade.addColorStop(0, 'transparent');
  fade.addColorStop(0.3, 'black');
  fade.addColorStop(0.83, 'black');
  fade.addColorStop(1, 'transparent');
  context.globalCompositeOperation = 'destination-in';
  context.fillStyle = fade;
  context.fillRect(0, 0, width, height);
}
