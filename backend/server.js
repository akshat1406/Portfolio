require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Serve static files from public folder
app.use('/static', express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Contact info API
app.get('/api/contact', (req, res) => {
  res.json({
    name: 'Akshat Ojas Shah',
    email: process.env.CONTACT_EMAIL || 'akshatshah504@gmail.com',
    phone: process.env.CONTACT_PHONE || '+91 9804223560',
    location: 'Kolkata, West Bengal, India',
    timezone: 'Asia/Kolkata',
    socials: {
      linkedin: process.env.LINKEDIN_URL || 'https://www.linkedin.com/in/akshat-ojas-shah/',
      email: 'akshatshah504@gmail.com'
    }
  });
});

// CV Download endpoint
app.get('/api/cv/download', (req, res) => {
  // Look for Akshat's updated CV
  let cvPath = path.join(__dirname, 'UPDATED CV_2026.pdf');
  if (!fs.existsSync(cvPath)) {
    cvPath = path.join(__dirname, 'UPDATED CV_2026.pdf');
  }
  if (fs.existsSync(cvPath)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Akshat_Ojas_Shah_CV.pdf"');
    res.sendFile(cvPath);
  } else {
    res.status(404).json({ error: 'CV not found' });
  }
});

// CV View endpoint (inline)
app.get('/api/cv/view', (req, res) => {
  let cvPath = path.join(__dirname, 'UPDATED CV_2026.pdf');
  if (!fs.existsSync(cvPath)) {
    cvPath = path.join(__dirname, 'UPDATED CV_2026.pdf');
  }
  if (fs.existsSync(cvPath)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="Akshat_Ojas_Shah_CV.pdf"');
    res.sendFile(cvPath);
  } else {
    res.status(404).json({ error: 'CV not found' });
  }
});

// Experience/Ventures API
app.get('/api/projects', (req, res) => {
  res.json([
    {
      id: 'global-getaways',
      title: 'Global Getaways — Travel Agency',
      category: 'Entrepreneurship · Operations',
      year: '2023–2025',
      description: 'Founded and operated a travel agency with 30–40 customers and 80–90% repeat customer rate. Ran a near-zero fixed cost model, maximising net margins. Introduced a 15-day credit system and built 7–8 B2B vendor partnerships.',
      tags: ['Entrepreneurship', 'Business Development', 'B2B Partnerships', 'Pricing Strategy', 'Operations'],
      employer: 'Founder',
      featured: true
    },
    {
      id: 'shah-impex',
      title: 'Shah Impex',
      category: 'Operations Management · Logistics',
      year: '2025–2026',
      description: 'Management Trainee overseeing warehouse operations dispatching 200 cartons/truck across 2–3 weekly deliveries. Coordinated with 3–4 suppliers, implemented FIFO dispatch, and supervised 15–20 workers.',
      tags: ['Operations Management', 'Logistics', 'Vendor Coordination', 'Workforce Supervision'],
      employer: 'Management Trainee',
      featured: true
    },
    {
      id: 'aparna-agency',
      title: 'Aparna Agency Pvt. Ltd.',
      category: 'Business Development · Retail',
      year: '2023–2024',
      description: 'Business Development Intern who added 30 new shops to the customer base, transitioned retail outlets to QR payments improving efficiency by 20%, and tracked 5–6 priority SKUs daily.',
      tags: ['Business Development', 'Market Research', 'Operations', 'Retail'],
      employer: 'Business Development Intern',
      featured: true
    }
  ]);
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

// Serve React frontend in production
if (process.env.NODE_ENV === 'production') {
  const frontendBuild = path.join(__dirname, '..', 'frontend', 'dist');
  if (fs.existsSync(frontendBuild)) {
    app.use(express.static(frontendBuild));
    app.get('*', (req, res) => {
      res.sendFile(path.join(frontendBuild, 'index.html'));
    });
  }
}

app.listen(PORT, () => {
  console.log(`\n  ✦ Akshat Ojas Shah — Portfolio Backend`);
  console.log(`  ✦ Server running at http://localhost:${PORT}`);
  console.log(`  ✦ CV endpoint: http://localhost:${PORT}/api/cv/download`);
  console.log(`  ✦ Environment: ${process.env.NODE_ENV || 'development'}\n`);
});
