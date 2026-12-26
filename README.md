#  MindMate – Offline Mental Wellness Assistant

A fully offline mental health support app built using **React Native + Expo**. Designed for those who want a safe, calming, and accessible way to:
-  Track moods daily
-  Journal thoughts
-  Practice breathing exercises
-  Stay secure with a PIN lock
-  Get AI-generated advice based on mood (optional)

## Screenshots

These React Native screens ran in a local web harness with fictional journal entries. The chart shows several check-ins on the same day.

| Daily check-in | Mood history | Journal entries |
| --- | --- | --- |
| ![Daily check-in](check-in.jpg) | ![Mood history](mood-chart.jpg) | ![Journal entries](journal-entries.jpg) |

## Run locally

Install the dependencies with `npm install`, then start Expo with `npx expo start`. Open the project on a compatible device or emulator. Start with the PIN screen, record a sample mood and review the history chart. Try a journal entry or a guided breathing session from the mood screen.

The core tracking and journal features use local device storage. Optional online advice can require a network connection. Use sample entries for demonstrations.

##  Features
- Mood tracker with history chart
- Lottie breathing animation
- Journal viewer for reflection
- PIN lock on app launch
- Works offline, no sign-up required

##  Built With
- React Native + Expo
- AsyncStorage
- react-native-chart-kit
- lottie-react-native
- OpenAI API (for mood advice, optional)

## Earlier mobile screenshots
![WhatsApp Image 2025-06-11 at 16 50 13_48a1bfd2](https://github.com/user-attachments/assets/9505fd89-9324-47bd-b826-6a229eef7f3c)
![WhatsApp Image 2025-06-11 at 16 50 12_0e3e3d83](https://github.com/user-attachments/assets/2eb6c67c-25e7-4a7b-b54b-c4aa7458bcef)
![WhatsApp Image 2025-06-11 at 16 50 12_7d644d8d](https://github.com/user-attachments/assets/d0b6733c-c470-4ea0-a889-a462cd331431)
![WhatsApp Image 2025-06-11 at 16 50 12_f80f0641](https://github.com/user-attachments/assets/a5dc84f6-9630-4719-8f02-b385519e3aca)


## 🛠️ Installation

```bash
npx create-expo-app MindMate
cd MindMate
# Add files and install packages
npx expo start
