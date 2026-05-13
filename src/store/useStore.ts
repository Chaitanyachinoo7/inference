import { create } from 'zustand';

export type InferencePhase = 'idle' | 'pre-fill' | 'decoding';

interface PlaygroundState {
  model: string;
  temperature: number;
  topK: number;
  topP: number;
  input: string;
  isProcessing: boolean;
  phase: InferencePhase;
  setModel: (model: string) => void;
  setParams: (params: Partial<{ temperature: number; topK: number; topP: number }>) => void;
  setInput: (input: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  setPhase: (phase: InferencePhase) => void;
}

export const useStore = create<PlaygroundState>((set) => ({
  model: 'Text Generator',
  temperature: 0.7,
  topK: 40,
  topP: 0.9,
  input: 'The future of AI is...',
  isProcessing: false,
  phase: 'idle',
  setModel: (model) => set({ model }),
  setParams: (params) => set((state) => ({ ...state, ...params })),
  setInput: (input) => set({ input }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  setPhase: (phase) => set({ phase }),
}));
