
async function fetchJoke() {
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    document.getElementById('joke-text').textContent = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    document.getElementById('joke-text').textContent = 'Oops! Joke not available.';
  }
}