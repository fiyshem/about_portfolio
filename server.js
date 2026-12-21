'use strict';

const express = require('express');
const path = require('path');
const { projects, getProjectBySlug } = require('./data/projects');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN'
  });
  next();
});
app.use(express.static(path.join(__dirname, 'public'), {
  // Images and icons rarely change; CSS/JS carry a ?v= query so they can be cached too.
  maxAge: process.env.NODE_ENV === 'production' ? '30d' : 0,
  etag: true
}));

app.locals.site = {
  name: 'Mohammad Umar Faiz',
  shortName: 'Umar Faiz',
  role: 'AI-Assisted Developer',
  email: 'mohammadumarfaiz777@gmail.com',
  phone: '+91 8770250178',
  github: 'https://github.com/fiyshem',
  linkedin: 'https://www.linkedin.com/in/mohammad-umar-faiz-002512428',
  location: 'India'
};

app.get('/', (req, res) => {
  const professional = projects.filter((project) => project.category === 'professional');
  const educational = projects.filter((project) => project.category === 'education');
  res.render('index', {
    title: 'Mohammad Umar Faiz — AI-Assisted Developer',
    description: 'AI-assisted developer using ChatGPT and Claude to help build practical business applications, operational dashboards and connected systems.',
    projects,
    professional,
    educational,
    activePage: 'home'
  });
});

app.get('/projects/:slug', (req, res, next) => {
  const project = getProjectBySlug(req.params.slug);
  if (!project) return next();
  res.render('project', {
    title: `${project.title} — Mohammad Umar Faiz`,
    description: project.summary,
    project,
    related: projects.filter((item) => item.slug !== project.slug).slice(0, 3),
    activePage: 'work'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'umar-faiz-portfolio' });
});

app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page not found — Mohammad Umar Faiz',
    description: 'The page you are looking for could not be found.',
    activePage: ''
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Portfolio running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server.');
  });
}

module.exports = app;
