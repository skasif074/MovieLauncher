CineVault is a lightweight self-hosted video streaming platform built with Node.js, HTML, CSS, and JavaScript. It automatically scans local folders, organizes videos into categories, and provides a modern Netflix-style interface for browsing and watching content directly from your browser.



Unlike traditional media servers, CineVault requires no database, no installation, and no configuration files. Simply place your videos into folders, start the server, and begin streaming.



The system automatically detects video libraries, supports watch history, resume playback, playlists, search, progress tracking, and responsive playback controls.



The server and UI are designed to run entirely on your local machine, making CineVault ideal for personal video collections, educational content, documentaries, courses, movies, and offline media libraries.





Why CineVault?



Managing a large collection of videos can quickly become difficult. Files are often spread across multiple folders, and remembering where you stopped watching can be frustrating.



CineVault solves this problem by automatically organizing your videos into a searchable library while tracking your viewing progress.



Benefits

Resume Where You Left Off

Automatically remembers the last position of every video and continues from that exact point when reopened.

Track Watch Progress

Displays viewing progress for each video, making it easy to identify partially watched content.

Recently Watched Section

Quickly access videos you've recently viewed without searching through folders.

Large Library Management

Ideal for users with hundreds or thousands of videos spread across multiple categories.

Automatic Organization

Converts ordinary folders into a structured media library with categorized icons and clean titles.

No Database Required

Everything works automatically using your existing folder structure and browser storage.

Offline & Private

All videos remain on your computer. No cloud uploads, subscriptions, or internet connection required.

Example Scenario



Imagine having:



500+ Movies

200+ Tutorials

100+ Documentaries

Multiple TV Series



Without CineVault, finding videos and remembering playback positions becomes difficult.



With CineVault:



✅ Videos are automatically organized into folders

✅ Search finds videos instantly

✅ Watch history is tracked automatically

✅ Resume playback works across sessions

✅ Progress bars show how much you've watched

✅ Recently watched videos are available from the home screen



Features

Video Library Management

Automatic folder scanning

Dynamic video library generation

Alphabetical folder sorting

Natural video file sorting

Clean video name formatting

Automatic folder categorization with icons

Supported Formats

MP4

MKV

WEBM

AVI

MOV

M4V

OGV

FLV

WMV

Streaming Engine

HTTP video streaming

Byte-range requests

Video seeking support

Large file playback

Fast loading and buffering

User Interface

Modern dark-themed design

Responsive layout

Sidebar navigation

Folder cards

Search functionality

Mobile-friendly interface

Fullscreen playback

Smart Playback Features

Resume from last position

Watch progress tracking

Watch history

Recently watched section

Auto-save playback progress

Completed video detection

Playlist navigation

Auto-play next video

Video Controls

Play / Pause

Skip forward 10 seconds

Skip backward 10 seconds

Volume control

Mute toggle

Playback speed control

Fullscreen mode

Progress scrubbing

Keyboard Shortcuts

Key Action

Space Play / Pause

← Rewind 10 seconds

→ Forward 10 seconds

↑ Volume Up

↓ Volume Down

Esc Close Player

Security

Path traversal protection

Hidden folder filtering

Node modules exclusion

Safe file access validation

Folder Structure
PlaintextMy Videos/
│
├── server.js
├── index.html
├── Start CineVault.bat
│
├── Movies/
│   ├── Movie 1.mp4
│   ├── Movie 2.mkv
│
├── Documentaries/
│   ├── History.mp4
│   ├── Space.mkv
│
├── Courses/
│   ├── Lesson 1.mp4
│   ├── Lesson 2.mp4
│
└── Wildlife/
    ├── Birds.mp4
    └── Ocean.mp4
⚙️ How It WorksBackend (Node.js)The server scans all subfolders beside server.js, detects supported video files, builds a video library JSON structure, serves video files over HTTP, supports byte-range streaming, and provides an API endpoint (GET /api/library).Frontend (Browser)The browser interface fetches the library from the server, displays folders and videos, tracks viewing history, saves playback positions, allows searching across all videos, and creates playlists automatically.🛠️ Installation & Setup1. Install Node.jsDownload and install from nodejs.org. Verify installation:Bashnode -v
2. Download CineVaultPlace server.js, index.html, and Start CineVault.bat in your video root folder.3. Create Video FoldersOrganize your videos into category folders (e.g., Movies/, Documentaries/, Courses/, Anime/).4. Start CineVaultOption A — Using Batch File: Double-click Start CineVault.bat. The script will check Node.js, verify server files, free port 3000 if necessary, start the server, and open the browser.Option B — Using Terminal:node server.js
**5. Open Browser**
Navigate to `http://localhost:3000`

## 🔌 API Reference

### Get Video Library
`GET /api/library`

**Response:**
```json
[
  {
    "name": "Movies",
    "icon": "🎬",
    "path": "Movies",
    "videos": [
      {
        "name": "Movie 1",
        "file": "Movie 1.mp4"
      }
    ]
  }
]
📊 Watch Progress SystemCineVault automatically stores:Current playback positionCompletion percentageLast watched videoWatch history timestamps[!NOTE]Data is stored locally in the browser using Local Storage. No database is required.🏷️ Auto Folder IconsFolder names automatically receive icons based on keywords:Folder NameIconFolder NameIconMovies🎬Sports⚽Wildlife🌿Cooking🍳Science🔬Education📚Music🎵Fitness💪Travel✈️Comedy😂📄 LicenseThis project is provided for personal and educational use. Modify and distribute according to your preferred license terms.
