const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { HfInference } = require('@huggingface/inference');
const Razorpay = require('razorpay');
const mongoose = require('mongoose');

dotenv.config({ override: true });

// Connect to MongoDB
console.log('MONGO_URI IS:', process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/bookings', bookingRoutes);

const hf = new HfInference(process.env.HF_TOKEN);
// Using Qwen2.5-72B-Instruct as it is free, ungated, and has excellent JSON/instruction support on HF API
const MODEL = 'Qwen/Qwen2.5-72B-Instruct';

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder',
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'EventSphere API is running' });
});

app.post('/api/generate-packages', async (req, res) => {
  try {
    const { name, type, location, guests, budget } = req.body;
    
    const userBudget = parseInt(budget) || 100000;
    const eventType = type || 'Event';

    const prompt = `You are an expert event planner. A user wants to organize a ${eventType} event named '${name}' in ${location} for ${guests} guests. Their target budget is ₹${userBudget}.

Generate exactly 3 event packages (Standard, Premium, Luxury) following these STRICT rules for pricing:
1. Standard Package: The estimated cost MUST be strictly LESS than ₹${userBudget}.
2. Premium Package: The estimated cost MUST be EXACTLY equal to ₹${userBudget}.
3. Luxury Package: The estimated cost MUST be strictly GREATER than ₹${userBudget}.

For each package, provide exactly 10 specific, creative features/services included in the package that fit the event type and location. Be descriptive.

Return ONLY a valid JSON array in this exact format. Do NOT wrap the JSON in markdown formatting (like \`\`\`json). Return the raw JSON string starting with [ and ending with ]:
[
  {
    "id": "standard",
    "name": "Standard Team Combo",
    "provider": "by The Grand Planners",
    "color": "blue",
    "budgetMultiplier": 0.8,
    "estimatedCost": "${Math.floor(userBudget * 0.8).toLocaleString()}",
    "features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5", "feature 6", "feature 7", "feature 8", "feature 9", "feature 10"],
    "contact": { "phone": "+91 98765 11111", "email": "standard@grandplanners.com" }
  },
  {
    "id": "premium",
    "name": "Premium Team Combo",
    "provider": "by Elite Events Co.",
    "color": "brand",
    "isRecommended": true,
    "budgetMultiplier": 1.0,
    "estimatedCost": "${userBudget.toLocaleString()}",
    "features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5", "feature 6", "feature 7", "feature 8", "feature 9", "feature 10"],
    "contact": { "phone": "+91 98765 22222", "email": "hello@eliteevents.com" }
  },
  {
    "id": "luxury",
    "name": "Luxury Team Combo",
    "provider": "by Royal Signatures",
    "color": "purple",
    "budgetMultiplier": 1.5,
    "estimatedCost": "${Math.floor(userBudget * 1.5).toLocaleString()}",
    "features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5", "feature 6", "feature 7", "feature 8", "feature 9", "feature 10"],
    "contact": { "phone": "+91 98765 33333", "email": "vip@royalsignatures.com" }
  }
]
`;

    console.log("Calling Hugging Face Inference API...");
    
    let generatedText = "";
    try {
      const response = await hf.chatCompletion({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 2000,
        temperature: 0.2,
      });
      generatedText = response.choices[0].message.content.trim();
    } catch (hfError) {
      console.error("HF Error:", hfError);
      console.error("HF Error Body:", hfError?.httpResponse?.body);
      throw new Error("Failed to contact Hugging Face API.");
    }
    
    // Clean up potential markdown formatting from LLM response
    if (generatedText.startsWith('```json')) {
      generatedText = generatedText.substring(7);
    }
    if (generatedText.startsWith('```')) {
      generatedText = generatedText.substring(3);
    }
    if (generatedText.endsWith('```')) {
      generatedText = generatedText.substring(0, generatedText.length - 3);
    }
    
    const parsedData = JSON.parse(generatedText.trim());
    
    res.json(parsedData);
  } catch (error) {
    console.error('Error generating packages:', error);
    res.status(500).json({ error: 'Failed to generate packages', details: error.message });
  }
});

app.post('/api/generate-budget', async (req, res) => {
  try {
    const { budget } = req.body;
    const total = parseInt(budget) || 100000;

    const prompt = `You are an expert event planner. A user has a total budget of ₹${total} for their event.
Provide a realistic percentage-based budget breakdown across 5-6 logical categories (e.g. Venue, Catering, Decoration, Photography, Entertainment, Miscellaneous).
Calculate the exact rupee value for each category so that the sum of all values equals EXACTLY ${total}.

Return ONLY a valid JSON array in this exact format (no markdown, no extra text):
[
  { "name": "Venue", "value": 40000 },
  { "name": "Catering", "value": 30000 }
]`;

    let generatedText = "";
    try {
      const response = await hf.chatCompletion({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1000,
        temperature: 0.2,
      });
      generatedText = response.choices[0].message.content.trim();
    } catch (hfError) {
      console.error("HF Error:", hfError);
      console.error("HF Error Body:", hfError?.httpResponse?.body);
      throw new Error("Failed to contact Hugging Face API.");
    }
    
    if (generatedText.startsWith('```json')) generatedText = generatedText.substring(7);
    if (generatedText.startsWith('```')) generatedText = generatedText.substring(3);
    if (generatedText.endsWith('```')) generatedText = generatedText.substring(0, generatedText.length - 3);
    
    let parsedData = JSON.parse(generatedText.trim());
    
    // Safety check to ensure the LLM returned valid data
    if (!Array.isArray(parsedData) || parsedData.length === 0) {
      throw new Error("Invalid format from AI");
    }
    
    res.json(parsedData);
  } catch (error) {
    console.error('Error generating budget:', error);
    res.status(500).json({ error: 'Failed to generate budget', details: error.message });
  }
});

app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency, receipt } = req.body;
    
    // Amount must be in the smallest currency unit (paise for INR). So ₹25 = 2500 paise.
    const options = {
      amount: amount * 100, 
      currency: currency || "INR",
      receipt: receipt || `receipt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);
    
    if (!order) return res.status(500).send("Some error occurred");
    
    res.json(order);
  } catch (error) {
    console.error("Razorpay Error:", error);
    res.status(500).json({ error: "Failed to create Razorpay order", details: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
