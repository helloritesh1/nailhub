# 💅 NailColorHub.com

A premium AI-powered nail color recommendation tool that matches nail polish colors to users' skin tones and occasions.

## 🎨 Features

- **AI-Powered Recommendations** - Smart color matching based on skin tone and occasion
- **6 Skin Tone Options** - From fair to deep, covering all skin tones
- **6 Occasion Types** - Everyday, Office, Party, Wedding, Date Night, and Festival
- **Affiliate Integration** - Direct links to purchase recommended products on Amazon
- **Mobile Responsive** - Optimized for all devices
- **Beautiful Animations** - Smooth Framer Motion animations throughout
- **No Signup Required** - Completely free to use

## 🚀 Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Inter & Playfair Display)
- **Deployment:** Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/nailcolorhub.git
cd nailcolorhub
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
nailcolorhub/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page combining all components
│   └── globals.css         # Global styles and design system
├── components/
│   ├── Navigation.tsx      # Sticky navigation with glassmorphism
│   ├── Hero.tsx            # Hero section with floating elements
│   ├── ColorMatcher/       # Main tool components
│   │   ├── index.tsx       # State management
│   │   ├── SkinToneStep.tsx
│   │   ├── OccasionStep.tsx
│   │   └── ResultsStep.tsx
│   ├── HowItWorks.tsx      # Process explanation section
│   ├── Testimonials.tsx    # User testimonials
│   ├── EmailCapture.tsx    # Newsletter signup
│   └── Footer.tsx          # Footer with links
├── data/
│   ├── skinTones.ts        # Skin tone definitions
│   ├── occasions.ts        # Occasion definitions
│   ├── colors.ts           # Color database
│   ├── recommendations.ts  # Matching algorithm
│   └── products.ts         # Affiliate products
└── lib/
    └── utils.ts            # Utility functions
```

## 🎨 Design System

### Colors
- **Primary:** #E91E63 (Pink)
- **Secondary:** #9C27B0 (Purple)
- **Background:** #FFFFFF
- **Text:** #0A0A0A

### Typography
- **Headings:** Playfair Display
- **Body:** Inter

### Spacing Scale
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px

## 💰 Business Model

- **Revenue:** Affiliate commissions from Amazon and beauty retailers
- **Traffic:** Organic search (SEO optimized) and Pinterest
- **Target Audience:** Women aged 18-45, primarily US/UK/Canada

## 🚀 Deployment

Deploy to Vercel:

```bash
npm run build
```

Then connect your GitHub repository to Vercel for automatic deployments.

## 📈 SEO Optimization

- Meta tags for social sharing (Open Graph, Twitter Cards)
- Pinterest-rich pins enabled
- Semantic HTML structure
- Mobile-first responsive design
- Core Web Vitals optimized

## 🔑 Environment Variables

Create a `.env.local` file for environment variables:

```env
# Add your environment variables here
NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=your-tag-20
```

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🙏 Acknowledgments

- Design inspiration from Awwwards winners
- Color data from professional nail polish brands
- Built with ❤️ for nail enthusiasts worldwide

## 🎯 Future Enhancements

- [ ] Add custom color upload feature
- [ ] Implement virtual nail try-on with AI
- [ ] Add seasonal color trends
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Community color reviews

---

**Made with 💅 by Claude Code**
