# Personal Portfolio Website

A beautiful, modern portfolio website built with Next.js, React, and Tailwind CSS featuring a matcha green color scheme.

## 🎨 Features

- **Responsive Design** - Looks great on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Sections Included:**
  - Hero section with call-to-action
  - About me section
  - Featured projects showcase
  - Work experience timeline
  - Skills & technologies
  - Contact form
  - Footer with social links

- **Smooth Animations** - Framer Motion integration for elegant transitions
- **SEO Optimized** - Proper metadata and semantic HTML
- **Performance** - Optimized with Next.js for fast loading

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Language:** TypeScript
- **Deployment Ready:** GitHub Pages or Vercel compatible

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone https://github.com/lesr2004/yanna-portfolio.git
cd yanna-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📝 Customization

### Update Personal Information
- Edit `app/page.tsx` to modify the main content
- Update component data in individual files under `/components`

### Modify Projects
Edit the `projects` array in `components/Projects.tsx` to showcase your own projects.

### Update Experience
Modify the `experience` array in `components/Experience.tsx` with your work history.

### Change Skills
Edit the `skillsData` array in `components/Skills.tsx` to match your expertise.

### Contact Information
Update the `contactMethods` array in `components/Contact.tsx` with your actual contact details.

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Deploy to GitHub Pages
1. Update `next.config.js` with your repository name
2. Run: `npm run build && npm run export`
3. Push the `/out` directory to your `gh-pages` branch

## 🎨 Color Scheme

The portfolio uses a beautiful matcha green color palette:
- **Primary:** #6ba86b (Matcha 500)
- **Dark:** #1a2d1a (Matcha 900)
- **Light:** #f4f9f4 (Matcha 50)
- **Accent:** #7ec87e (Matcha 400)

All colors are customizable in `tailwind.config.js`.

## 📱 Sections Overview

### Hero
Eye-catching introduction with profile emoji and call-to-action buttons.

### About
Personal bio with key highlights and achievements.

### Projects
Showcase of featured projects with descriptions, technologies, and links.

### Experience
Timeline view of work experience with detailed descriptions.

### Skills
Organized display of technical and soft skills by category.

### Contact
Contact form and direct links to social media profiles.

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

- Update the favicon in the `public` folder
- Add open graph images for better social sharing
- Consider adding a blog section for technical content
- Set up email notifications for contact form submissions

## 🤝 Contributing

Feel free to fork and customize this template for your own use!

---

Built with 💚 for job hunting success!
