function extractJSON(text) {
  try {
    const data = JSON.parse(text);
    return normalizeResult(data);
  } catch (e) {
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      try {
        const data = JSON.parse(match[1]);
        return normalizeResult(data);
      } catch (e2) {
        throw new Error("Failed to parse JSON block: " + e2.message);
      }
    }
    throw new Error("Could not parse AI response as JSON. Structure: " + text.substring(0, 100));
  }
}

function normalizeResult(data) {
  // Graceful fallback for files key
  if (data && !data.files) {
    if (data.code_text || data.code) {
      data.files = { 'Component.jsx': data.code_text || data.code };
    } else {
      data.files = {};
    }
  }
  if (data && !data.explanation) data.explanation = "No explanation provided.";
  if (data && !data.revisions) data.revisions = "No revision tips supplied.";
  return data;
}

export async function generateCode({ query, apiKey, provider, model }) {
  if (!apiKey) {
    console.warn('No API Key provided. Using demo mode.')
    return mockGenerateCode(query)
  }

  const baseUrl = provider === 'groq' 
    ? '/api/groq/openai/v1/chat/completions' 
    : '/api/openai/v1/chat/completions';

  const systemPrompt = `You are an expert AI code generator. 
YOUR RESPONSE MUST BE A STRICT JSON OBJECT with this exact structure:
{
  "files": { "filename": "content" },
  "explanation": "Markdown text",
  "revisions": "Markdown text"
}

CRITICAL RULES FOR RESPONSE:
1. "explanation": Must be LENGTHY, EXTREMELY DETAILED, and cover step-by-step logic, framework core mechanics used, architecture design overviews, and data-flow explanations comprehensively.
2. "revisions": Must provide detailed refactoring paths, safety tips, best practices, scaling bottlenecks considerations, and alternative libraries/framework routes cycle options.
3. No chat dialog wrapping anywhere.`;

  try {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }
        ],
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    return extractJSON(content);
  } catch (error) {
    console.error('API Call Failed:', error);
    throw error;
  }
}

// Fallback to preserve demo mode when testing without keys
async function mockGenerateCode(query) {
  await new Promise(resolve => setTimeout(resolve, 2000))
  const lowerQuery = query.toLowerCase()

  if (lowerQuery.includes('auth') || lowerQuery.includes('login')) {
    return {
      files: {
        'AuthForm.jsx': `import { useState } from 'react'\nexport default function AuthForm() { ... }`,
        'AuthForm.css': `.auth-container { padding: 2rem; }`
      },
      explanation: "Fallback Demo Mode initialized: Auth component visualizer.",
      revisions: "Toggle keys in sidebar to test live APIs callbacks."
    }
  }

  return {
    files: {
      'Component.jsx': `export default function Component() {\n  return <div>Fallback view</div>\n}`
    },
    explanation: "Fallback Demo Mode initialized.",
    revisions: "Insert Key in Sidebar to access active LLM backends."
  }
}
