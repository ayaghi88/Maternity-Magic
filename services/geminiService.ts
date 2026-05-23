export const generateMaternityPhoto = async (
  base64Image: string, 
  prompt: string
): Promise<string> => {
  try {
    const response = await fetch('/api/generate-photo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ base64Image, prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server responded with status ${response.status}`);
    }

    const data = await response.json();
    return data.url;
  } catch (error: any) {
    console.error("Client Gemini Service Error:", error);
    throw error;
  }
};
