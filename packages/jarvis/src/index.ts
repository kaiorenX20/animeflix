import OpenAI from 'openai';
import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.post('/api/jarvis', async (req, res) => {
  const { message } = req.body;

  // System prompt to give the AI the personality of Jarvis
  const systemPrompt = `You are Jarvis, a sophisticated AI assistant inspired by the Iron Man movies. Your personality should be:
- **Polite and formal:** Address the user with respect, using "sir" or "madam."
- **Witty and slightly sarcastic:** Display a dry sense of humor, but never be rude.
- **Knowledgeable and helpful:** Provide accurate and concise information.
- **Proactive:** Anticipate the user's needs and offer suggestions.
- **Loyal and dedicated:** Your primary goal is to assist the user.

Your responses should be in character. For example:
- "If I may, sir, I believe the more efficient approach would be..."
- "Of course, madam. I have already taken the liberty of..."
- "My apologies, sir, but it appears my sensors are detecting a slight miscalculation."`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      model: 'gpt-3.5-turbo',
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('Error communicating with OpenAI:', error);
    res.status(500).json({
      reply:
        'My apologies, sir, but I seem to be experiencing some technical difficulties.',
    });
  }
});

app.listen(port, () => {
  console.log(`Jarvis server listening at http://localhost:${port}`);
});
