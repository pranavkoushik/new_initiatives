# New Initiatives Team Website

A static showcase website for the **New Initiatives team** under the **Global Supply & Partnerships** department at **Joveo**.

## 📋 Overview

This internal team website presents active projects, team members, and collaborative work. Built using HTML, CSS, and JavaScript, the site is fully static and manually updated through configuration files.

## 🚀 Features

### ✅ Hero Section
- Team introduction and mission statement
- Call-to-action button linking to projects

### ✅ Projects Section
- **Linear card layout** (one project per row)
- Each project displays:
  - Title and description
  - Team members involved
  - Last updated date
  - Tags for categorization
  - External documentation links (Google Drive, Notion, etc.)
- Dynamically loaded from `projects-data.js`

### ✅ Team Section
- **Grid layout** showcasing team members (3 per row on desktop)
- Each card includes:
  - Photo
  - Name
  - Role
  - Brief description
- Dynamically loaded from `projects-data.js`

### ✅ Contact Section
- Contact form for internal collaboration
- Quick links and focus areas

## 📁 Project Structure

```
templatemo_578_first_portfolio/
├── index.html                          # Main HTML file
├── css/
│   ├── bootstrap.min.css               # Bootstrap framework
│   ├── bootstrap-icons.css             # Icon library
│   ├── templatemo-first-portfolio-style.css  # Base template styles
│   └── custom-team-styles.css          # Custom styles for team/projects
├── js/
│   ├── jquery.min.js                   # jQuery library
│   ├── bootstrap.min.js                # Bootstrap JS
│   ├── custom.js                       # Template custom scripts
│   ├── projects-data.js                # ⭐ Projects and team data configuration
│   └── dynamic-content.js              # ⭐ Dynamic content loader
├── images/
│   ├── projects/                       # Project images
│   └── [other images]                  # Team and section images
└── fonts/
    └── bootstrap-icons.woff2           # Icon fonts
```

## 🔧 How to Update Content

### Adding/Editing Projects

Edit `js/projects-data.js` and modify the `projectsData` array:

```javascript
{
    id: 1,
    title: "Your Project Title",
    description: "Brief description of the project",
    teamMembers: ["Name 1", "Name 2"],
    lastUpdated: "2025-11-14",
    tags: ["Tag1", "Tag2", "Tag3"],
    links: [
        { type: "Drive", url: "https://drive.google.com/..." },
        { type: "Notion", url: "https://notion.so/..." }
    ],
    image: "images/projects/your-image.jpg"
}
```

### Adding/Editing Team Members

Edit `js/projects-data.js` and modify the `teamData` array:

```javascript
{
    id: 1,
    name: "Team Member Name",
    role: "Their Role",
    description: "Brief description or testimonial",
    image: "images/your-photo.jpg"
}
```

### Updating Images

1. Add new images to the appropriate folder (`images/` or `images/projects/`)
2. Reference them in the data configuration files
3. Recommended image sizes:
   - Project images: 800x600px or similar aspect ratio
   - Team photos: 400x400px (square format works best)

## 🌐 Deployment

### Option 1: GitHub Pages

1. Create a GitHub repository
2. Push all files to the repository
3. Go to Settings → Pages
4. Select the branch to deploy (usually `main`)
5. Your site will be available at `https://[username].github.io/[repository-name]/`

### Option 2: Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to project directory
3. Run: `vercel`
4. Follow the prompts

### Option 3: Netlify

1. Drag and drop the entire folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository for automatic deployments

## 🎨 Customization

### Colors & Theme

The color scheme is defined in `css/templatemo-first-portfolio-style.css`:

```css
:root {
  --primary-color:      #535da1;
  --secondary-color:    #14B789;
  --dark-color:         #000000;
  --white-color:        #ffffff;
}
```

### Typography

Font: **DM Sans** (loaded from Google Fonts)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (up to 767px)

## 🛠 Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling
- **Bootstrap 5** - Responsive framework
- **JavaScript (Vanilla)** - Dynamic content loading
- **jQuery** - DOM manipulation and interactions

## 📝 Notes

- **No backend required** - All content is static
- **No authentication** - Public internal showcase
- **Manual updates** - Edit data files to update content
- All external links open in new tabs

## 🤝 Contributing

To add new projects or update team information:

1. Edit `js/projects-data.js`
2. Add/update images in the `images/` folder
3. Test locally by opening `index.html` in a browser
4. Deploy the updated files

## 📄 License

Based on the [TemplateMo 578 First Portfolio](https://templatemo.com/tm-578-first-portfolio) template.
Customized for Joveo's New Initiatives Team.

---

**Department:** Global Supply & Partnerships  
**Company:** Joveo  
**Last Updated:** November 2025
