export interface GenerationState {
  originalImage: string | null;
  generatedImages: { url: string; style: string }[];
  isLoading: boolean;
  error: string | null;
  prompt: string;
}

export interface UserState {
  isSubscribed: boolean;
  showPaywall: boolean;
}

export interface PhotoStyle {
  id: string;
  name: string;
  description: string;
  previewColor: string;
}