import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

// Polyfill for DOMMatrix and Path2D to prevent pdf-parse from crashing in Node.js
if (typeof global.DOMMatrix === 'undefined') {
  global.DOMMatrix = class DOMMatrix { };
}
if (typeof global.Path2D === 'undefined') {
  global.Path2D = class Path2D { };
}

const pdfParse = require('pdf-parse');
const officeparser = require('officeparser');
// Initialize the API handler
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let extractedText = '';

    if (file.name.endsWith('.pdf')) {
      const data = await pdfParse(buffer);
      extractedText = data.text;
    } else if (file.name.match(/\.(pptx|ppt|docx|ods|xlsx)$/i)) {
      extractedText = await officeparser.parseOffice(buffer);
    } else {
      return NextResponse.json({ error: 'Unsupported file type. Please upload a PDF or PowerPoint.' }, { status: 400 });
    }

    if (!extractedText || String(extractedText).trim() === '') {
      return NextResponse.json({ error: 'Could not extract text from the file.' }, { status: 400 });
    }

    // Prepare Prompt for Gemini
    let extractedTextStr = '';
    if (typeof extractedText === 'object') {
      try {
        extractedTextStr = JSON.stringify(extractedText);
      } catch (e) {
        extractedTextStr = String(extractedText);
      }
    } else {
      extractedTextStr = String(extractedText);
    }

    const prompt = `You are an expert academic tutor. Analyze the following document text and provide a highly useful exam preparation guide. 
    1. Summarize the core concepts and key points (bullet points preferred). 
    2. Identify any explicit or implicit questions present in the text and provide accurate answers for them. 
    3. Use your core knowledge and internet resources if any topic is unclear to elaborate accurately.

    Document Text:
    ${extractedTextStr.substring(0, 30000)} // Limiting to ~30k chars to avoid hitting basic token limits if unhandled
    `;

    // Call Gemini API with googleSearch enabled for grounding
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.3
      }
    });

    return NextResponse.json({ summary: response.text });
  } catch (error) {
    console.error('Summarization Error:', error);

    // Check if it's a Gemini API rate limit or quota issue
    let errorMessage = 'Failed to process file and generate summary.';
    if (error.status === 429) {
      errorMessage = 'Gemini API Rate Limit Exceeded. You have made too many requests or your file token size exhausted the quota. Please wait a minute and try again!';
    } else if (error.message) {
      errorMessage = error.message;
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
