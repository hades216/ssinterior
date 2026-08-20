import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini API client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    brand: 'SS Interior / SHARIF SON’S INTERIOR Pvt (Ltd)',
    locations: ['FAZAL E HAQ ROAD, BLUE AREA, ISLAMABAD', 'ISLAM GHAR PLAZA, PAKISTAN TOWN, ISLAMABAD'],
    timestamp: new Date().toISOString(),
  });
});

// AI Interior Design Concept Consultant endpoint
app.post('/api/ai-consultant', async (req, res) => {
  try {
    const {
      roomType = 'Living Room',
      dimensions = '14x20 ft',
      aestheticStyle = 'Warm Luxury Minimalist',
      budgetTier = 'Premium Luxury',
      specificNeeds = 'False ceiling with cove lighting and fluted wall paneling',
      islamabadLocation = 'Islamabad (Blue Area / Sector F-7)',
    } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // High quality fallback if API key is not yet set
      return res.json({
        conceptTitle: `Bespoke ${aestheticStyle} ${roomType} Concept`,
        executiveSummary: `Tailored for contemporary Islamabad residences, this concept harmonizes warm neutral travertine palettes with architectural fluted woodwork and ambient cove illumination, engineered by Sharif Son’s Interior.`,
        recommendedServices: [
          {
            serviceName: 'False Ceilings',
            application: 'Multi-tiered gypsum board with concealed 3000K warm LED cove troughs and trimless magnetic tracks.',
            benefit: 'Expands perceived vertical volume and eliminates direct glare.',
          },
          {
            serviceName: 'Wall Paneling',
            application: 'Vertical fluted acoustic smoked oak slats along the primary feature wall with recessed shadow gaps.',
            benefit: 'Elevates acoustic warmth while adding rich tactile depth.',
          },
          {
            serviceName: 'Wooden / Vinyl Floor',
            application: '100% waterproof SPC herringbone parquet in natural European oak finish.',
            benefit: 'High scratch resistance, quiet underfoot acoustics, and waterproof longevity.',
          },
          {
            serviceName: 'Window Blinds',
            application: 'Motorized dual-action zebra shades with automated daylight regulation.',
            benefit: 'Protects furniture from harsh Islamabad UV rays while maintaining mountain views.',
          },
          {
            serviceName: 'Paint Work',
            application: 'Italian Venetian stucco accent finish paired with ultra-matte velvet emulsion on perimeter walls.',
            benefit: 'Velvety light-refracting texture that resists moisture and scuffs.',
          }
        ],
        palette: [
          { name: 'Alabaster Silk', hex: '#FAF9F6', role: 'Primary Wall & Ceiling Canvas' },
          { name: 'Warm Travertine', hex: '#E6DED3', role: 'Secondary Surface & Stone Trims' },
          { name: 'Champagne Bronze', hex: '#C5A880', role: 'Hardware, Trims & Metallic Accents' },
          { name: 'Smoked Walnut', hex: '#3E342B', role: 'Feature Paneling & Millwork' },
          { name: 'Deep Charcoal', hex: '#1C1C1C', role: 'Shadow Gaps & Track Lighting' },
        ],
        lightingStrategy: 'Tri-layer lighting: Concealed 3000K LED cove ribbon for diffused ambient glow, dimmable magnetic spotlights (CRI 95+) for artwork, and low-level step/plinth lighting.',
        materialRecommendations: [
          'Knauf High-Density Gypsum Boards with moisture barrier',
          'FSC-Certified natural wood veneer on acoustic PET felt',
          'Virgin Stone Plastic Composite (SPC) click-lock planks',
          'Zero-VOC low-odor washable luxury emulsions'
        ],
        estimatedTimelineWeeks: '3 to 5 weeks for turnkey fabrication and on-site fit-out in Islamabad.',
      });
    }

    const prompt = `You are the Principal Interior Architect at SS Interior / SHARIF SON’S INTERIOR Pvt (Ltd), premier interior design and fit-out firm with flagship studios on FAZAL E HAQ ROAD, BLUE AREA, ISLAMABAD and ISLAM GHAR PLAZA, PAKISTAN TOWN, ISLAMABAD. Tagline: "DESIGNING SPACES, DEFINING LIFESTYLES. We Design. We Execute. You Enjoy."

Client Brief:
- Room Type: ${roomType}
- Dimensions: ${dimensions}
- Aesthetic Style: ${aestheticStyle}
- Budget Tier: ${budgetTier}
- Specific Requirements: ${specificNeeds}
- Location: ${islamabadLocation}

Our 8 core specialized services in Islamabad are:
1. Interior Design
2. Window Blinds
3. False Ceilings
4. Wall Paneling
5. Wooden / Vinyl Floor
6. Partitions
7. Paint Work
8. Waterproofing Solutions

Provide a tailored, professional interior architectural proposal in JSON format utilizing our exact services.`;

    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        systemInstruction: `You are the lead architect for SHARIF SON’S INTERIOR Pvt (Ltd) in Islamabad. Always provide tailored design concepts adhering strictly to SS Interior's 8 core services.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conceptTitle: { type: Type.STRING },
            executiveSummary: { type: Type.STRING },
            recommendedServices: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  serviceName: { type: Type.STRING },
                  application: { type: Type.STRING },
                  benefit: { type: Type.STRING },
                },
                required: ['serviceName', 'application', 'benefit'],
              },
            },
            palette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  hex: { type: Type.STRING },
                  role: { type: Type.STRING },
                },
                required: ['name', 'hex', 'role'],
              },
            },
            lightingStrategy: { type: Type.STRING },
            materialRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            estimatedTimelineWeeks: { type: Type.STRING },
          },
          required: [
            'conceptTitle',
            'executiveSummary',
            'recommendedServices',
            'palette',
            'lightingStrategy',
            'materialRecommendations',
            'estimatedTimelineWeeks',
          ],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return res.json(result);
  } catch (error) {
    console.error('Error generating AI consultation:', error);
    return res.status(500).json({
      error: 'Failed to generate design consultation',
      fallback: true,
    });
  }
});

// Start server with Vite middleware in dev or static serving in prod
async function start() {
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
    console.log(`SS Interior Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
