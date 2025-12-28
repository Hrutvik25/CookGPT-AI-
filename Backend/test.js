// test.js - Simple test script for the backend
import axios from 'axios';

async function testAPI() {
  try {
    console.log('Testing CookGPT Backend API...');
    
    // Test health check
    const healthResponse = await axios.get('http://localhost:4000/');
    console.log('Health Check:', healthResponse.data);
    
    // Test recipe generation
    const recipeResponse = await axios.post('http://localhost:4000/api/generate', {
      ingredients: '200g chicken, 1 onion, olive oil',
      servings: 2,
      diet: 'no_pref'
    });
    
    console.log('\nRecipe Generated:');
    console.log('Title:', recipeResponse.data.title);
    console.log('Ingredients:', recipeResponse.data.ingredients.length);
    console.log('Steps:', recipeResponse.data.steps.length);
    console.log('Nutrition Available:', !!recipeResponse.data.nutrition);
    
    if (recipeResponse.data.nutrition) {
      console.log('Total Calories:', recipeResponse.data.nutrition.total.calories);
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testAPI();