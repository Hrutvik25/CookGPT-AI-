import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyDdXbNCjPFXifyW8guvMaSohJbMG3rAP00';

async function testGemini() {
  try {
    console.log('Testing Gemini API...');
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // List available models
    console.log('Available models:');
    try {
      const models = await genAI.listModels();
      console.log('Models:', models);
    } catch (listError) {
      console.error('Error listing models:', listError.message);
    }
    
    // Try to get a specific model
    const model = genAI.getGenerativeModel({ model: 'models/gemini-1.0-pro' });
    console.log('Model loaded successfully');
    
    // Try to generate content
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: 'Hello, world!' }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 100,
      },
    });
    
    console.log('Response:', result.response.text());
    console.log('Success!');
    
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Full error:', error);
  }
}

testGemini();