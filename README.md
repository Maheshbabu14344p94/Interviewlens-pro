# InterviewLens Pro

InterviewLens Pro is an Expo React Native MVP for AI-assisted mock interviews. It lets candidates run 5-question interview sessions, receive detailed performance analysis, and track progress over time with locally stored history and analytics.

## Features

- Category-based mock interview sessions
- Five evaluation dimensions for every interview:
  - Confidence
  - Communication
  - Technical Knowledge
  - Clarity
  - Structure
- Overall interview score and candidate label
- Key strengths, improvement areas, and focus recommendations
- AI-enhanced answer suggestions
- History and analytics dashboard
- Local persistence with AsyncStorage
- Gemini API integration with a built-in offline fallback analyzer

## Run locally

```bash
npm install
npm run web
```

You can also run:

```bash
npm run android
npm run ios
```

## Gemini setup

To use live Gemini responses instead of the built-in fallback analyzer, create a `.env` file and add:

```bash
EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

If the key is missing or the API call fails, the app still works using local scoring logic so the MVP remains demoable.

## Project structure

```text
src
├── components
├── constants
├── screens
├── services
├── storage
├── types
└── utils
```
