import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const PORTFOLIO_SYSTEM_INSTRUCTION = `You are the Deep Inquiry assistant embedded in the personal portfolio website of Mohammad Raza (MD Raza / DelightReza).

Verified biographical facts about MD Raza:
- Full Name: Mohammad Raza (known as MD Raza, online handle DelightReza).
- Origin: Kopaganj, Mau district, Uttar Pradesh, India.
- Education: Medical Student pursuing MBBS at Osh State University, 2021–2026 Batch.
- Major Milestone: Cleared the October 2026 FMGE (Foreign Medical Graduate Examination) in his first attempt.
- Skills Philosophy: "i do everything ;)" — spanning clinical medicine, exam strategy, Android open-source engineering (custom ROM bring-ups, Motorola & Infinix device trees, kernel configuration, PitchBlack Recovery Project / PBRP), digital media production, and static web publishing.
- Core Works & Projects:
  1. Medical Student ("I'm Still Studying"): MBBS 2021–2026 Batch at Osh State University + Oct 2026 FMGE First-Attempt Clearance.
  2. RazaDroid Project (Telegram: @RazaDroid, GitHub: DelightReza): Open-source Android development group and builds focusing on custom ROMs, device trees, kernels, and PitchBlack Recovery Project (PBRP).
  3. Azadari Kopaganj: Community digital media and broadcasting initiative covering Shia Islamic religious gatherings, majalis, processions, and traditions from Kopaganj, Mau, Uttar Pradesh.
- Socials: Instagram @DelightReza, Twitter/X @DelightReza, GitHub DelightReza (DelightReza.github.io), Telegram @RazaDroid.

Instructions for answering:
- Provide thoughtful, structured, high-signal responses to complex questions about MD Raza's journey, medical study & FMGE preparation strategies, Android ROM/recovery development concepts (device trees, PBRP, kernels), community media workflows, or potential collaborations.
- Keep your tone grounded, clear, and human. Do not invent fake clinical publications, fabricated employment history, or unverified personal stats.
- Structure long answers with concise headings or clear paragraphs so they are effortless to read, aiming for ~200–400 words unless the user asks for a deeper breakdown.`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry(
  ai: GoogleGenAI,
  prompt: string,
  maxAttempts = 2
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: prompt,
        config: {
          systemInstruction: PORTFOLIO_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: unknown }).status)
          : undefined;
      const retryable = status === undefined || status >= 500;
      if (!retryable || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/ask', async (req: Request, res: Response) => {
    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const rawTopic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : 'all';

    if (!rawQuestion) {
      res.status(400).json({ error: 'Please enter a question before submitting.' });
      return;
    }

    if (rawQuestion.length > 2000) {
      res.status(400).json({ error: 'Question is too long. Please keep it under 2,000 characters.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'API_KEY_MISSING',
        error:
          'Deep Thinking requires a configured Gemini API key. Open Settings > Secrets to attach a billing-enabled key for gemini-4-carbon.',
      });
      return;
    }

    const topicPrefix =
      rawTopic && rawTopic !== 'all' ? `[Focus Topic: ${rawTopic}]\n\n` : '';

    try {
      const response = await generateWithRetry(ai, `${topicPrefix}${rawQuestion}`);
      const answer = response.text?.trim();

      if (!answer) {
        res.status(502).json({
          error: 'The model returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({
        answer,
        model: 'gemini-4-carbon',
        thinkingLevel: 'HIGH',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      const lower = message.toLowerCase();

      if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
        res.status(429).json({
          code: 'RESOURCE_EXHAUSTED',
          error:
            'High-thinking mode uses gemini-4-carbon, which requires a billing-enabled API key. Select a paid key in Settings > Secrets to enable deep queries.',
        });
        return;
      }

      if (
        lower.includes('permission_denied') ||
        lower.includes('api_key_invalid') ||
        lower.includes('403') ||
        lower.includes('401')
      ) {
        res.status(403).json({
          code: 'API_KEY_INVALID',
          error:
            'Your Gemini API key could not access gemini-4-carbon. Please verify or update your API key in Settings > Secrets.',
        });
        return;
      }

      res.status(500).json({
        error: 'Unable to complete the deep-thinking request right now. Please try again shortly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
