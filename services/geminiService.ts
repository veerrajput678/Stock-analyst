
import { GoogleGenAI } from "@google/genai";
import type { AnalysisResult, GroundingSource } from '../types';

const getApiKey = (): string => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
  }
  return apiKey;
};

const parseGroundingChunks = (response: any): GroundingSource[] => {
    try {
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (!chunks || !Array.isArray(chunks)) return [];

        return chunks
            .map((chunk: any) => ({
                uri: chunk.web?.uri || '',
                title: chunk.web?.title || 'Untitled Source',
            }))
            .filter((source: GroundingSource) => source.uri);
    } catch (error) {
        console.error("Error parsing grounding chunks:", error);
        return [];
    }
};


export const analyzeStock = async (ticker: string): Promise<AnalysisResult> => {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });

    const prompt = `As an expert financial analyst, provide a comprehensive, data-driven analysis for the stock: ${ticker}. Your analysis must be tailored for a user in India and must leverage Google Search for the most current information available.

Structure your response into the following detailed sections, using markdown for formatting:

# Analysis for ${ticker}

## Executive Summary
A brief, high-level overview of the company and a summary of your final recommendation.

## Company Overview
- Describe the company's business model, its primary products/services, and its position in the market.
- Mention key leadership and any recent significant corporate announcements.

## Financial Health
- Provide key financial metrics like P/E Ratio, Debt-to-Equity Ratio, and recent quarterly revenue/profit performance.
- Comment on the overall financial stability of the company.

## Market Performance & Trend Analysis
- Analyze the stock's performance over the last year.
- Provide a qualitative, AI-generated prediction for the upcoming trends for the next **1 week, 1 month, and 1 year** (e.g., Bullish, Bearish, Neutral, Volatile). Base this on recent news, market sentiment, and technical indicators.

## Strengths & Positive Factors (Pros)
- List key strengths, such as competitive advantages, strong market share, new product launches, or positive industry trends.

## Weaknesses & Risk Factors (Cons)
- List key risks, such as competitive pressure, regulatory hurdles, high debt, or negative market news.

## Final Verdict & Recommendation
- Provide a clear, concluding summary.
- Assign a **Risk Level** (Low, Medium, High).
- Give a final verdict, such as **"Strong Buy," "Hold," "Consider Selling,"** or **"Avoid."**

**IMPORTANT:** Conclude with a clear disclaimer that this is an educational analysis and not direct financial advice.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            tools: [{ googleSearch: {} }],
        },
    });

    return {
        text: response.text,
        sources: parseGroundingChunks(response),
    };
};

export const suggestPortfolio = async (budget: string): Promise<AnalysisResult> => {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    
    const prompt = `Act as a professional financial guide for a user in India with an investment budget of INR ${budget}.
Your task is to suggest a diversified portfolio of 3-4 high-potential stocks from the Indian stock market (NSE/BSE) suitable for a medium to long-term investment. Use Google Search to ensure your suggestions are based on current market trends and data.

For your response, follow this structure using markdown for formatting:

# Portfolio Suggestion for ₹${budget}

## Investment Strategy Overview
Briefly explain the strategy for this budget (e.g., a mix of stable large-cap and high-growth mid-cap stocks).

## Suggested Stock Portfolio
Present the recommendations in a clear, easy-to-read format. For each suggested stock, provide the following details:
- **Company Name & Ticker:**
- **Investment Rationale:** A clear, concise reason why this stock is a good pick for this portfolio.
- **Approximate Current Price:**
- **Risk Profile:** (e.g., Low-Risk, Moderate-Risk).

## Hypothetical Return Calculation Example
- Explain how a return calculator works conceptually.
- Provide a hypothetical example for one of the suggested stocks. For instance: "If you invest INR 15,000 in [Stock Name] and it grows by a hypothetical 15% in one year, your investment could be worth approximately INR 17,250."

**IMPORTANT:** Conclude with a strong disclaimer that this is a set of educational suggestions, not personalized financial advice, and that all stock market investments carry risk. The tone should be encouraging and informative.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            tools: [{ googleSearch: {} }],
        },
    });

    return {
        text: response.text,
        sources: parseGroundingChunks(response),
    };
};
