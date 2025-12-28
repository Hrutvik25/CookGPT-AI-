// frontend-test.js - Simple test to verify frontend can connect to backend
fetch('http://localhost:4000/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ingredients: '200g chicken breast, 1 tbsp olive oil, 1 medium onion',
    servings: 2,
    diet: 'none'
  })
})
.then(response => response.json())
.then(data => {
  console.log('Success:', data);
})
.catch(error => {
  console.error('Error:', error);
});