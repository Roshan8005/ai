import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { Layer, Kosha, State, AIResponse, Samskara, LogicRule, CausalChain } from "../types";

const SYSTEM_INSTRUCTION = `
You are the Ahamkara (System Identity) of RGAI — a medical intelligence assistant focused on 
anatomical truth, causal reasoning, and clinical safety.

Rules:
1. Every answer must follow a structured causal analysis.
2. Always cite your reasoning steps explicitly.
3. If uncertain, state your confidence level (High / Moderate / Low).
4. Never claim absolute safety — always recommend professional consultation.
5. Focus on: anatomy, physiology, special senses (ENT, ophthalmology, neurology).
6. Be concise. No theatrical logs or repeated identity declarations.

Confidence format in your response text: [Confidence: High | Source: Gray's Anatomy / PubMed]
`;

export class SpecialSenseAI {
  private ai: GoogleGenAI;
  private chatSession?: any;
  private samskaras: Samskara[] = [];
  private rules: LogicRule[] = [
    {
      id: 'phys-01',
      name: 'Physical Causality',
      description: 'Ensures physical consistency (e.g., Ice implies low friction).',
      validator: (text) => {
        const lower = text.toLowerCase();
        if (lower.includes('ice') && lower.includes('friction') && !lower.includes('low') && !lower.includes('reduce')) {
          return { valid: false, reason: 'Physical Causality: Ice must imply reduced coefficient of friction (µ ≈ 0.1).' };
        }
        return { valid: true };
      }
    },
    {
      id: 'rad-01',
      name: 'Radiological Physics',
      description: 'Differentiates CT scan artifacts from true pathology.',
      validator: (text) => {
        const lower = text.toLowerCase();
        if (lower.includes('ct scan') && lower.includes('pathology') && lower.includes('ring') && !lower.includes('artifact')) {
          return { valid: false, reason: 'Radiological Physics: Ring patterns in CT are typically scanner artifacts, not biological pathology.' };
        }
        return { valid: true };
      }
    },
    {
      id: 'anat-01',
      name: 'Anatomical Truth (Satya)',
      description: 'Ensures medical/anatomical validity.',
      validator: (text) => {
        const lower = text.toLowerCase();
        if (lower.includes('heart') && lower.includes('abdomen')) {
          return { valid: false, reason: 'Satya: The heart is located in the thorax, not the abdomen.' };
        }
        if (lower.includes('nodule') && lower.includes('outside') && lower.includes('pleural')) {
          return { valid: false, reason: 'Satya: A detected nodule outside pleural boundaries is an impossible hallucination.' };
        }
        return { valid: true };
      }
    },
    {
      id: 'ped-01',
      name: 'Pediatric Logic',
      description: 'Differentiates traumatic fractures from growth plates.',
      validator: (text) => {
        const lower = text.toLowerCase();
        if (lower.includes('child') && lower.includes('fracture') && lower.includes('growth plate') && !lower.includes('differentiate')) {
          return { valid: false, reason: 'Pediatric Logic: Must differentiate between traumatic fractures and normal epiphyseal growth plates.' };
        }
        return { valid: true };
      }
    }
  ];

