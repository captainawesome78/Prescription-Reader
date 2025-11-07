
import { GoogleGenAI } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove the prefix 'data:image/...;base64,'
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const transcribePrescription = async (imageFile: File): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash';

  const base64Image = await fileToBase64(imageFile);

  const prompt = `
    You are an expert in reading and interpreting handwritten medical prescriptions. 
    A user has uploaded an image of a doctor's prescription. Your task is to accurately transcribe it.

    Instructions:
    1.  Carefully analyze the handwriting in the image.
    2.  Identify and list all medication names.
    3.  For each medication, specify the dosage (e.g., 500mg, 1 tablet), frequency (e.g., twice a day, before sleep), and duration (e.g., for 5 days).
    4.  Transcribe any other specific instructions or advice given by the doctor.
    5.  Format the output in a clear, easy-to-read manner using headings and bullet points.
    6.  If any part of the prescription is completely illegible, explicitly state that it is "unclear" or "illegible". Do not guess.
    
    Begin the transcription now.
  `;

  const imagePart = {
    inlineData: {
      mimeType: imageFile.type,
      data: base64Image,
    },
  };

  const textPart = {
    text: prompt
  };

  const response = await ai.models.generateContent({
    model: model,
    contents: { parts: [textPart, imagePart] },
  });

  if (!response.text) {
    throw new Error("The model did not return any text. The handwriting might be too difficult to read or the image quality is poor.");
  }
  
  return response.text;
};
