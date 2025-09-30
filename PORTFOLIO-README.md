# Next.js Portfolio Website

A modern, responsive portfolio website built with Next.js 15, TypeScript, and CSS Modules.

## 🚀 Features

- **Page-based Routing**: File-based routing with Next.js App Router
- **Responsive Design**: Mobile-first design that works on all devices
- **CSS Modules**: Scoped styling for components
- **Image Optimization**: Next.js Image component for optimized images
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **TypeScript**: Type-safe code for better development experience
- **Modern UI**: Beautiful gradient designs and smooth animations

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Home page
│   ├── page.module.css     # Home page styles
│   ├── about/
│   │   ├── page.tsx        # About page
│   │   └── about.module.css
│   ├── projects/
│   │   ├── page.tsx        # Projects page
│   │   └── projects.module.css
│   └── contact/
│       ├── page.tsx        # Contact page
│       └── contact.module.css
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Navbar.module.css
│   ├── Footer.tsx          # Footer component
│   ├── Footer.module.css
│   ├── ProjectCard.tsx     # Project card component
│   └── ProjectCard.module.css
└── public/                 # Static assets (images)
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### 1. Update Personal Information

**Home Page** (`app/page.tsx`):
- Change "Your Name" to your actual name
- Update the hero description
- Modify skills in the skills section

**About Page** (`app/about/page.tsx`):
- Update your bio and journey
- Modify the statistics (projects, years, clients)
- Add your personal story

**Contact Page** (`app/contact/page.tsx`):
- Update email, phone, and location
- Add your social media links
- Configure form submission (currently simulated)

### 2. Add Your Images

Replace placeholder images with your own:

1. Add images to the `public` folder:
   - `profile.jpg` (400x400px) - Your profile picture
   - `about-image.jpg` (500x600px) - About page image
   - `project1.jpg` through `project6.jpg` (800x500px) - Project screenshots

2. Update image paths in the code:
   - Home page: `app/page.tsx` (line ~30)
   - About page: `app/about/page.tsx` (line ~15)
   - Projects page: `app/projects/page.tsx` (lines 8-58)

3. Update `next.config.ts` if using local images:
```typescript
const nextConfig: NextConfig = {
  images: {
    // Remove remotePatterns if using local images only
  },
};
```

### 3. Update Projects

Edit `app/projects/page.tsx` to add your actual projects:

```typescript
const projects = [
  {
    title: "Your Project Name",
    description: "Project description",
    image: "/your-project-image.jpg",
    technologies: ["Tech1", "Tech2", "Tech3"],
    liveUrl: "https://your-live-site.com",
    githubUrl: "https://github.com/yourusername/project",
  },
  // Add more projects...
];
```

### 4. Customize Colors

The portfolio uses a purple gradient theme. To change colors, update the CSS files:

**Primary Gradient**: `#667eea` to `#764ba2`

Find and replace in all `.module.css` files:
- `#667eea` - Primary color
- `#764ba2` - Secondary color

### 5. Update Metadata

Edit `app/layout.tsx` to update SEO information:

```typescript
export const metadata: Metadata = {
  title: "Your Name - Web Developer",
  description: "Your custom description",
};
```

## 📄 Pages Overview

### Home Page (`/`)
- Hero section with profile image
- Skills showcase
- Call-to-action section

### About Page (`/about`)
- Personal bio and journey
- Skills and expertise
- Statistics and achievements

### Projects Page (`/projects`)
- Grid of project cards
- Project details with technologies
- Links to live demos and GitHub repos

### Contact Page (`/contact`)
- Contact information
- Contact form (ready for backend integration)
- Social media links

## 🔧 Form Integration

The contact form currently simulates submission. To integrate with a backend:

1. **Using Email Service** (e.g., EmailJS, SendGrid):
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // Add your email service integration here
};
```

2. **Using API Route**:
Create `app/api/contact/route.ts`:
```typescript
export async function POST(request: Request) {
  const data = await request.json();
  // Process form data
  return Response.json({ success: true });
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `out` folder to Netlify

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Next.js:
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting by Next.js
- **CSS Modules**: Scoped styles with no conflicts
- **Fast Refresh**: Instant feedback during development

## 🐛 Troubleshooting

**Images not loading?**
- Check that images are in the `public` folder
- Verify image paths are correct
- For external images, update `next.config.ts`

**Styles not applying?**
- Ensure CSS module files have `.module.css` extension
- Check import statements in component files

**Build errors?**
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors with `npm run build`

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [CSS Modules](https://github.com/css-modules/css-modules)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

Built with ❤️ using Next.js

