# Free AI API Keys Guide

## Recommended: Google Gemini API (Best Free Tier)

### Why Gemini?
- **2 Million tokens/month FREE** for Gemini 1.5 Flash
- **50 requests/day FREE** for Gemini 1.5 Pro
- Fast response times
- Easy to integrate

### How to Get Gemini API Key:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key
5. Add to your `.env` file:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

## Other Free Alternatives:

### 1. Hugging Face Inference API
- **50-100 free API calls/day**
- Access to thousands of open-source models
- Sign up: [huggingface.co](https://huggingface.co)

### 2. Groq API
- **Very fast inference** (uses special hardware)
- Free tier available
- Good for high-throughput needs
- Sign up: [groq.com](https://groq.com)

### 3. Cohere API
- Free tier with rate limits
- Good for embeddings and classification
- Sign up: [cohere.com](https://cohere.com)

### 4. Anthropic Claude API
- Limited free tier
- High quality responses
- Sign up: [anthropic.com](https://anthropic.com)

## Important Notes:
⚠️ **Never use API keys found on GitHub or public platforms** - they pose security risks and may be revoked.

✅ **Always get keys from official sources**

✅ **Keep your API keys in `.env` file** and never commit them to git

