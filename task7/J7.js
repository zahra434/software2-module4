const form = document.getElementById('form');

// نقشه اولیه
const map = L.map('map').setView([60.1699, 24.9384], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
}).addTo(map);

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const address = document.getElementById('input').value;

  // گرفتن مختصات از آدرس
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}`);
  const data = await response.json();

  if (data.length === 0) {
    alert('Address not found');
    return;
  }

  const lat = data[0].lat;
  const lon = data[0].lon;

  // نمایش روی نقشه
  L.marker([lat, lon]).addTo(map);

  map.setView([lat, lon], 13);
});