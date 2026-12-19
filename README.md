# Recall — Flashcard Quiz App

**CodeAlpha App Development Internship | Task 1**

A mobile-first flashcard study app built with HTML, CSS and JavaScript. It supports creating, editing, deleting and studying flashcards. Data is saved locally in the browser using `localStorage`.

## Features
- Show question and reveal answer
- Previous / Next navigation
- Add, edit and delete flashcards
- Local persistence
- Responsive dark interface

## Run as a website
Install Node.js, then run:

```bash
npm install
npm install --save-dev vite
npm run start
```

## Package as an Android APK with Capacitor
You need Node.js and Android Studio installed.

```bash
npm install
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

In Android Studio, wait for Gradle sync, then use **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## GitHub
Create a public repository named:

`CodeAlpha_FlashcardQuizApp`

Upload the project source files. Do not upload passwords, signing keys, or private credentials.

## Notes
- The app starts with three sample cards.
- All user-created cards stay on the same device/browser storage.
- The APK must be built and tested on an Android device before submission.
