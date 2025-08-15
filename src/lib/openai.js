import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeChat = async (chatMessages) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert at analyzing live stream chat messages to detect moments of peak engagement and excitement. Analyze the chat messages and identify the most hype moments based on message frequency, excitement keywords, emotes, and overall energy.'
        },
        {
          role: 'user',
          content: `Analyze these chat messages and identify hype moments: ${JSON.stringify(chatMessages)}`
        }
      ],
      temperature: 0.3,
    })
    
    return response.choices[0].message.content
  } catch (error) {
    console.error('Error analyzing chat:', error)
    throw error
  }
}

export const generateClipDescription = async (hypeContext) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'Create engaging, viral-ready descriptions for social media clips based on the hype moment context. Keep it under 280 characters and include relevant hashtags.'
        },
        {
          role: 'user',
          content: `Create a description for this hype moment: ${hypeContext}`
        }
      ],
      temperature: 0.7,
    })
    
    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating description:', error)
    throw error
  }
}