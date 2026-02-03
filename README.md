# 🎨 Animated Portfolio Website

A fully animated, creative portfolio website with innovative design, smooth animations, and premium aesthetics.

## ✨ Features

- 🌌 **Interactive Particle Background** - Canvas-based animation with mouse interaction
- 🎭 **Glassmorphism Design** - Modern frosted glass effects throughout
- ⚡ **Smooth Animations** - Scroll-triggered animations, hover effects, and micro-interactions
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎯 **Smooth Navigation** - Auto-scroll to sections with active state highlighting
- ⌨️ **Typing Effect** - Auto-typing role descriptions in hero section
- 📊 **Animated Skill Bars** - Progress bars that animate when scrolled into view
- 📝 **Contact Form** - Functional form with validation and notifications
- 🎨 **Premium Fonts** - Space Grotesk + Inter from Google Fonts

## 🚀 Quick Start

1. **Open the portfolio**: 
   - Navigate to the `porfolio` folder
   - Double-click `index.html` to open in your browser
   
2. **Or use a local server** (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```
   Then open `http://localhost:8000` in your browser

## 📂 File Structure

```
porfolio/
├── index.html      # Main HTML file with all sections
├── styles.css      # Complete CSS with animations and responsive design
├── script.js       # JavaScript for animations and interactivity
└── README.md       # This file
```

## 🎯 Sections

1. **Home/Hero** - Animated introduction with typing effect
2. **About Me** - Personal details and information
3. **Projects** - Showcase of featured projects
4. **Skills** - Animated skill bars by category
5. **Resume** - Timeline of experience and education
6. **Contact** - Contact form and social links

## 🎨 Customization

### Update Personal Information

**In `index.html`:**
- Line 77-78: Your name and greeting
- Lines 127-137: About me description
- Lines 140-151: Contact details (location, email, education, experience)
- Lines 530-567: Contact information and social links

### Update Projects

**In `index.html` (starting at line 169):**
- Change project titles, descriptions
- Update technology tags
- Add real project links (replace `#` with actual URLs)

### Update Skills

**In `index.html` (around line 300):**
- Modify skill names
- Change `data-progress` values (0-100)
- Add or remove skill categories

### Update Resume

**In `index.html` (starting at line 420):**
- Edit work experience timeline
- Update education information
- Modify dates and descriptions

### Change Colors

**In `styles.css` (lines 5-15):**
```css
--primary-color: #6366f1;    /* Main brand color */
--secondary-color: #ec4899;  /* Accent color */
--accent-color: #14b8a6;     /* Additional accent */
```

### Change Fonts

**In `index.html` (line 13):**
Update the Google Fonts link to use different fonts, then update in `styles.css`:
```css
--font-heading: 'Your Heading Font', sans-serif;
--font-body: 'Your Body Font', sans-serif;
```

## 🎬 Animations Included

- **Particle System**: Interactive background with 80+ particles
- **Typing Effect**: Auto-typing role descriptions
- **Scroll Animations**: Fade-in effects as you scroll
- **Hover Effects**: On buttons, cards, links, and images
- **Skill Bar Animations**: Progress bars fill when visible
- **Floating Cards**: Levitating geometric shapes
- **Navigation Underline**: Animated underline on hover
- **Timeline Dots**: Pulsing and scaling effects
- **Form Notifications**: Slide-in success messages

## 📱 Responsive Breakpoints

- **Desktop**: > 968px (full layout)
- **Tablet**: 768px - 968px (adjusted columns)
- **Mobile**: < 768px (hamburger menu, stacked layout)
- **Small Mobile**: < 480px (optimized for small screens)

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript** - No frameworks, pure JS
- **Canvas API** - For particle animations
- **Intersection Observer API** - For scroll animations
- **Google Fonts** - Space Grotesk + Inter
- **Font Awesome** - Icons

## 🌟 Interactive Elements

Try these interactions:
1. Move your mouse over the particle background
2. Click navigation links to smoothly scroll
3. Watch the typing effect in the hero section
4. Scroll down to trigger animations
5. Hover over project cards
6. Hover over timeline items
7. Fill out the contact form
8. Resize the browser to see responsive design
9. Test the mobile menu (< 768px width)

## 📝 To-Do (Optional Enhancements)

- [ ] Add real project images
- [ ] Connect contact form to backend (EmailJS, Formspree, etc.)
- [ ] Add actual resume PDF for download
- [ ] Add more projects
- [ ] Add testimonials section
- [ ] Add dark/light theme toggle
- [ ] Add custom loading screen
- [ ] Add blog section

## 📄 License

Free to use and customize for your personal portfolio!

## 🤝 Support

For customization help, refer to the detailed walkthrough document or the inline comments in the code.

---

**Made with ❤️ and ⚡ animations**
