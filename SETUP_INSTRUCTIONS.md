# Todo App - Setup & Running Instructions

## Dependencies Used

This lightweight app uses only 5 core dependencies:

- **expo** - Framework for building and running React Native apps
- **react** - React library
- **react-native** - React Native framework
- **@expo/vector-icons** - Material Design icons for the UI
- **expo-secure-store** - Secure storage for persisting theme preference

## Prerequisites
- Node.js and npm installed
- Expo CLI installed globally: `npm install -g expo-cli`

## Installation

1. **Navigate to the project directory:**
   \`\`\`bash
   cd TodoApp
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start the Expo development server:**
   \`\`\`bash
   npm start
   \`\`\`

## Running the App

### On iOS Simulator (macOS only)
- Press \`i\` in the terminal after \`npm start\`
- Or scan the QR code with the Expo Go app on your iPhone

### On Android Emulator
- Press \`a\` in the terminal after \`npm start\`
- Or scan the QR code with the Expo Go app on your Android device

### On Web
- Press \`w\` in the terminal after \`npm start\`

## Features Implemented
✅ Add new todos
✅ Mark todos as completed (with strikethrough)
✅ Delete individual todos
✅ Clear all completed todos
✅ Filter todos (All, Active, Completed)
✅ Light and dark mode toggle
✅ Persistent theme preference (saved locally)
✅ Responsive design

## Project Structure
\`\`\`
TodoApp/
├── components/
│   ├── AddTodo.js          # Input field component
│   ├── TodoItem.js         # Single todo item component
│   └── TodoList.js         # Todo list container with filters
├── hooks/
│   └── useDarkMode.js      # Dark mode state management
├── theme/
│   └── colors.js           # Centralized color theme
├── App.js                  # Main app component
├── package.json
└── SETUP_INSTRUCTIONS.md
\`\`\`
