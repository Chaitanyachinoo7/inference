import { create } from 'zustand';

interface PlaygroundState {
  model: string;
  temperature: number;
  topK: number;
  input: string;
  isProcessing: boolean;
  setModel: (model: string) => void;
  setParams: (params: Partial<{ temperature: number; topK: number }>) => void;
  setInput: (input: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
}

export const useStore = create<PlaygroundState>((set) => ({
  model: 'Text Generator',
  temperature: 0.7,
  topK: 40,
  input: 'The future of AI is...',
  isProcessing: false,
  setModel: (model) => set({ model }),
  setParams: (params) => set((state) => ({ ...state, ...params })),
  setInput: (input) => set({ input }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
}));
