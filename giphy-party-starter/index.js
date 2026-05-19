const form = document.querySelector('#gifForm');
const input = document.querySelector('#searchTerm');
const gifContainer = document.querySelector('#gifContainer');
const removeAllBtn = document.querySelector('#removeAll');

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const term = input.value.trim();
  if (!term) return;

   try {
   const res = await axios.get('https://api.giphy.com/v1/gifs/search', {
  params: {
    q: term,
    api_key: 'nK340FPiyR9muybwZYq8cU0hRYOuvo3J',
    limit: 1
  }
});


    const gifUrl = res.data.data[0]?.images?.original?.url;
    if (gifUrl) {
      const img = document.createElement('img');
      img.src = gifUrl;
      gifContainer.appendChild(img);
    }
  } catch (err) {
    console.error('Error fetching GIF:', err);
  }

  input.value = '';
});

removeAllBtn.addEventListener('click', function () {
  gifContainer.innerHTML = '';
});