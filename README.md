# Snippets Sync

A Raycast extension that syncs snippets from a GitHub repository to Raycast.

## Features

- **Fetch snippets** from any GitHub repository
- **Sync to Raycast** using the built-in snippets extension
- **Configurable** repository and branch via preferences
- **Progress feedback** with toast notifications

## Installation

Install from the Raycast Store or build locally:

```bash
npm install
npm run dev
```

## Configuration

| Preference | Description | Default |
|------------|-------------|---------|
| GitHub Repository | Format: `owner/repo` | - |
| Branch | Branch to fetch from | `main` |

## Snippets Format

Your GitHub repository should contain a `snippets/snippets.json` file:

```json
[
  {
    "name": "Snippet Name",
    "text": "The snippet content with {{placeholder}} support",
    "keyword": ";trigger"
  }
]
```

## Usage

1. Create a GitHub repo with your `snippets/snippets.json`
2. Configure the extension with your repo name
3. Run "Sync Snippets from GitHub" in Raycast

## License

MIT
