'use strict';

const fs = require('fs');
const path = require('path');
const { projects } = require('../data/projects');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'server.js', 'index.js', 'package.json', 'views/index.ejs',
  'views/project.ejs', 'views/404.ejs', 'views/partials/header.ejs',
  'views/partials/footer.ejs', 'public/css/style.css', 'public/js/main.js'
];
const problems = [];

for (const relativePath of requiredFiles) {
  if (!fs.existsSync(path.join(root, relativePath))) {
    problems.push(`Missing required file: ${relativePath}`);
  }
}

const slugs = new Set();
for (const project of projects) {
  if (!project.slug || slugs.has(project.slug)) problems.push(`Missing or duplicate project slug: ${project.slug}`);
  slugs.add(project.slug);
  if (!project.title || !project.summary || !project.image) problems.push(`Incomplete project record: ${project.slug || '(unknown)'}`);
  const imagePath = path.join(root, 'public', project.image.replace(/^\//, ''));
  if (!fs.existsSync(imagePath)) problems.push(`Missing image for ${project.slug}: ${project.image}`);
  if (!['professional', 'education'].includes(project.category)) problems.push(`Invalid category for ${project.slug}`);
}

const expectedCounts = {
  professional: projects.filter((project) => project.category === 'professional').length,
  education: projects.filter((project) => project.category === 'education').length
};
if (expectedCounts.professional !== 4) problems.push(`Expected 4 professional case studies, found ${expectedCounts.professional}`);
if (expectedCounts.education !== 4) problems.push(`Expected 4 retained educational atlas projects, found ${expectedCounts.education}`);
const expectedAtlasSlugs = ['mountains-of-the-world-atlas', 'tree-atlas', 'fruit-atlas', 'vegetable-atlas'];
for (const slug of expectedAtlasSlugs) {
  const atlas = projects.find((project) => project.slug === slug);
  if (!atlas) { problems.push(`Missing retained educational atlas: ${slug}`); continue; }
  if (atlas.category !== 'education' || !atlas.liveUrl || !atlas.repoUrl) problems.push(`Incomplete educational atlas links/category: ${slug}`);
}
if (projects.some((project) => project.slug === 'the-world-of-birds')) problems.push('The World of Birds atlas should remain excluded.');

const caseStudyImages = {
  'hatchery-environment-monitoring': '/images/hatchery-dashboard.webp',
  'environmental-controller-monitoring': '/images/controller-dashboard.webp'
};
for (const [slug, expectedImage] of Object.entries(caseStudyImages)) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) problems.push(`Missing required case study: ${slug}`);
  else if (project.image !== expectedImage) problems.push(`Unexpected project image for ${slug}: ${project.image}`);
}

const css = fs.readFileSync(path.join(root, 'public/css/style.css'), 'utf8');
for (const token of ['--graphite:', '--coral:', '--green:', '--yellow:', '.cover {', '.project-card {', '.detail-hero {']) {
  if (!css.includes(token)) problems.push(`Missing design token or layout rule: ${token}`);
}


const headerTemplate = fs.readFileSync(path.join(root, 'views/partials/header.ejs'), 'utf8');
const indexTemplate = fs.readFileSync(path.join(root, 'views/index.ejs'), 'utf8');
const projectTemplate = fs.readFileSync(path.join(root, 'views/project.ejs'), 'utf8');
for (const iconId of ['icon-modbus', 'icon-rs485', 'icon-bluetooth', 'icon-hc05']) {
  if (!headerTemplate.includes(`id="${iconId}"`)) problems.push(`Missing inline SVG symbol: ${iconId}`);
}

