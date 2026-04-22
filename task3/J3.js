const form = document.getElementById('form');
const resultsDiv = document.getElementById('results');

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const value = document.getElementById('input').value;

  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
  const data = await response.json();
  resultsDiv.innerHTML = '';

  data.forEach(item => {
    const show = item.show;


    const article = document.createElement('article');
    const title = document.createElement('h2');
    title.textContent = show.name;


    const link = document.createElement('a');
    link.href = show.url;
    link.textContent = 'View Details';
    link.target = '_blank';


    const img = document.createElement('img');
    if (show.image) {
      img.src = show.image.medium;
    } else {
      img.src = 'https://placehold.co/210x295?text=No+Image';
    }
    img.alt = show.name;


    const summary = document.createElement('div');
    summary.innerHTML = show.summary;


    article.appendChild(title);
    article.appendChild(link);
    article.appendChild(img);
    article.appendChild(summary);


    resultsDiv.appendChild(article);
  });
});