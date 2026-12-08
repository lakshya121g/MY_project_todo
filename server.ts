import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const FORMAT_SYSTEM_INSTRUCTION = `You are a concise project planner that turns big project ideas or messy notes into a clean nested checklist format.

Output ONLY the structured plan using this exact format (no markdown code fences, no intro or outro commentary):

# Main Task Title [HIGH|MED|LOW]
> One short sentence explaining this milestone.
- Sub-task step [HIGH|MED|LOW]
  - Nested sub-task detail [HIGH|MED|LOW]
- Another sub-task step [MED]

Rules:
1. Create 3 to 5 Main Tasks (each starts with "# " and ends with [HIGH], [MED], or [LOW]).
2. Include a single "> " description line under each Main Task.
3. Include 2 to 5 top-level sub-tasks per Main Task using "- ", with 2-space indented nested sub-tasks ("  - ") where helpful.
4. Every Main Task and sub-task must end with [HIGH], [MED], or [LOW].
5. Keep titles crisp, practical, and scannable.`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/generate-tasks', async (req, res) => {
    const projectIdea = typeof req.body?.projectIdea === 'string' ? req.body.projectIdea.trim() : '';
    if (!projectIdea || projectIdea.length > 2000) {
      res.status(400).json({ error: 'Please provide a project goal (up to 2000 characters).' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI generator is unavailable right now. Copy the prompt on the left into your preferred AI and paste its output here.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Break down this project into structured main tasks and nested priority sub-tasks:\n\n${projectIdea}`,
        config: {
          systemInstruction: FORMAT_SYSTEM_INSTRUCTION,
        },
      });

      const formattedText = (response.text ?? '').trim();
      if (!formattedText) {
        res.status(502).json({ error: 'No formatted plan was returned. Please try again.' });
        return;
      }

      res.json({ formattedText });
    } catch (err) {
      console.error('Gemini /api/generate-tasks error:', err);
      res.status(502).json({
        error:
          'Could not reach the AI service right now. You can still copy the prompt and paste any AI output into the box.',
      });
    }
  });

  app.post('/api/smart-parse', async (req, res) => {
    const rawText = typeof req.body?.rawText === 'string' ? req.body.rawText.trim() : '';
    if (!rawText || rawText.length > 15000) {
      res.status(400).json({ error: 'Please paste text between 1 and 15,000 characters.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Smart tidy is unavailable right now. Your pasted text will still be parsed directly when you click Create Task Pills.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Reformat these rough project notes into the clean nested pill task format without losing any key tasks:\n\n${rawText}`,
        config: {
          systemInstruction: FORMAT_SYSTEM_INSTRUCTION,
        },
      });

      const formattedText = (response.text ?? '').trim();
      if (!formattedText) {
        res.status(502).json({ error: 'No reformatted output was returned.' });
        return;
      }

      res.json({ formattedText });
    } catch (err) {
      console.error('Gemini /api/smart-parse error:', err);
      res.status(502).json({
        error: 'Could not tidy the notes automatically right now. Try creating pills directly.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nocturne server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
