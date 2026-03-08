# Promptly AI - My Library

## Project Overview
Promptly AI is a single-file, client-side web application designed to help users manage, organize, and store their AI prompts. It provides a clean, modern interface for creating, searching, editing, and copying prompts. The application is built using standard web technologies (HTML5, CSS3, and Vanilla JavaScript) and persists data locally using the browser's `localStorage`.

### Main Technologies
- **HTML5/CSS3**: Used for structure and a responsive, modern UI (utilizing the Inter font family).
- **Vanilla JavaScript**: Handles all application logic, including state management, DOM manipulation, and data persistence.
- **LocalStorage API**: Used for storing prompt data directly in the user's browser, eliminating the need for a backend database for basic usage.

## Directory Overview
The directory contains the core application file and this instructional context file.

### Key Files
- `Prompt-lib.html`: The complete application. It contains the HTML structure, CSS styling, and JavaScript logic in a single file for easy portability and deployment.
- `GEMINI.md`: This file, providing project context and instructions for AI agents.

## Usage
To use the application:
1. Open `Prompt-lib.html` in any modern web browser.
2. **View Library**: Browse existing prompts in the grid view.
3. **Add Prompt**: Click the "+ Contribute!" button to open the two-step wizard.
4. **Search**: Use the search bar to filter prompts by title, category, or content.
5. **Manage**: Use the icons on each prompt card to copy the content, edit details, or delete the prompt.

## Development Notes
- **Data Persistence**: All data is stored in `localStorage` under the key `promptly_db`. Clearing browser data will remove all saved prompts.
- **Single-File Architecture**: The project is intentionally kept as a single file for simplicity. Any future enhancements should consider whether to maintain this structure or transition to a build-based setup (e.g., using Vite or Webpack) if complexity increases significantly.
- **Styling**: The UI uses CSS variables for easy theme customization (defined in the `:root` selector).
