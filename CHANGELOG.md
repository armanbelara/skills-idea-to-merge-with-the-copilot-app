# Changelog

All notable changes to Mona's Bookmark Manager are documented here.

## [1.0.0] - 2026-12-30

First release of the bookmark manager.

### Added

- Add a bookmark by pasting a URL; each one gets a short `mona-` slug.
- Saved bookmarks list showing each link with its slug.
- Copy button to copy a bookmark's slug to the clipboard.
- Clear all button, with a confirmation prompt, to remove every saved bookmark.
- Bookmarks persist in the browser with `localStorage` (no server or database).
- Friendly empty state and an inline message for invalid links.
- Unit tests for the bookmark logic.
- `ROADMAP.md` with planned features and known bugs and risks.

### Known issues

- Duplicate slugs can occur when re-adding a bookmark.
- Clearing browser storage removes all saved bookmarks.
