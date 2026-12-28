SnapVault – Photo Gallery

SnapVault is a simple, responsive photo gallery built with HTML, CSS, and JavaScript. It displays photos dynamically using data stored in a JSON file.

 Project Overview

The project demonstrates how a static website can organize and display images using a structured photo gallery.

Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Amazon S3 (planned deployment platform)

 Project Structure

```text
snapvault/
├── index.html
├── photos.json
├── css/
│   └── style.css
├── js/
│   └── script.js
├── photos/
│   ├── beach.jpg
│   ├── city.jpg
│   ├── forest.jpg
│   ├── mountain.jpg
│   ├── nature.jpg
│   └── sunset.jpg
└── SnapVault-gallery-preview.png
```

Features

- Displays six sample photos.
- Loads photo information dynamically from `photos.json`.
- Uses CSS Grid for a responsive gallery layout.
- Includes basic error handling when photos cannot be loaded.

 Running the Project Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html` with Live Server.
5. View the gallery in your browser.

 Deployment

Amazon S3 static website hosting is the planned deployment platform for this project.

Author

Adekeye Zainab
