# Complete Setup Instructions

## Method 1: Quick Setup (Recommended)

### Step 1: Create Project Directory
```bash
mkdir woxsen-security-live
cd woxsen-security-live
```

### Step 2: Copy All Files
Copy all the provided files into your project directory maintaining the exact structure:

```
woxsen-security-live/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── .eslintrc.cjs
├── README.md
├── src/
│   ├── main.tsx
│   ├── index.css
│   ├── App.tsx                     # Copy from /App.tsx
│   └── components/
│       ├── SecurityLive.tsx        # Copy from /components/SecurityLive.tsx
│       ├── StudentDetailsModal.tsx # Copy from /components/StudentDetailsModal.tsx
│       ├── figma/
│       │   └── ImageWithFallback.tsx # Copy from /components/figma/ImageWithFallback.tsx
│       └── ui/                     # Copy entire /components/ui/ folder
└── styles/
    └── globals.css                 # Copy from /styles/globals.css
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Open Application
Navigate to `http://localhost:5173` in your browser.

## Method 2: From Scratch Setup

### Step 1: Create Vite React TypeScript Project
```bash
npm create vite@latest woxsen-security-live -- --template react-ts
cd woxsen-security-live
```

### Step 2: Install Core Dependencies
```bash
# Remove default dependencies and install new ones
npm install react@^18.2.0 react-dom@^18.2.0

# Install UI and utility libraries
npm install lucide-react class-variance-authority clsx tailwind-merge

# Install Radix UI components (for Shadcn/ui)
npm install @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-label @radix-ui/react-slot
```

### Step 3: Install All Radix UI Dependencies
```bash
npm install @radix-ui/react-toast @radix-ui/react-tooltip @radix-ui/react-popover @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-slider @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-toolbar
```

### Step 4: Install Additional Dependencies
```bash
npm install sonner cmdk date-fns react-day-picker react-hook-form react-resizable-panels vaul embla-carousel-react recharts next-themes @hookform/resolvers zod input-otp
```

### Step 5: Install Development Dependencies
```bash
npm install -D @types/react@^18.2.15 @types/react-dom@^18.2.7 @typescript-eslint/eslint-plugin@^6.0.0 @typescript-eslint/parser@^6.0.0 @vitejs/plugin-react@^4.0.3 autoprefixer@^10.4.14 eslint@^8.45.0 eslint-plugin-react-hooks@^4.6.0 eslint-plugin-react-refresh@^0.4.3 postcss@^8.4.27 tailwindcss@^4.0.0-alpha.4 typescript@^5.0.2 vite@^4.4.5
```

### Step 6: Replace Configuration Files
Replace the default configuration files with the provided ones above.

### Step 7: Copy Source Files
Copy all the component files and styles as shown in the file structure.

## Commands Reference

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production  
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Dependencies
npm install          # Install all dependencies
npm update           # Update dependencies
npm audit            # Check for vulnerabilities
```

## Testing the Application

1. **Start the development server**: `npm run dev`
2. **Open**: `http://localhost:5173`
3. **Test with sample IDs**:
   - `WU2024001` → Should show "Allowed" with green watermark
   - `WU2024003` → Should show "Rejected" with red watermark
   - `INVALID123` → Should show "Student ID not found"

## Troubleshooting

### Common Issues:

1. **Port 5173 in use**:
   ```bash
   npm run dev -- --port 3000
   ```

2. **TypeScript errors**:
   ```bash
   npm run build
   ```

3. **Missing dependencies**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Tailwind not working**:
   - Ensure `globals.css` is imported in `src/index.css`
   - Check `tailwind.config.js` content paths

## Production Deployment

### Build for production:
```bash
npm run build
```

### Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify:
```bash
npm run build
# Upload dist/ folder to Netlify
```

The application is now ready to use! 🎉