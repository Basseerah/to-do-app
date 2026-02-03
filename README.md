# TaskFlow - Modern To-Do Application 💜

A beautiful, fully functional to-do list application built with vanilla HTML5, CSS3, and JavaScript. Features a stunning lilac theme, dark mode support, and complete local storage persistence.

![TaskFlow App](https://img.shields.io/badge/version-1.0.0-purple)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### Core Functionality
- ✅ **Add New Tasks** - Quick task creation with validation
- ✅ **Display Task List** - Beautiful card-based layout with smooth animations
- ✅ **Mark as Completed** - Custom checkboxes with visual feedback
- ✅ **Delete Tasks** - Remove tasks with fade-out animations
- ✅ **Edit Tasks** - Inline editing with save/cancel options
- ✅ **Filter Tasks** - View All, Active, or Completed tasks
- ✅ **Clear Completed** - Bulk delete completed tasks with confirmation
- ✅ **Local Storage** - Full data persistence across browser sessions
- ✅ **Task Statistics** - Real-time counters for total, active, and completed tasks

### User Experience
- 🎨 **Lilac Theme** - Elegant purple color palette with soft backgrounds
- 🌙 **Dark Mode** - Seamless theme switching with smooth transitions
- 📱 **Responsive Design** - Perfect on mobile, tablet, and desktop
- ⌨️ **Keyboard Shortcuts** - Ctrl+K to focus input, Escape to cancel
- ⏱️ **Smart Timestamps** - Relative time display (e.g., "5 minutes ago")
- 🎭 **Micro-animations** - Smooth transitions and hover effects
- ♿ **Accessible** - Semantic HTML with ARIA labels

### Input Validation
- Minimum 3 characters required
- Maximum 200 characters limit
- Empty task prevention
- Real-time error feedback
- XSS protection with input sanitization

## 🎨 Design Highlights

- **Modern Aesthetics**: Lilac/purple gradient color scheme
- **Premium Typography**: Inter font from Google Fonts
- **Glassmorphism Effects**: Subtle shadows and depth
- **Smooth Animations**: Keyframe animations on all interactions
- **Custom Icons**: Hand-crafted SVG icons throughout
- **Empty State**: Helpful messaging when no tasks exist

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (XAMPP, WAMP, or similar)

### Installation

1. **Clone or download** this repository to your local machine

2. **Place the folder** in your web server directory:
   ```
   c:\xampp\htdocs\to-do-app\
   ```

3. **Start your web server** (e.g., Apache in XAMPP)

4. **Open in browser**:
   ```
   http://localhost/to-do-app/index.html
   ```

### Alternative (No Server Required)

Simply open `index.html` directly in your browser by double-clicking the file.

## 📁 Project Structure

```
to-do-app/
│
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with design tokens
├── script.js           # JavaScript logic and functionality
└── README.md           # This file
```

## 🎯 Usage Guide

### Adding Tasks
1. Type your task in the input field
2. Click "Add Task" button or press Enter
3. Task appears at the top of the list

### Managing Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the pencil icon to edit task text
- **Delete**: Click the trash icon to remove task
- **Filter**: Use tabs to view All/Active/Completed tasks
- **Clear**: Click "Clear Completed" to remove all done tasks

### Keyboard Shortcuts
- `Ctrl + K` (or `Cmd + K` on Mac) - Focus task input
- `Enter` - Submit task or save edit
- `Escape` - Cancel edit or clear input

### Theme Toggle
Click the sun/moon icon in the header to switch between light and dark modes.

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Custom properties (CSS variables) for theming
- **Vanilla JavaScript** - No frameworks or libraries
- **LocalStorage API** - Client-side data persistence

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### Key Features Implementation

#### Local Storage
All tasks are automatically saved to browser's localStorage:
```javascript
localStorage.setItem('tasks', JSON.stringify(tasks));
```

#### Theme Persistence
User's theme preference is remembered:
```javascript
localStorage.setItem('theme', newTheme);
```

#### Responsive Design
Mobile-first approach with breakpoints:
- Desktop: 768px+
- Tablet: 480px - 768px
- Mobile: < 480px

## 🎨 Color Palette

### Light Mode (Lilac Theme)
- **Primary**: `hsl(280, 65%, 60%)` - Medium purple
- **Background**: `hsl(280, 40%, 96%)` - Soft lilac
- **Surface**: `hsl(280, 35%, 98%)` - Light lilac-white
- **Text**: `hsl(280, 30%, 20%)` - Dark purple-gray

### Dark Mode
- **Primary**: `hsl(280, 65%, 65%)` - Bright lilac
- **Background**: `hsl(280, 25%, 12%)` - Deep purple-black
- **Surface**: `hsl(280, 20%, 16%)` - Dark purple
- **Text**: `hsl(280, 15%, 95%)` - Light purple-white

## 📝 Code Highlights

### Clean Architecture
- Modular JavaScript with clear separation of concerns
- Event delegation for optimal performance
- Reusable utility functions
- Comprehensive error handling

### Best Practices
- Semantic HTML5 elements
- BEM-inspired CSS naming
- Accessible form controls
- SEO-optimized meta tags
- Input sanitization for security

## 🔧 Customization

### Change Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --color-primary: hsl(280, 65%, 60%);
    --color-background: hsl(280, 40%, 96%);
    /* ... */
}
```

### Modify Animations
Adjust animation durations:
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
```

### Change Font
Replace Inter font in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

## 🐛 Known Issues

None at this time! If you find any bugs, please report them.

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Task categories/tags
- [ ] Priority levels
- [ ] Due dates and reminders
- [ ] Task search functionality
- [ ] Export/import tasks
- [ ] Drag-and-drop reordering
- [ ] Task notes/descriptions
- [ ] Multiple task lists
- [ ] Cloud sync

## 📄 License

This project is open source and available for personal and educational use.

## 👨‍💻 Author

Built with ❤️ using Vanilla JavaScript

## 🙏 Acknowledgments

- **Inter Font** - Google Fonts
- **SVG Icons** - Custom designed
- **Inspiration** - Modern web design trends

---

## 📸 Screenshots

### Light Mode
Beautiful lilac theme with soft purple backgrounds and elegant gradients.

### Dark Mode
Rich dark purple theme with enhanced contrast for comfortable night-time use.

### Mobile Responsive
Fully optimized for mobile devices with touch-friendly controls.

---

**Enjoy using TaskFlow!** 💜✨

For questions or feedback, feel free to reach out or contribute to the project.