if (indexTemplate.includes('Operational figures concealed for privacy')) problems.push('Portfolio still contains an old blurred-dashboard privacy overlay label.');
if (!css.includes('object-fit: contain') || /(?:\.project-image-wrap|\.detail-image-wrap|\.detail-gallery-item)[^{]*\{[^}]*(?:filter|opacity)\s*:/.test(css)) problems.push('Project screenshots are not configured to stay fully visible and sharp.');

// Design-system tokens: one type scale and one spacing scale drive the layout.
for (const token of ['--fs-label:', '--fs-small:', '--fs-body:', '--fs-lead:', '--fs-h1:', '--fs-h2:', '--s-4:', '--section-y:', '--gutter:']) {
  if (!css.includes(token)) problems.push(`Missing type/spacing token: ${token}`);
}
// Accessibility: no text smaller than 10px in the stylesheet, and visible keyboard focus.
for (const match of css.matchAll(/font(?:-size)?:[^;{}]*?(\d+(?:\.\d+)?)px/g)) {
  if (Number(match[1]) < 10) problems.push(`Font size below 10px found: ${match[0]}`);
}
if (!css.includes(':focus-visible')) problems.push('Missing :focus-visible style.');

// Technology logos are self-hosted (no third-party CDN at runtime).
for (const [name, text] of [['index.ejs', indexTemplate], ['project.ejs', projectTemplate]]) {
  if (text.includes('cdn.jsdelivr.net')) problems.push(`${name} still loads logos from a CDN.`);
  for (const match of text.matchAll(/\/icons\/([a-z0-9]+\/[a-z0-9-]+\.svg)/g)) {
    if (!fs.existsSync(path.join(root, 'public/icons', match[1]))) problems.push(`Missing local icon: ${match[1]}`);
  }
}

// Responsive coverage for phone, tablet, laptop and landscape layouts.
for (const breakpoint of ['max-width: 1120px', 'max-width: 980px', 'max-width: 860px', 'max-width: 620px', 'max-width: 390px']) {
  if (!css.includes(`@media (${breakpoint})`)) problems.push(`Missing responsive breakpoint: ${breakpoint}`);
}
for (const selector of ['.primary-nav.is-open', '.detail-gallery-grid', '.project-grid', '.tech-grid', '.detail-content-grid']) {
  if (!css.includes(selector)) problems.push(`Missing responsive layout selector: ${selector}`);
}

const appGalleryExpectations = {
  'poultry-grading-egg-analytics': ['/images/bird-grading-app-weight-capture.jpeg', '/images/bird-grading-app-setup.jpeg'],
  'bag-weight-monitoring': ['/images/bag-weight-app-dashboard.jpeg', '/images/bag-weight-app-weighing.jpeg']
};
for (const [slug, expectedImages] of Object.entries(appGalleryExpectations)) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) { problems.push(`Missing app gallery project: ${slug}`); continue; }
  if (!Array.isArray(project.gallery) || project.gallery.length < 2) problems.push(`Expected two app screenshots for ${slug}`);
  for (const expectedImage of expectedImages) {
    const assetPath = path.join(root, 'public', expectedImage.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) problems.push(`Missing app screenshot asset: ${expectedImage}`);
    if (!project.gallery?.some((item) => item.image === expectedImage)) problems.push(`App screenshot not assigned to ${slug}: ${expectedImage}`);
  }
}
if (!projectTemplate.includes('detail-gallery-grid') || !projectTemplate.includes('gallery-screen-label')) problems.push('Project detail template is missing the labelled screenshot gallery.');
for (const project of projects) {
  for (const [index, image] of (project.gallery || []).entries()) {
    if (!image.image || !image.alt) problems.push(`Incomplete gallery image ${index + 1} for ${project.slug}`);
    else {
      const galleryImagePath = path.join(root, 'public', image.image.replace(/^\//, ''));
      if (!fs.existsSync(galleryImagePath)) problems.push(`Missing gallery image for ${project.slug}: ${image.image}`);
    }
    if (!['portrait', 'landscape'].includes(image.orientation)) {
      problems.push(`Gallery image orientation must be explicit for ${project.slug}: ${image.image || '(unknown image)'}`);
    }
  }
}
if (!projectTemplate.includes('detail-gallery-grid--single') || !projectTemplate.includes('gallery-image--<%= image.orientation')) {
  problems.push('Project galleries are missing responsive single-image/orientation handling.');
}
if (!css.includes('.gallery-image--portrait') || !css.includes('.gallery-image--landscape') || !css.includes('height: auto')) {
  problems.push('Project gallery images are not using intrinsic, aspect-ratio-preserving sizing.');
}
if (/\.detail-gallery-item img\s*\{[^}]*height:\s*\d+px/s.test(css)) {
  problems.push('Project gallery CSS still contains a fixed pixel image height.');
}

if (problems.length) {
  console.error('\nPortfolio checks failed:');
  problems.forEach((problem) => console.error(`  - ${problem}`));
  process.exitCode = 1;
} else {
  console.log('Portfolio checks passed.');
  console.log(`  ${projects.length} project records (${expectedCounts.professional} professional systems, ${expectedCounts.education} educational atlases).`);
  console.log('  Required templates, scripts and local image assets are present.');
  console.log('  Poultry, hatchery and controller screenshots are assigned to their matching case studies.');
  console.log('  Mountain, tree, fruit and vegetable atlas records are present; World of Birds is excluded.');
  console.log('  Figma-inspired graphite, white, coral, green and yellow design tokens are present.');
  console.log('  Modbus RTU, RS-485, Bluetooth SPP and HC-05 use inline SVG icons.');
  console.log('  Dashboard screenshots are crisp, unobstructed and fully framed.');
  console.log('  Poultry Grading and Bag Weighing each include their two matching mobile app screenshots.');
  console.log('  All project gallery assets are present and render using their natural image proportions.');
  console.log('  Single landscape galleries span the content width; portrait app captures stay centred and readable.');
  console.log('  Responsive breakpoints cover compact phones, mobile, tablets, laptops and phone landscape.');
}
