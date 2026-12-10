# PrepareKora Workspace

An offline-first educational content authoring tool for creating professional MCQ question posters in English and Assamese.

## Features

- MCQ text parsing
- Structured question poster generation
- English and Assamese text support
- Multiple aspect ratio options
- Custom typography and layout settings
- Automatic Assamese font handling
- QR code integration
- Live poster preview
- PNG image export
- Workspace PIN gate
- Configurable workspace settings

## Technology Stack

- HTML5
- CSS3
- JavaScript
- html2canvas
- QR code integration
- Jyotirupa Assamese font
- Browser Local Storage
- Session Storage

## Architecture

**Frontend:** HTML, CSS and JavaScript.

**Storage:** Browser-based local and session storage.

**Rendering:** HTML-based poster preview and image export.

**Access Interface:** Client-side workspace PIN gate.

Note: The workspace PIN is checked in browser-side JavaScript and is not server-side authentication.

## Project Structure

- `index.html` – Main workspace interface
- `css/` – Application styles
- `js/app.js` – Application initialization
- `js/gate.js` – Workspace access interface
- `js/workspace.js` – Poster creation and workspace logic
- `js/export.js` – Export functionality
- `js/store.js` – Local storage management
- `fonts/` – Typography assets

## Project Purpose

Created to make educational content creation easier by converting structured MCQ content into visually organised question posters.

## Developer

Yadav Subba

GitHub: https://github.com/yadavwebtechnologies-softwares

## Application Screenshots

### Introduction
![Introduction](screenshots/intro.png)

### Workspace Access
![PIN Gate](screenshots/pin-gate.png)

### Question Creation
![Create Workspace](screenshots/create-workspace.png)

### Generated Poster Preview
![Poster Preview](screenshots/poster-preview.png)
