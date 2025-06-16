# Daggerheart TTRPG Stats Block Generator

A web-based tool for generating formatted stat blocks for the Daggerheart TTRPG system. Built with vanilla JavaScript, HTML, and CSS.

## Features

### Core Functionality

- **Dual Forms**: Generate both Adversary and Environment stat blocks
- **Dynamic Features**: Add unlimited feature blocks to either form type
- **Markdown Output**: Clean, formatted stat blocks ready for use
- **File Export**: Download stat blocks as .md files
- **Dark Theme**: Full dark mode support

### User Experience

- **Form Switching**: Easy toggle between Adversary and Environment forms
- **Auto-scrolling**: Smart scroll handling for form interactions
- **Form Reset**: Clear functionality with scroll-to-top
- **Responsive Design**: Works on various screen sizes
- **Form Validation**: Input validation for numeric fields

## Form Types

### Adversary Form

- Name
- Tier & Type selection
- Description (italicized in output)
- Combat Stats (Health/Armor/BAT)
- Motives & Tactics
- Dynamic Features

### Environment Form

- Name
- Tier & Type
- Description (italicized in output)
- Impulses
- Difficulty rating
- Potential Adversaries
- Dynamic Features

## Project Structure

```
DaggerheartTrpgStatsBlock/
├── index.html          # Main HTML with form structure
├── styles.css          # Styling including dark theme
├── script.js          # Adversary form functionality
├── environment.js     # Environment form functionality
└── form-toggle.js     # Form switching logic
```

## Development

### Requirements

- Modern browser with ES6+ support
- Local storage capability
- Dark mode detection support

### Setup

1. Clone the repository
2. Open `index.html` in a modern browser
3. No build process or dependencies required

### File Descriptions

- **index.html**: Contains form structures and layout
- **styles.css**: Handles styling and dark theme
- **script.js**: Core functionality and adversary form logic
- **environment.js**: Environment form specific logic
- **form-toggle.js**: Handles form switching and scroll behavior

## Usage

1. Choose form type (Adversary/Environment)
2. Fill in required fields
3. Add features using "+ Add Feature" button
4. Click "Generate Markdown" to create stat block
5. Use "Download .md" to save output
6. "Clear" to reset form (auto-scrolls to top)

## Contributing

Feel free to submit issues and enhancement requests.

## License

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy...
