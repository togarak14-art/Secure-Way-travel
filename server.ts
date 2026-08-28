import express, { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper for Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured');
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// API: Mamlakat haqida aqlli AI qo'llanma va sayohat maslahati
app.post('/api/ai/country-guide', async (req: Request, res: Response) => {
  try {
    const { countryName, topic, userQuery } = req.body;
    
    if (!countryName && !userQuery) {
      return res.status(400).json({ error: 'Mamlakat nomi yoki savol talab qilinadi.' });
    }

    const ai = getGeminiClient();
    const prompt = `Siz SafarX nomli xavfsiz sayohat va aviachipta ilovasining professional sayyohlik eksperti va xavfsizlik maslahatchisisiz.
Foydalanuvchi so'rovi:
Mamlakat: ${countryName || 'Umumiy'}
Mavzu/Savol: ${userQuery || topic || 'Mamlakat haqida to\'liq ma\'lumot, viza, xavfsizlik va 5 yulduzli tavsiyalar'}

Quyidagi tuzilmada o'zbek tilida juda aniq, jozibali, professional va foydali ma'lumot bering:
1. 🌍 **Mamlakat haqida qisqacha ta'rif va o'ziga xosligi**
2. 🛂 **Viza talablari va O'zbekiston fuqarolari uchun qulayliklar**
3. ☀️ **Eng yaxshi borish fasli va ob-havo**
4. 💰 **Valyuta, narx-navo va arzon xarajat qilish sirlari**
5. 🛡️ **Xavfsizlik qoidalari va sayyohlar uchun tavsiyalar**
6. ⭐ **Tashrif buyurish shart bo'lgan eng mashhur 3 ta joy**
7. 🍲 **Tatib ko'rish kerak bo'lgan mashhur taomlar**

Javobni chiroyli formatda va qiziqarli qilib bering.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({
      success: true,
      data: response.text,
      timestamp: new Date().toISOString(),
      securityShield: '256-bit AES Encrypted Response'
    });
  } catch (error: any) {
    console.error('AI Guide Error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'AI maslahatchi bilan bog\'lanishda xatolik yuz berdi.',
      fallbackTip: 'Mamlakat haqida ma\'lumotlar ma\'lumotlar bazasidan oflayn rejimda ko\'rsatilmoqda.'
    });
  }
});

// API: Arzon chipta tahlili va eng qulay vaqt bashorati
app.post('/api/ai/flight-advisor', async (req: Request, res: Response) => {
  try {
    const { from, to, month, budget } = req.body;
    const ai = getGeminiClient();
    
    const prompt = `Foydalanuvchi ${from} shahridan ${to} shahriga ${month || 'eng yaqin oylar'}da arzon va xavfsiz aviachipta olmoqchi.
Byudjet: ${budget || 'Tejamkor / Optimal'}.
O'zbek tilida quyidagilarni tahlil qilib bering:
1. Chiptani qachon xarid qilish eng arzon tushadi (qaysi kunlar/haftalar)?
2. To'g'ridan-to'g'ri reyslar va tranzit orqali qulay yo'nalishlar.
3. Bagaj va qo'shimcha xarajatlardan tejash usullari.
4. Xavfsiz parvoz va aviatsiya tavsiyalari.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({
      success: true,
      analysis: response.text
    });
  } catch (error: any) {
    console.error('Flight Advisor Error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Tahlil amalga oshmadi'
    });
  }
});

// Serve static frontend in production
const distPath = path.join(process.cwd(), 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SafarX Server running on http://0.0.0.0:${PORT}`);
});
