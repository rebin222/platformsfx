const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const CONTACT_LOG = path.join(DATA_DIR, 'contact-submissions.ndjson');

app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false }));

// Serve static files from the current directory.
app.use(express.static(__dirname));

app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'images', 'valutfx_logo.png'));
});

function sanitizeField(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function sanitizeMessage(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\r\n/g, '\n').slice(0, maxLength);
}

function validateContactSubmission(body) {
  const submission = {
    name: sanitizeField(body.name, 120),
    email: sanitizeField(body.email, 160),
    interest: sanitizeField(body.interest, 80),
    message: sanitizeMessage(body.message, 2000),
  };

  if (!submission.name) return { error: 'Please enter your name.' };
  if (!submission.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!submission.interest) return { error: 'Please choose a service.' };
  if (!submission.message) return { error: 'Please tell us about your project.' };

  return { submission };
}

app.post('/api/contact', async (req, res) => {
  const { submission, error } = validateContactSubmission(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const record = {
    ...submission,
    submittedAt: new Date().toISOString(),
    ip: req.ip,
    userAgent: req.get('user-agent') || '',
  };

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(CONTACT_LOG, `${JSON.stringify(record)}\n`, 'utf8');
    return res.status(201).json({
      message: 'Thanks. Your message was received and logged for follow-up.',
    });
  } catch (writeError) {
    console.error('Failed to persist contact submission', writeError);
    return res.status(500).json({
      error: 'The message could not be saved. Please try again in a moment.',
    });
  }
});

// Serve the SPA shell for browser routes and return 404 for missing files.
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found.' });
  }

  if (path.extname(req.path)) {
    return res.status(404).type('text/plain').send('Not found');
  }

  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
