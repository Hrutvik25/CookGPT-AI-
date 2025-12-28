// debug-test.js - Debug test using built-in modules
const http = require('http');

// Test with your exact ingredients
const ingredients = `3 large eggs
100g bacon, chopped
1 small bell pepper, sliced
1/2 red onion, diced
2 slices bread`;

console.log('Sending ingredients:', ingredients);

const data = JSON.stringify({
  ingredients: ingredients,
  servings: 3,
  diet: 'none'
});

const options = {
  hostname: 'localhost',
  port: 4000,
  path: '/api/generate',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log('Making request to:', options);

const req = http.request(options, res => {
  console.log(`Status: ${res.statusCode}`);
  
  let responseData = '';
  res.on('data', chunk => {
    responseData += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', responseData);
  });
});

req.on('error', error => {
  console.error('Error:', error);
});

req.write(data);
req.end();