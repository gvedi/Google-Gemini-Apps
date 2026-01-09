
import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] || '' });
  }

  async generateRideDescription(source: string, dest: string, date: string): Promise<string> {
    try {
      if (!process.env['API_KEY']) {
        return "Enjoy a comfortable ride with great company! (AI Key missing)";
      }
      
      const prompt = `Write a short, inviting, and fun description for a car ride sharing post from ${source} to ${dest} on ${date}. Limit to 2 sentences. Mention comfort or music.`;
      
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "Join me for a smooth ride!";
    } catch (e) {
      console.error('Gemini API Error', e);
      return "Looking for passengers to share the journey!";
    }
  }

  async getChatReply(message: string): Promise<string> {
     try {
      if (!process.env['API_KEY']) return "Sure, that sounds good!";
      
      const prompt = `You are a polite ride-share driver. Reply briefly to this passenger message: "${message}"`;
      
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "Okay, got it.";
    } catch (e) {
      return "Sounds good!";
    }
  }
}
