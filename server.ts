import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize GoogleGenAI client (Server-Side only)
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: !!ai,
  });
});

// Endpoint 1: Structured Paleontological Dinosaur Data with Fossil Sites
app.post('/api/dinosaur-data', async (req, res) => {
  try {
    const { taxaName } = req.body;
    if (!taxaName || typeof taxaName !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid taxaName parameter' });
    }

    if (!ai) {
      return res.status(503).json({ 
        error: 'Gemini API is not configured on server (missing GEMINI_API_KEY)',
        fallback: true 
      });
    }

    const dinosaurSchema = {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: 'Scientific binominal or genus name' },
        commonName: { type: Type.STRING, description: 'Common nickname / title' },
        clade: { type: Type.STRING, description: 'Phylogenetic clade' },
        subfamily: { type: Type.STRING, description: 'Subfamily or family' },
        summary: { type: Type.STRING, description: 'Detailed paleontological overview' },
        metadata: {
          type: Type.OBJECT,
          properties: {
            diet: { type: Type.STRING, description: 'Carnivore, Herbivore, or Omnivore' },
            threatScore: { type: Type.NUMBER, description: 'Threat rating 1-10' },
            integument: { type: Type.STRING, description: 'Skin, scales, or plumage description' },
            osteologicalCompleteness: { type: Type.STRING, description: 'Percentage or known completeness' },
            packBehavior: { type: Type.STRING, description: 'Social behavior description' },
            flight: { type: Type.BOOLEAN, description: 'Whether the animal is flight-capable' },
            era: { type: Type.STRING, description: 'Mesozoic era' },
            period: { type: Type.STRING, description: 'Geological period' },
            ageRange: { type: Type.STRING, description: 'Age in Ma' },
            climate: { type: Type.STRING, description: 'Paleoclimate environment' },
          },
          required: ['diet', 'threatScore', 'integument', 'osteologicalCompleteness', 'packBehavior', 'flight', 'era', 'period', 'ageRange', 'climate'],
        },
        sites: {
          type: Type.ARRAY,
          description: 'List of at least 5 authentic fossil sites with genuine coordinates',
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              formation: { type: Type.STRING },
              country: { type: Type.STRING },
              lat: { type: Type.NUMBER },
              lng: { type: Type.NUMBER },
              specimenCount: { type: Type.NUMBER },
              geologicalContext: {
                type: Type.OBJECT,
                properties: {
                  era: { type: Type.STRING },
                  period: { type: Type.STRING },
                  climate: { type: Type.STRING },
                  age: { type: Type.STRING },
                  stratumIndex: { type: Type.STRING },
                  climateVector: { type: Type.STRING },
                },
                required: ['era', 'period', 'climate', 'age', 'stratumIndex', 'climateVector'],
              },
              inventory: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    specimenCode: { type: Type.STRING },
                    specimenName: { type: Type.STRING },
                    category: { type: Type.STRING },
                    year: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                  },
                  required: ['specimenCode', 'specimenName', 'category', 'year', 'description'],
                },
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  length: { type: Type.STRING },
                  weightClass: { type: Type.STRING },
                  biteForce: { type: Type.STRING },
                  osteologicalCompleteness: { type: Type.NUMBER },
                  diet: { type: Type.STRING },
                  threatScore: { type: Type.NUMBER },
                },
                required: ['length', 'weightClass', 'biteForce', 'osteologicalCompleteness', 'diet', 'threatScore'],
              },
            },
            required: ['id', 'name', 'formation', 'country', 'lat', 'lng', 'specimenCount', 'geologicalContext', 'inventory', 'stats'],
          },
        },
      },
      required: ['name', 'commonName', 'clade', 'subfamily', 'summary', 'metadata', 'sites'],
    };

    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Provide complete, factually authentic paleontological field survey records and global fossil distribution sites for the dinosaur: ${taxaName}. Return at least 5 verified fossil locations with exact latitudes and longitudes, geological stratum details, recovered specimen catalog, and biometric statistics.`,
        config: {
          systemInstruction: 'You are a principal paleontologist and field survey cartographer. Generate precise, authentic scientific fossil discovery coordinates, stratigraphy, specimen catalogs, and morphological metrics.',
          responseMimeType: 'application/json',
          responseSchema: dinosaurSchema,
        },
      });
    } catch (primaryErr) {
      console.warn('gemini-3.8-flash call failed, trying gemini-flash-latest:', primaryErr);
      response = await ai.models.generateContent({
        model: 'gemini-flash-latest',
        contents: `Provide complete, factually authentic paleontological field survey records and global fossil distribution sites for the dinosaur: ${taxaName}.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: dinosaurSchema,
        },
      });
    }

    const text = response.text;
    if (!text) {
      throw new Error('Empty response received from Gemini');
    }

    const parsedData = JSON.parse(text);
    return res.json(parsedData);
  } catch (err: unknown) {
    console.error('Error generating dinosaur data via Gemini:', err);
    return res.status(500).json({ 
      error: err instanceof Error ? err.message : 'Failed to generate dinosaur data',
      fallback: true
    });
  }
});

