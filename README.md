# Google Form Timer Add-on

A time limit addon for Google Forms that helps you conduct timed quizzes and exams with automatic form closure.

## Features

- **Set time limits** for forms (1-1440 minutes)
- **Real-time countdown timer** displayed in form description
- **Pause/Resume** timer functionality
- **Auto-close form** when time expires (stops accepting responses)
- **Warning notifications** before time runs out
- **Timer status view** to check current state

## Installation

1. Open your Google Form
2. Click **Extensions** → **App Script**
3. Delete any existing code in the script editor
4. Copy and paste the content from `appsscript.js`
5. Click **Deploy** → **New Deployment**
6. Select type: **Google Workspace Add-on**
7. Click **Deploy**

## Usage

After installation, a **Timer** menu appears in your Google Form:

### Setting Up
1. **Set Time Limit** - Enter duration in minutes (1-1440)
2. Timer shows countdown in form description

### During Quiz
- **Start Timer** - Begin the countdown
- **Pause Timer** - Pause the timer temporarily
- **View Status** - Check current timer state

### When Time Expires
- Timer stops automatically
- Form closes (stops accepting responses)
- Form description updated: "⏰ Form closed - Time expired"

## Setup Instructions

1. First, **Set Time Limit** (e.g., 15 minutes for a quiz)
2. Then click **Start Timer** to begin
3. Students see the countdown in the form
4. When time runs out, the form automatically closes

## Features in Detail

### Timer Display
- Shows in format: `⏱ Time Remaining: MM:SS`
- Appears in the form description section

### Automatic Actions
- When time expires, `setAcceptingResponses(false)` is called
- Form becomes view-only, no new responses accepted

### Warning System
- Shows warning when 10% of time remains
- Alerts students that time is running out

## Notes

- Timer runs server-side using Google Apps Script
- Form must be hosted on Google Forms
- Timer state persists during session
- To reuse form, click **Reset Timer** to reopen and clear settings

## Troubleshooting

**Timer not starting?**
- Make sure you've set a time limit first

**Timer paused?**
- Use **Start Timer** to resume from where it left off

**Want to restart?**
- Use **Reset Timer** to clear everything and start fresh
