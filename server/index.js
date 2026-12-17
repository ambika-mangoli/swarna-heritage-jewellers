require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is missing in .env');
  process.exit(1);
}

// 1. Security headers & strict CORS
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10kb' })); // Prevent oversized payloads

// Temporary in-memory user store (replace with Supabase/DB in production)
const users = [];

// 2. Rate Limiters (Stop spam signups, brute-force logins & AI abuse)
const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // max 5 signups per IP per hour
  message: { error: 'Too many signup attempts. Please try again in an hour.' }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // max 10 login attempts per IP per 15 min
  message: { error: 'Too many login attempts. Please try again later.' }
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 15, // max 15 chat messages per IP per minute
  message: { error: 'Too many chat messages. Please slow down.' }
});

// 3. Server-Side Validation Schemas (Zod)
const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(60),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must include an uppercase letter')
    .regex(/[0-9]/, 'Password must include a number')
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

const chatSchema = z.object({
  systemInstruction: z.string().max(4000).optional(),
  contents: z.array(z.any()).min(1, 'Conversation cannot be empty').max(40)
});

// 4. Authentication & Authorization Middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
    }
    next();
  };
}

// --- Routes ---

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Signup Route (rate limited + validated + hashed password)
app.post('/api/signup', signupLimiter, async (req, res) => {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }

    const { name, email, password } = parsed.data;
    const normalizedEmail = email.toLowerCase();

    if (users.find(u => u.email === normalizedEmail)) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = {
      id: Date.now().toString(),
      name,
      email: normalizedEmail,
      passwordHash,
      role: 'user' // Default role; never let client set 'admin'
    };
    users.push(newUser);

    return res.status(201).json({
      message: 'Account created securely',
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
});

// Login Route (rate limited + validated + bcrypt compare + JWT)
app.post('/api/login', loginLimiter, async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }

    const { email, password } = parsed.data;
    const user = users.find(u => u.email === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
});

// AI Stylist Chat Proxy Route (rate limited + validated + hides GEMINI_API_KEY)
app.post('/api/chat', chatLimiter, async (req, res) => {
  try {
    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'AI service not configured' });
    }

    const models = ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];
    let lastError = 'AI service returned an error';

    for (const model of models) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...(parsed.data.systemInstruction
                ? { systemInstruction: { parts: [{ text: parsed.data.systemInstruction }] } }
                : {}),
              contents: parsed.data.contents,
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1024
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (reply) {
            return res.json({ reply });
          }
        } else {
          lastError = `HTTP ${response.status}`;
        }
      }
    }

    return res.status(502).json({ error: lastError });
  } catch {
    return res.status(500).json({ error: 'Failed to contact AI stylist' });
  }
});

// Protected Route (requires login)
app.get('/api/profile', authenticate, (req, res) => {
  res.json({ message: 'Authenticated profile data', user: req.user });
});

// Admin-Only Route (requires login + admin role)
app.get('/api/admin', authenticate, requireRole('admin'), (req, res) => {
  res.json({ message: 'Welcome, admin' });
});

app.listen(PORT, () => {
  console.log(`Secure server running on http://localhost:${PORT}`);
});
