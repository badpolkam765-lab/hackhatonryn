/**
 * Real Gemini API Integration Client using `@google/genai`
 * Styled and secured per system guidelines for client-side override workflows.
 */
import { GoogleGenAI } from '@google/genai';

const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

export const isGeminiConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');

export const geminiClient = isGeminiConfigured
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Target model for fast and structured reasoning parameters
export const GEMINI_MODEL = 'gemini-3.5-flash';
