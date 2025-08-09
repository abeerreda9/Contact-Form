# Responsive Contact Form

A modern, responsive contact form built with HTML, CSS, and JavaScript featuring comprehensive validation and a beautiful user interface.

## Features

### ✨ Core Features
- **Responsive Design**: Works perfectly on all screen sizes (mobile, tablet, desktop)
- **Form Validation**: Real-time validation with helpful error messages
- **Modern UI**: Clean, professional design with smooth animations
- **Accessibility**: Full keyboard navigation and screen reader support

### 🔧 Form Fields
- **Full Name**: Required, letters and spaces only (2-50 characters)
- **Email Address**: Required, valid email format with comprehensive validation
- **Subject**: Required, 5-100 characters
- **Message**: Required, 10-1000 characters with character counter

### 🎨 Design Features
- **Gradient Background**: Beautiful purple gradient background
- **Glass Morphism**: Modern glass-like form container
- **Smooth Animations**: Hover effects, focus states, and transitions
- **Error States**: Clear visual feedback for validation errors
- **Loading States**: Button shows loading state during submission
- **Success Message**: Elegant success confirmation

### 📱 Responsive Breakpoints
- **Desktop**: 768px and above
- **Tablet**: 768px and below
- **Mobile**: 480px and below

## Validation Rules

### Full Name
- Required field
- Minimum 2 characters
- Maximum 50 characters
- Letters and spaces only

### Email Address
- Required field
- Valid email format (RFC 5322 compliant)
- Maximum 254 characters
- No consecutive dots or hyphens

### Subject
- Required field
- Minimum 5 characters
- Maximum 100 characters

### Message
- Required field
- Minimum 10 characters
- Maximum 1000 characters
- Character counter when approaching limit

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in your web browser
3. **Test** the form functionality

### File Structure
```
contact/
├── index.html      # Main HTML file
├── styles.css      # CSS styles and responsive design
├── script.js       # JavaScript validation and functionality
└── README.md       # This documentation
```

## Customization

### Colors
The form uses CSS custom properties for easy color customization. Main colors are defined in the CSS file:
- Primary gradient: `#667eea` to `#764ba2`
- Success gradient: `#2ecc71` to `#27ae60`
- Error color: `#e74c3c`

### Styling
- Modify `styles.css` to change appearance
- Update validation rules in `script.js`
- Customize form fields in `index.html`

## JavaScript Features

### Validation Methods
- Real-time field validation on blur
- Comprehensive email format checking
- Character length validation
- Input sanitization

### User Experience
- Keyboard navigation (Enter to move between fields)
- Auto-focus on first error
- Smooth scrolling to error fields
- Loading states during submission
- Success message with auto-hide

### Form Analytics
- Form completion time tracking
- Field visit counting
- Console logging for debugging

## Accessibility Features

- **Semantic HTML**: Proper form structure with labels
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: ARIA labels and proper focus management
- **High Contrast Support**: CSS media queries for high contrast mode
- **Reduced Motion Support**: Respects user's motion preferences
- **Focus Indicators**: Clear focus states for all interactive elements

## Performance Optimizations

- **Debounced Input**: Character counter uses debouncing
- **Efficient DOM Queries**: Cached element references
- **Minimal Reflows**: Optimized CSS transitions
- **Lazy Loading**: No external dependencies

## Future Enhancements

- [ ] File upload support
- [ ] CAPTCHA integration
- [ ] Email templates
- [ ] Form data persistence
- [ ] Multi-language support
- [ ] Dark mode toggle

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using HTML, CSS, and JavaScript** 