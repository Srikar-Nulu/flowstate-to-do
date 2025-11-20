# TaskFlow – Advanced To-Do & Productivity Manager

A modern, full-featured task management application built with React, TypeScript, and Tailwind CSS. TaskFlow helps you organize your work, track progress, and boost productivity with an intuitive and beautiful interface.

![TaskFlow Dashboard](./screenshots/dashboard.png)

## ✨ Features

### 📋 Complete Task Management
- Create, edit, delete, and complete tasks
- Rich task details including title, description, category, priority, and due dates
- Mark tasks as completed and restore them when needed
- Persistent storage using LocalStorage

### 🎯 Smart Organization
- **Categories**: Organize tasks into Work, Study, Personal, or Other
- **Priority Levels**: Set tasks as Low, Medium, or High priority
- **Due Dates**: Keep track of deadlines and upcoming tasks
- **Search & Filter**: Instantly find tasks with powerful filtering options

### 📊 Progress Tracking
- Visual dashboard with key metrics
- Interactive charts showing task distribution by category
- Real-time statistics for total, pending, and completed tasks
- Today's deadlines overview

### 🎨 Modern UI/UX
- Clean, professional design with glassmorphic cards
- Smooth animations and micro-interactions
- Fully responsive layout for all devices
- Dark/Light theme support
- Sidebar navigation with quick access to all features

### 💾 Data Persistence
- All tasks saved automatically to LocalStorage
- Data persists across browser sessions
- Optional data clearing functionality in settings

## 🚀 Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router v6
- **Date Handling**: date-fns
- **State Management**: React Context API
- **Build Tool**: Vite

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## 🏗️ Project Structure

```
taskflow/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   └── StatsCard.tsx
│   │   ├── Layout/
│   │   │   ├── AppSidebar.tsx
│   │   │   └── Header.tsx
│   │   ├── Tasks/
│   │   │   ├── TaskCard.tsx
│   │   │   └── TaskForm.tsx
│   │   └── ui/              # Shadcn UI components
│   ├── contexts/
│   │   ├── TaskContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Tasks.tsx
│   │   ├── Categories.tsx
│   │   ├── Completed.tsx
│   │   └── Settings.tsx
│   ├── types/
│   │   └── task.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Usage

### Creating a Task
1. Navigate to "All Tasks" page
2. Click the "Add Task" button
3. Fill in task details (title, description, category, priority, due date)
4. Click "Create Task"

### Managing Tasks
- **Complete**: Click the checkmark icon to mark as complete
- **Edit**: Click the edit icon to modify task details
- **Delete**: Click the trash icon to remove the task permanently

### Filtering Tasks
- Use the search bar to find tasks by title
- Filter by category, priority, or status
- Sort tasks by due date or priority level

### Viewing Progress
- Check the Dashboard for an overview of your productivity
- View category distribution in the pie chart
- Monitor upcoming deadlines

### Settings
- Toggle between dark and light themes
- Clear all task data (with confirmation)
- View app version and technical information

## 🌟 Key Features Explained

### LocalStorage Integration
All tasks are automatically saved to your browser's LocalStorage, ensuring your data persists between sessions. No backend or account required!

### Responsive Design
TaskFlow works seamlessly on desktop, tablet, and mobile devices with a fully responsive layout.

### Theme Support
Switch between light and dark modes to match your preference and reduce eye strain.

### Smart Filtering
Combine multiple filters to find exactly what you're looking for:
- Search by task title
- Filter by category (Work, Study, Personal, Other)
- Filter by priority (High, Medium, Low)
- Sort by due date or priority

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**TaskFlow** - Organize your tasks, boost your productivity, achieve your goals! 🚀
