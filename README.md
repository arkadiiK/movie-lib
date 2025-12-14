# 🎬 Movie Library App

A mobile application for searching, viewing details, and tracking movies.
Developed as a coursework project using modern web technologies and the **Capacitor** native runtime for Android.

## ✨ Features

* **🔍 Smart Search:** A unique algorithm that supports search by:
    * Movie title.
    * Actor name (displays movies they starred in).
    * Genre name (e.g., "Comedy", "Horror").
* **📱 Native Feel:** Uses **Ionic Web Components** to ensure a native-like interface look and feel (Material Design).
* **❤️ Wishlist (Offline):** Saves favorite movies to device storage using **Capacitor Preferences**. Works fully without an internet connection.
* **🔗 Social Sharing:** Integrated with the system "Share" menu to send movie links via messengers or social networks.
* **🌙 Dark Mode:** Stylish modern dark interface.

## 🛠 Tech Stack

* **Core:** JavaScript (ES6 Modules), HTML5, CSS3.
* **UI Framework:** @ionic/core (No Angular/React/Vue — Pure JS).
* **Build Tool:** Vite.
* **Mobile Engine:** Capacitor JS (Android platform).
* **API:** The Movie Database (TMDB) API v3.
* **Plugins:**
    * `@capacitor/preferences` — for local data storage.
    * `@capacitor/share` — for social sharing functionality.

## 🚀 How to Run

### Prerequisites
* Node.js (v16+)
* Android Studio (for APK build)

### Installation

1.  Clone the repository:
    ```bash
    git clone [https://github.com/arkadiiK/movie-lib.git](https://github.com/arkadiiK/movie-lib.git)
    cd movie-library-app
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the local development server:
    ```bash
    npx vite
    ```

### Building for Android

1.  Build web assets:
    ```bash
    npx vite build
    ```

2.  Sync with the Android project:
    ```bash
    npx cap sync
    ```

3.  Open in Android Studio:
    ```bash
    npx cap open android
    ```

---
*Developed by [Your Name]*