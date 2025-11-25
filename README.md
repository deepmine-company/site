# DeepMine - AI-Powered Mining Solutions

A modern, deadpan-serious company website for DeepMine, a fictional startup that leverages cutting-edge AI to mine rare earth minerals at unprecedented depths in Greenland.

## Tagline
**"How deep is your mine?"**

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Upload your logo:
   - Place your `logo.png` file in the `/public` directory
   - Recommended size: 120px height for best display

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features

- **Scroll-reveal hero animation**: The tagline "How deep is your mine?" reveals as you scroll
- **Multi-page navigation**: Home and Team pages
- **Responsive design**: Works on desktop, tablet, and mobile
- **Modern tech stack**: Built with Next.js 14, React 19
- **Deadpan humor**: Completely serious-looking website about using AI for mining

## Project Structure

```
site/
├── app/
│   ├── layout.js          # Root layout with navigation
│   ├── page.js            # Homepage with hero, mission, and backstory
│   ├── globals.css        # Global styles
│   └── team/
│       └── page.js        # Team page
├── public/
│   └── logo.png           # Company logo
└── package.json
```

## Deployment

### Cloudflare Pages

This site is configured for static export and ready to deploy on Cloudflare Pages:

1. Go to Cloudflare Dashboard → **Workers & Pages** → **Create Application** → **Pages**
2. Connect to Git and select this repository
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Deploy command**: (leave blank)
4. Deploy!

### Building for Production Locally

```bash
npm run build
npm start
```

## Color Scheme

- Primary Blue: #2c5aa0
- Dark Blue: #1a3a6b
- Grey tones: #2d3748, #4a5568, #718096
- White: #ffffff
- Off-white backgrounds: #f7fafc

## Customization

To customize the content:
- Edit team members in `/app/team/page.js`
- Update mission statement and backstory in `/app/page.js`
- Modify colors in `/app/globals.css` (CSS variables at the top)

---

© 2024 DeepMine Technologies. All rights reserved.
