# Daggerheart TTRPG Stats Block Generator

A web-based tool for generating formatted stat blocks for the Daggerheart TTRPG system.

## Features

- Generate stat blocks for both Adversaries and Environments
- Dark theme support
- Dynamic feature addition
- Markdown output generation
- Download stat blocks as .md files
- Responsive design
- Form state persistence
- Auto-scroll functionality

## Usage

1. Select your desired form type (Adversary or Environment)
2. Fill in the required fields
3. Add features as needed using the "+ Add Feature" button
4. Click "Generate Markdown" to see the formatted output
5. Use "Download .md" to save your stat block
6. "Clear" button resets the form and scrolls to top

### Adversary Form Fields

- Name
- Tier & Type
- Description
- Motives & Tactics
- Health/Armor/BAT Stats
- Dynamic Features

### Environment Form Fields

- Name
- Tier & Type
- Description
- Impulses
- Difficulty
- Potential Adversaries
- Dynamic Features

## Development

Built with vanilla JavaScript, HTML, and CSS. No dependencies required.

### File Structure

```
└── DaggerheartTrpgStatsBlock/
    ├── index.html
    ├── styles.css
    ├── script.js
    ├── environment.js
    └── form-toggle.js
```

### Key Components

- Form switching mechanism
- Dynamic feature management
- Markdown generation
- Dark theme support
- Smooth scrolling
- File download functionality

## Browser Support

- Modern browsers with ES6+ support
- Dark mode detection support
- Local storage capability

## Contributing

Feel free to submit issues and enhancement requests.

## License

[Your chosen license]
