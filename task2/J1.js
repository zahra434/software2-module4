const form = document.getElementById('form');

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const value = document.getElementById('input').value;

  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
  const data = await response.json();

  console.log(data);
});