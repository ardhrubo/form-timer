# Google Form Timer

A simple, reliable timer addon for Google Forms to conduct timed quizzes and exams.

## Features

- ⏱ Set time limits (1-1440 minutes)
- ▶️ Start, pause, and reset timer
- ⚠️ Warning when time is running out (10% threshold)
- ⏰ Auto-close form when time expires
- 📊 View current timer status
- 📁 Modular code structure

## Installation

1. Open your Google Form
2. Click **Extensions** → **App Script**
3. Delete existing code and paste content from `appsscript.js`
4. Click **Deploy** → **New Deployment**
5. Select type: **Google Workspace Add-on**
6. Click **Deploy**

## Usage

1. **Set Time Limit** - Enter duration in minutes
2. **Start Timer** - Begin countdown immediately
3. **Pause Timer** - Pause if needed (menu option available)
4. **View Status** - Check current timer state
5. **Reset Timer** - Clear and restart

When time expires, the form automatically closes and stops accepting new responses.

## File Structure

```
form-timer/
├── appsscript.js         # Main script (combined modules)
├── manifest.json         # Google Apps Script configuration
├── README.md             # This file
├── docs/                 # Documentation files
│   └── setup.md
├── tests/                # Test files
│   └── timer.test.js
└── src/                  # Modular source files (for development)
    ├── config.js         # Configuration constants
    ├── utils.js          # Helper functions
    ├── timer.js          # Timer operations
    └── setup.js          # Setup and reset functions
```

## Configuration

The addon uses these settings:
- **Warning threshold**: 10% of total time
- **Update interval**: 1 second
- **Time limit range**: 1-1440 minutes

## License

MIT
