# Alumni Association Platform Mobile App

A React Native mobile application for connecting alumni, managing events, and building community networks.

## Features

- 🔐 **Authentication**: Secure login and registration system
- 📊 **Dashboard**: Personalized overview of activities and quick actions
- 📅 **Events**: Browse and join alumni events and meetups
- 👥 **Directory**: Search and connect with fellow alumni
- 👤 **Profile**: Manage personal information and professional details
- 📱 **Cross-Platform**: Built with React Native for iOS and Android

## Screenshots & Design

This app is based on Figma designs that can be viewed at:
[Alumni Platform Figma Design](https://www.figma.com/design/vboMO0n8QlX5gZKFeqhuLF/alumni-platform?m=auto&t=NOo7wi4Alp97fMdg-1)

## Tech Stack

- **Framework**: React Native 0.72.6
- **Navigation**: React Navigation 6.x
- **Language**: TypeScript
- **State Management**: React Hooks (useState, useContext)
- **UI Components**: Custom styled components
- **Icons**: React Native Vector Icons

## Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   └── main/          # Main app screens
│       ├── DashboardScreen.tsx
│       ├── EventsScreen.tsx
│       ├── DirectoryScreen.tsx
│       └── ProfileScreen.tsx
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
└── styles/            # Theme and styling
```

## Getting Started

### Prerequisites

- Node.js (>= 16.x)
- React Native development environment
- For iOS: Xcode and iOS Simulator
- For Android: Android Studio and Android Emulator

### Installation

1. **Clone or setup the project**:
   ```bash
   # Navigate to project directory
   cd Alumni-association-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro bundler**:
   ```bash
   npm start
   ```

5. **Run on device/simulator**:
   ```bash
   # For iOS
   npm run ios
   
   # For Android
   npm run android
   ```

### Development

- **Start development server**: `npm start`
- **Run tests**: `npm test`
- **Lint code**: `npm run lint`
- **Build for production**: 
  - iOS: `npm run build:ios`
  - Android: `npm run build:android`

## Key Features Implementation

### 🔐 Authentication System
- **Login Type Selection**: Beautiful user type selection screen (Student/Faculty/Alumni) with custom icons
- Login and Registration screens with form validation
- Secure password handling
- Navigation between auth states

### 📊 Dashboard
- Welcome message with user name
- Quick action cards for easy navigation
- Recent activity feed
- Statistics overview

### 📅 Events Management
- Event listing with details (date, time, location)
- Attendee count and join functionality
- Filter and search capabilities
- Event card design matching Figma specs

### 👥 Alumni Directory
- Searchable list of alumni
- Profile information display (name, graduation year, profession, company)
- Connect functionality
- Professional networking focus

### 👤 User Profile
- Editable profile information
- Professional details management
- Account settings and logout functionality
- Avatar display with initials

## Design System

The app follows a consistent design system based on the Figma designs:

### Colors
- **Primary Blue**: #2196F3
- **Text Dark**: #1a1a1a
- **Text Light**: #666666
- **Background**: #f5f5f5
- **Card Background**: #ffffff
- **Border**: #e0e0e0

### Typography
- **Headers**: Bold, 24-32px
- **Body Text**: Regular, 14-16px
- **Labels**: Semi-bold, 16px

### Components
- Rounded corners (8-12px)
- Shadow/elevation for cards
- Consistent padding and margins
- Touch-friendly button sizes

## Navigation Structure

```
Root Navigator (Stack)
├── Auth Stack
│   ├── Login Screen
│   └── Register Screen
└── Main Tabs
    ├── Dashboard Tab
    ├── Events Tab
    ├── Directory Tab
    └── Profile Tab
```

## Contributing

1. Follow the existing code structure and naming conventions
2. Maintain TypeScript types for all components
3. Keep styling consistent with the design system
4. Test on both iOS and Android platforms
5. Update this README when adding new features

## Customization

To customize the app for your specific alumni association:

1. **Branding**: Update colors in the theme files
2. **Content**: Modify text content and copy
3. **Features**: Add or remove screens based on needs
4. **Integration**: Connect to your backend APIs
5. **Assets**: Replace placeholder images with real assets

## Future Enhancements

- [ ] Push notifications for events
- [ ] Chat/messaging system
- [ ] Photo galleries from events
- [ ] Job board integration
- [ ] Donation/fundraising features
- [ ] Social media integration
- [ ] Offline support

## License

This project is developed for educational and community purposes.

---

**Note**: This codebase was generated based on Figma designs and serves as a starting point for your alumni association platform. Customize and extend it according to your specific requirements.