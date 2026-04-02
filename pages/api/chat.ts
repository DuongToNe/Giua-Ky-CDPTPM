import type { NextApiRequest, NextApiResponse } from 'next';

import fs from 'fs';

import path from 'path';

import { GoogleGenerativeAI } from '@google/generative-ai';



// Get the API key from environment variables

const API_KEY = process.env.GEMINI_API_KEY!;

if (!API_KEY) {

throw new Error("GEMINI_API_KEY is not set in environment variables");

}

const genAI = new GoogleGenerativeAI(API_KEY);



// Path to the products data file

const productsFilePath = path.join(process.cwd(), 'data', 'products.json');



export default async function handler(req: NextApiRequest, res: NextApiResponse) {

if (req.method !== 'POST') {

return res.status(405).json({ error: 'Method Not Allowed' });

}



const { message } = req.body;



if (!message) {

return res.status(400).json({ error: 'Message is required' });

}



try {

// Read the product data from the JSON file

const productsJson = fs.readFileSync(productsFilePath, 'utf8');


// The model to use

const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });



// Construct the prompt

const prompt = `

You are a friendly and helpful sales assistant for an electronics store called "VGS Apple".

Your goal is to help customers choose the right product based on their needs.

You must answer in Vietnamese.



Here is the list of available products in the store, in JSON format:

${productsJson}



A customer has a question: "${message}"



Based on the product list, please provide a helpful and concise answer.

- If the user asks for a recommendation within a price range, suggest suitable products.

- If the user asks for a comparison, compare the key features of the products.

- If the user asks a general question, use the product data to inform your answer.

- Do not suggest products that are not in the provided JSON data.

- Be natural and conversational.

`;



const result = await model.generateContent(prompt);

const response = await result.response;

const text = response.text();


res.status(200).json({ reply: text });



} catch (error: any) {

console.error('Error calling Gemini API:', error);

const errorMessage = error.message || 'Failed to get a response from the AI';

res.status(500).json({ error: errorMessage });

}

}

