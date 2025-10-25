# Gignut Privacy Policy - React.js Version

This is a React.js conversion of the Gignut Privacy Policy website originally built with Webflow.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Scrolling**: Smooth scroll navigation between sections
- **Sticky Navigation**: Side navigation that highlights the current section
- **Modern React**: Built with React 18 and modern JavaScript features
- **Component-Based Architecture**: Modular components for easy maintenance

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

To create a production build:

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── PrivacyPolicy.js          # Main privacy policy component
│   ├── Navigation.js             # Sticky navigation component
│   ├── PrivacyContent.js          # Content wrapper component
│   └── sections/                  # Individual privacy policy sections
│       ├── Introduction.js
│       ├── Scope.js
│       ├── InformationWeCollect.js
│       └── ... (other sections)
├── assets/                        # Images and static assets
├── App.js                         # Main app component
├── App.css                        # App styles
├── index.js                       # React entry point
└── index.css                      # Global styles
```

## Key Features Converted

### From Webflow to React:

1. **HTML Structure** → React Components
2. **CSS Styles** → CSS Modules with responsive design
3. **JavaScript Functionality** → React Hooks (useState, useEffect)
4. **Smooth Scrolling** → React scroll event handlers
5. **Responsive Navigation** → React state management
6. **Image Assets** → React import statements

### Responsive Breakpoints:

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: 767px and below
- Small Mobile: 479px and below

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

The app can be deployed to any static hosting service such as:

- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Firebase Hosting

Simply run `npm run build` and upload the contents of the `build` folder to your hosting service.

## Original Webflow Features Preserved

- All content and text preserved exactly
- Visual design and layout maintained
- Responsive behavior replicated
- Smooth scrolling navigation
- Data table functionality
- Icon integration
- Typography and spacing

## Development

The project uses Create React App, so all standard CRA commands work:

- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (not recommended)

## License

This project maintains the same licensing as the original Gignut Privacy Policy.
