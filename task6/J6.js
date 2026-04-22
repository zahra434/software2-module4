const form = document.getElementById('form');
const resultsDiv = document.getElementById('results');

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const value = document.getElementById('input').value;

  const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${value}`);
  const data = await response.json();

  // پاک کردن نتایج قبلی
  resultsDiv.innerHTML = '';

  // اگر نتیجه‌ای نبود
  if (data.result.length === 0) {
    resultsDiv.textContent = 'No jokes found 😢';
    return;
  }

  // نمایش جوک‌ها
  data.result.forEach(joke => {
    const article = document.createElement('article');

    const p = document.createElement('p');
    p.textContent = joke.value;

    article.appendChild(p);
    resultsDiv.appendChild(article);
  });
});