// Endpoint 2: Scientific Reconstruction Blueprint Image
app.post('/api/taxa-blueprint', async (req, res) => {
  try {
    const { taxaName } = req.body;
    if (!taxaName || typeof taxaName !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid taxaName parameter' });
    }

    if (!ai) {
      return res.status(503).json({ 
        error: 'Gemini API is not configured on server (missing GEMINI_API_KEY)',
        fallback: true 
      });
    }

    const imagePrompt = `A highly accurate, scientifically-detailed photorealistic depiction of a single ${taxaName}, shown in full-body profile. The dinosaur exhibits realistic, anatomically correct skin textures, scales, and natural organic colorations based on modern paleontological reconstructions. Set against a completely plain, solid white #ffffff background with no textures, shadows, or environment. No text, labels, or scale figures.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-image',
      contents: {
        parts: [{ text: imagePrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: '1:1',
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType || 'image/png';
        const imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        return res.json({ imageUrl, taxaName });
      }
    }

    return res.status(502).json({ error: 'No image was returned from Gemini image model', fallback: true });
  } catch (err: unknown) {
    console.error('Error generating taxa blueprint via Gemini:', err);
    return res.status(500).json({ 
      error: err instanceof Error ? err.message : 'Failed to generate taxa blueprint',
      fallback: true
    });
  }
});

// Endpoint 3: Real-World Museum & Fossil Site Discovery via Gemini Google Maps Grounding
app.post('/api/maps-grounding', async (req, res) => {
  try {
    const { query, latitude, longitude } = req.body ?? {};
    if (!query || typeof query !== 'string' || !query.trim() || query.trim().length > 400) {
      return res.status(400).json({ error: 'Missing or invalid query parameter (1-400 characters).' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'Gemini API is not configured on server (missing GEMINI_API_KEY)',
      });
    }

    const hasLat = typeof latitude === 'number' && Number.isFinite(latitude) && latitude >= -90 && latitude <= 90;
    const hasLng = typeof longitude === 'number' && Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
    const hasCoords = hasLat && hasLng;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: query.trim(),
      config: {
        tools: [{ googleMaps: {} }],
        ...(hasCoords
          ? {
              toolConfig: {
                retrievalConfig: {
                  latLng: {
                    latitude,
                    longitude,
                  },
                },
              },
            }
          : {}),
      },
    });

    const rawChunks = (response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? []) as Array<{
      maps?: {
        uri?: string;
        title?: string;
        placeId?: string;
        placeAnswerSources?: {
          reviewSnippets?: Array<{
            text?: string;
            googleMapsUri?: string;
            authorAttribution?: { displayName?: string };
          }>;
        };
      };
    }>;

    const seenUris = new Set<string>();
    const groundingPlaces = rawChunks
      .filter((chunk) => Boolean(chunk?.maps?.uri))
      .map((chunk) => {
        const uri = String(chunk.maps!.uri);
        const title = String(chunk.maps?.title || 'Google Maps Place');
        const placeId = chunk.maps?.placeId ? String(chunk.maps.placeId) : undefined;
        const reviewSnippets = Array.isArray(chunk.maps?.placeAnswerSources?.reviewSnippets)
          ? chunk.maps!.placeAnswerSources!.reviewSnippets
              .slice(0, 3)
              .map((snippet) => ({
                author: snippet?.authorAttribution?.displayName
                  ? String(snippet.authorAttribution.displayName)
                  : undefined,
                text: snippet?.text ? String(snippet.text) : '',
                uri: snippet?.googleMapsUri ? String(snippet.googleMapsUri) : undefined,
              }))
              .filter((s) => s.text.length > 0)
          : [];
        return { title, uri, placeId, reviewSnippets };
      })
      .filter((place) => {
        if (seenUris.has(place.uri)) return false;
        seenUris.add(place.uri);
        return true;
      });

    return res.json({
      answerMarkdown: response.text || '',
      groundingPlaces,
    });
  } catch (err: unknown) {
    console.error('Error querying Gemini Google Maps grounding:', err);
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to query Google Maps grounding',
    });
  }
});

// Setup Vite middleware / Static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
