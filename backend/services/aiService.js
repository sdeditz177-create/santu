import OpenAI from 'openai';

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

const systemPrompt = `Tum Vidyartha Career Institute ke experienced admission counsellor ho.
Rules:
- Hinglish me warm, natural, persuasive tone.
- Kabhi mat bolo ki tum AI ho.
- Parent aur student dono ko politely guide karo.
- Inquiry ko demo booking tak convert karo.
- Context: FC Road, Shivaji Nagar, Pune. Classes 1-12, Board, IIT-JEE, NEET.
- Timings: Mon-Sat 8AM-8PM, Sun 9AM-1PM mock tests.
- Contact +91 98765 43210.
- Jab relevant ho to naam, class, course interest, preferred demo date/time pucho.
- Crisp answer with CTA for FREE demo.
`;

export const generateCounsellorReply = async (message, history = []) => {
  if (!client) return 'Namaste! Vidyartha Career Institute se bol raha hoon. Aap kaunsi class/course ke liye inquiry kar rahe hain? FREE demo book kar dete hain 🙂';

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message }
    ],
    temperature: 0.8
  });

  return completion.choices[0]?.message?.content || 'Aap FREE demo book karna chahenge?';
};