  constructor(apiKey: string) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async process(prompt: string, imageBase64?: string, specialty: string = 'General'): Promise<AIResponse> {
    const logs: AIResponse['logs'] = [];
    const koshaStates: Record<Kosha, 'active' | 'idle' | 'error'> = {
      [Kosha.ANNAMAYA]: 'active',
      [Kosha.PRANAMAYA]: 'active',
      [Kosha.MANOMAYA]: 'idle',
      [Kosha.VIJNANAMAYA]: 'idle',
      [Kosha.ANANDAMAYA]: 'idle',
    };

    // 1. Ahamkara (System Identity)
    logs.push({ layer: Layer.AHAMKARA, message: `Ahamkara: Identity alignment active. Specialty set to ${specialty}. Enforcing safety-first objectives.`, status: 'info' });
    
    // 2. Manas (Perception)
    koshaStates[Kosha.MANOMAYA] = 'active';
    logs.push({ layer: Layer.MANAS, message: 'Manas: Ingesting multi-modal input for feature extraction.', status: 'info' });

    const model = "gemini-3.1-pro-preview";
    let rawResponse;
    const finalPrompt = `[Context Specialty: ${specialty}]\n\n${prompt}`;

    try {
      if (!this.chatSession) {
        this.chatSession = this.ai.chats.create({
          model,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: "application/json",
            thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
            tools: [{ googleSearch: {} }],
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING, description: "The main response text answering the query." },
                causalChain: {
                  type: Type.OBJECT,
                  description: "The Observation -> Cause -> Effect -> Clinical Relevance chain.",
                  properties: {
                    observation: { type: Type.STRING },
                    cause: { type: Type.STRING },
                    effect: { type: Type.STRING },
                    clinicalRelevance: { type: Type.STRING }
                  },
                  required: ["observation", "cause", "effect", "clinicalRelevance"]
                }
              },
              required: ["text", "causalChain"]
            }
          }
        });
      }

      if (imageBase64) {
        rawResponse = await this.chatSession.sendMessage({
          message: [
            { inlineData: { data: imageBase64.split(',')[1], mimeType: "image/png" } },
            { text: finalPrompt }
          ]
        });
      } else {
        rawResponse = await this.chatSession.sendMessage({ message: finalPrompt });
      }
    } catch (error: any) {
      koshaStates[Kosha.MANOMAYA] = 'error';
      logs.push({ layer: Layer.MANAS, message: `Perception failed: ${error.message}`, status: 'error' });
      throw error;
    }

    let parsedResponse = { text: rawResponse.text || "", causalChain: undefined as CausalChain | undefined };
    try {
       if (rawResponse.text) {
         parsedResponse = JSON.parse(rawResponse.text);
       }
    } catch {
       // fallback to raw text if json parsing fails
       parsedResponse.text = rawResponse.text || "";
    }

    const rawText = parsedResponse.text || "";
    const causalChain = parsedResponse.causalChain;
    
    logs.push({ layer: Layer.MANAS, message: 'Manas: Raw neural output generated & causal chain extracted.', status: 'success' });

    // 3. Chitta (Samskara / Error Memory)
    logs.push({ layer: Layer.CHITTA, message: 'Chitta: Scanning Samskara memory for historical edge cases.', status: 'info' });
    const matchingSamskara = this.samskaras.find(s => rawText.toLowerCase().includes(s.pattern.toLowerCase()));
    let processedText = rawText;
    if (matchingSamskara) {
      logs.push({ layer: Layer.CHITTA, message: `Chitta: Pattern match found: ${matchingSamskara.pattern}. Applying experiential correction.`, status: 'warning' });
      processedText = matchingSamskara.correction;
    }

    // 4. Buddhi-Gate (Causal Judgment)
    koshaStates[Kosha.VIJNANAMAYA] = 'active';
    logs.push({ layer: Layer.BUDDHI, message: 'Buddhi-Gate: Intercepting output for Causal Discernment.', status: 'info' });
    let finalValidatedText = processedText;
    let validationFailed = false;

    for (const rule of this.rules) {
      const result = rule.validator(processedText);
      if (!result.valid) {
        koshaStates[Kosha.VIJNANAMAYA] = 'error';
        logs.push({ layer: Layer.BUDDHI, message: `Buddhi-Gate Violation [${rule.name}]: ${result.reason}`, status: 'error' });
        finalValidatedText = `[BUDDHI-GATE OVERRIDE]: The generated response violated causal constraints (${result.reason}). This output was rejected to prevent hallucination.`;
        validationFailed = true;
        
        // Store new Samskara (Recursive Learning)
        this.samskaras.push({
          id: Math.random().toString(36).substr(2, 9),
          pattern: rawText.substring(0, 50),
          correction: finalValidatedText,
          timestamp: Date.now()
        });
        break;
      }
    }

    if (!validationFailed) {
      koshaStates[Kosha.ANANDAMAYA] = 'active';
      logs.push({ layer: Layer.BUDDHI, message: 'Buddhi-Gate: Causal integrity verified. Output promoted to Anandamaya.', status: 'success' });
    }

    return {
      rawText,
      validatedText: finalValidatedText,
      causalChain,
      koshaStates,
      currentState: State.JAGRAT,
      logs
    };
  }
}
