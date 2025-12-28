// test-fullstack.js - Test script for the full CookGPT stack
import axios from 'axios';

async function testFullStack() {
  try {
    console.log('🧪 Testing CookGPT Full Stack...');
    
    // Test 1: Health check
    console.log('\n1. Testing backend health check...');
    const healthResponse = await axios.get('http://localhost:4000/');
    console.log('✅ Health check passed:', healthResponse.data);
    
    // Test 2: Recipe generation with nutrition
    console.log('\n2. Testing recipe generation with nutrition...');
    const recipeResponse = await axios.post('http://localhost:4000/api/generate', {
      ingredients: '200g chicken breast, 1 tbsp olive oil, 1 medium onion, 2 cloves garlic, 1 cup chopped tomatoes',
      servings: 2,
      diet: 'none'
    });
    
    console.log('✅ Recipe generation successful!');
    console.log('   Title:', recipeResponse.data.title);
    console.log('   Ingredients:', recipeResponse.data.ingredients.length);
    console.log('   Steps:', recipeResponse.data.steps.length);
    console.log('   Nutrition available:', !!recipeResponse.data.nutrition);
    
    if (recipeResponse.data.nutrition) {
      console.log('   Total Calories:', recipeResponse.data.nutrition.total.calories);
      console.log('   Per Serving Calories:', recipeResponse.data.nutrition.perServing.calories);
      console.log('   Per Ingredient Count:', recipeResponse.data.nutrition.perIngredient.length);
    }
    
    // Test 3: Vegan recipe
    console.log('\n3. Testing vegan recipe generation...');
    const veganResponse = await axios.post('http://localhost:4000/api/generate', {
      ingredients: '400g canned chickpeas, 150g fresh spinach, 200ml coconut milk, 1 large onion',
      servings: 4,
      diet: 'vegan'
    });
    
    console.log('✅ Vegan recipe generation successful!');
    console.log('   Title:', veganResponse.data.title);
    console.log('   Vegan alternatives:', veganResponse.data.alternatives.vegan.length > 0 ? 'Available' : 'None needed');
    
    console.log('\n🎉 All tests passed! CookGPT full stack is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('   Response:', error.response.data);
    }
  }
}

testFullStack();