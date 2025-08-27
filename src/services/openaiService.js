// OpenAI API Service for generating coloring pages
// Note: In production, this should be handled by a backend service to secure API keys

class OpenAIService {
  constructor() {
    this.apiKey = process.env.REACT_APP_OPENAI_API_KEY;
    this.baseUrl = 'https://api.openai.com/v1';
    
    // Debug logging
    console.log('Environment check:', {
      hasApiKey: !!this.apiKey,
      apiKeyStart: this.apiKey ? this.apiKey.substring(0, 7) + '...' : 'undefined',
      allEnvVars: Object.keys(process.env).filter(key => key.startsWith('REACT_APP'))
    });
    
    if (!this.apiKey) {
      console.warn('OpenAI API key not found. Please add REACT_APP_OPENAI_API_KEY to your .env file');
    }
  }

  // Style-specific prompt modifiers
  getStyleModifiers(style) {
    const modifiers = {
      klassisk: 'classic coloring book style, clean simple lines, traditional',
      tecknad: 'cartoon style, friendly and fun, rounded shapes, child-friendly',
      manga: 'manga/anime style, expressive characters, Japanese art style',
      mandala: 'mandala pattern style, geometric, symmetrical, intricate patterns',
      tjocka: 'thick bold lines, very simple shapes, perfect for young children'
    };
    
    return modifiers[style] || modifiers.klassisk;
  }

  // Generate coloring page specific prompt
  generateColoringPagePrompt(userPrompt, style, resolution = 'a4') {
    const styleModifier = this.getStyleModifiers(style);
    
    const basePrompt = `Create a coloring page featuring: ${userPrompt}. `;
    const stylePrompt = `Style: ${styleModifier}. `;
    const technicalPrompt = `Black and white line art, no shading, no fills, clean outlines only, coloring book page, white background, simple drawing suitable for coloring with crayons or markers.`;
    
    return basePrompt + stylePrompt + technicalPrompt;
  }

  // Validate user input
  validateInput(prompt, style) {
    const errors = [];
    
    if (!prompt || prompt.trim().length < 3) {
      errors.push('Beskrivningen måste vara minst 3 tecken lång');
    }
    
    if (prompt && prompt.length > 500) {
      errors.push('Beskrivningen får inte vara längre än 500 tecken');
    }
    
    // Check for potentially inappropriate content
    const inappropriateWords = ['våld', 'vapen', 'blod', 'skrämmande', 'läskig'];
    const containsInappropriate = inappropriateWords.some(word => 
      prompt.toLowerCase().includes(word.toLowerCase())
    );
    
    if (containsInappropriate) {
      errors.push('Beskrivningen innehåller ord som inte är lämpliga för målarbilder');
    }
    
    const validStyles = ['klassisk', 'tecknad', 'manga', 'mandala', 'tjocka'];
    if (!validStyles.includes(style)) {
      errors.push('Ogiltig stil vald');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Generate image using DALL-E
  async generateImage(userPrompt, style, resolution = 'a4') {
    try {
      // Validate input first
      const validation = this.validateInput(userPrompt, style);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      if (!this.apiKey) {
        throw new Error('API-nyckel saknas. Kontakta support för hjälp.');
      }

      const prompt = this.generateColoringPagePrompt(userPrompt, style, resolution);
      
      const response = await fetch(`${this.baseUrl}/images/generations`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'dall-e-3', // Using DALL-E 3 for better quality
          prompt: prompt,
          size: '1024x1024', // Square format, good for coloring pages
          quality: 'standard', // Standard quality to save costs
          n: 1, // Generate one image
          style: 'natural', // More realistic style
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 401) {
          throw new Error('Ogiltig API-nyckel. Kontakta support.');
        } else if (response.status === 429) {
          throw new Error('För många förfrågningar. Försök igen om en stund.');
        } else if (response.status === 400) {
          throw new Error('Din beskrivning kunde inte behandlas. Försök med en annan beskrivning.');
        } else {
          throw new Error(`API-fel: ${errorData.error?.message || 'Okänt fel uppstod'}`);
        }
      }

      const data = await response.json();
      
      if (!data.data || !data.data[0] || !data.data[0].url) {
        throw new Error('Ingen bild genererades. Försök igen.');
      }

      return {
        success: true,
        imageUrl: data.data[0].url,
        revisedPrompt: data.data[0].revised_prompt || prompt,
        originalPrompt: userPrompt,
        style: style,
        generatedAt: new Date().toISOString()
      };

    } catch (error) {
      console.error('OpenAI API Error:', error);
      
      // Return user-friendly error messages
      return {
        success: false,
        error: error.message || 'Ett oväntat fel uppstod. Försök igen senare.',
        originalPrompt: userPrompt,
        style: style
      };
    }
  }

  // Download image from URL
  async downloadImage(imageUrl, filename = 'malarbild.png') {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      return { success: true };
    } catch (error) {
      console.error('Download error:', error);
      return { 
        success: false, 
        error: 'Kunde inte ladda ned bilden. Försök igen.' 
      };
    }
  }

  // Save to profile (placeholder - would need backend implementation)
  async saveToProfile(imageData) {
    // This would typically make an API call to your backend
    // For now, we'll save to localStorage as a demo
    try {
      const existingImages = JSON.parse(localStorage.getItem('savedImages') || '[]');
      const imageToSave = {
        ...imageData,
        id: Date.now().toString(),
        savedAt: new Date().toISOString()
      };
      
      existingImages.push(imageToSave);
      localStorage.setItem('savedImages', JSON.stringify(existingImages));
      
      return { success: true, imageId: imageToSave.id };
    } catch (error) {
      console.error('Save error:', error);
      return { 
        success: false, 
        error: 'Kunde inte spara bilden. Försök igen.' 
      };
    }
  }

  // Check API key status (for debugging)
  hasApiKey() {
    return !!this.apiKey && this.apiKey.startsWith('sk-');
  }
}

// Create singleton instance
const openaiService = new OpenAIService();

export default openaiService;