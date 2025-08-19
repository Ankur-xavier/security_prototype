# Woxsen University Security Live

A modern student ID verification and access control dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- **Student ID Scanning**: Quick verification of student IDs
- **Real-time Dashboard**: Live statistics and activity monitoring
- **Status Management**: Allowed/Rejected access control with visual indicators
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Woxsen Branding**: Custom red and white theme matching university colors

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Linting**: ESLint with TypeScript support

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone or create the project directory**:
   ```bash
   mkdir woxsen-security-live
   cd woxsen-security-live
   ```

2. **Initialize the project**:
   ```bash
   npm init -y
   ```

3. **Install all dependencies**:
   ```bash
   npm install
   ```

4. **Install development dependencies**:
   ```bash
   npm install -D
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser** and navigate to `http://localhost:5173`

### Sample Student IDs for Testing

- `WU2024001` - Rahul Sharma (Allowed)
- `WU2024002` - Priya Patel (Allowed)  
- `WU2024003` - Arjun Reddy (Rejected)
- `WU2024004` - Sneha Agarwal (Allowed)
- `WU2024005` - Vikram Singh (Rejected)

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.tsx                     # Main app component
├── main.tsx                    # React entry point
├── index.css                   # CSS imports
├── components/
│   ├── SecurityLive.tsx        # Main dashboard component
│   ├── StudentDetailsModal.tsx # Student verification modal
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/                     # Shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── badge.tsx
│       ├── avatar.tsx
│       └── ...
└── styles/
    └── globals.css             # Global styles and theme
```

## Customization

### Theme Colors
The app uses Woxsen University's brand colors defined in `/styles/globals.css`:

```css
:root {
  --primary: #dc2626;           /* Woxsen Red */
  --accent: #fee2e2;            /* Light red accent */
  --status-allowed: #16a34a;    /* Green for allowed */
  --status-rejected: #dc2626;   /* Red for rejected */
}
```

### Adding New Students
Update the `mockStudents` array in `/src/components/SecurityLive.tsx`:

```typescript
const mockStudents: Student[] = [
  {
    id: "WU2024006",
    name: "New Student",
    course: "Course Name",
    batch: "2024-2028",
    status: "Allowed", // or "Rejected"
    profileImage: undefined
  }
];
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary to Woxsen University.

## Support

For technical support or questions, please contact the development team.