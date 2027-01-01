# MobApp Module 4

An interactive app for Module 4. Each lesson has live demos you can change, a quiz and a coding exercise that checks itself.

| Lesson | Slides | Exercise |
| --- | --- | --- |
| 1. Global state with Context | `Global_State_with_the_Context_API.pptx` | Write a cart with a reducer and a provider |
| 2. Supabase login and CRUD | `Supabase_Authentication_and_CRUD.pptx` | Add errors, rename and delete to a notes list |
| 3. Secure storage and security | `Secure_Storage_and_Mobile_Security_Basics.pptx` | Fix code that leaks a login |
| 4. Camera, location, notifications | `Expo_APIs_Camera_Location_and_Notifications.pptx` | Check in with your position |
| 5. Responsive design | `Responsive_Design_in_React_Native.pptx` | Make a grid fit every screen |

## Run it

This works on Windows, macOS and Linux. You need the [Node.js LTS version](https://nodejs.org) and a code editor.

Open a terminal in this folder:

```bash
npm install
npx expo start
```

Then pick one way to see the app:

| Where | Works from | How |
| --- | --- | --- |
| Android phone | Windows, macOS, Linux | Install Expo Go from the Play Store, then scan the QR code inside Expo Go |
| iPhone | Windows, macOS, Linux | Install Expo Go from the App Store, then scan the QR code with the Camera app |
| Android emulator | Windows, macOS, Linux | Install Android Studio, start a virtual device, then press `a` in the terminal |
| Browser | Windows, macOS, Linux | Press `w` in the terminal |
| iOS simulator | macOS only | Install Xcode, then press `i` in the terminal |

You do not need a Mac. **Use a real phone for this module.** The camera does not work on simulators. Secure storage and notifications do not work in the browser.

### If something goes wrong

- **The phone cannot connect.** Put the phone and computer on the same Wi-Fi. School networks often block this, so try a phone hotspot or run `npx expo start --tunnel`.
- **Windows asks about the firewall.** Allow Node.js on private networks.
- **PowerShell says "running scripts is disabled on this system".** Use Command Prompt or Git Bash instead, or type `npx.cmd` and `npm.cmd`.
- **Expo Go says the SDK version does not match.** Update Expo Go. This project uses SDK 58.
- **The app looks stuck on old code.** Stop the server with Ctrl+C and run `npx expo start --clear`.
- **The terminal shows an expo-notifications warning.** That is normal in Expo Go. Reminders still work.
- **The phone no longer asks for a permission.** You said no before. Turn it on in the phone's Settings, under Expo Go.
- **The app does not rotate.** Turn off the rotation lock on the phone.

## Supabase

You do not need an account for the lessons. The app uses the real `supabase-js` package with a practice server that runs inside the app. Use made-up emails and passwords there.

To connect the Notes app to your own project:

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL Editor, paste `supabase/notes.sql` and run it once.
3. For class projects, turn off **Confirm email** in the Authentication settings.
4. Copy `.env.example` and name the copy `.env`. In Windows Command Prompt: `copy .env.example .env`. On macOS, Linux or Git Bash: `cp .env.example .env`.
5. In your project, open **Connect**. Paste the URL and the **publishable** key into `.env`. Never paste the secret key or the service_role key.
6. Stop the server and run `npx expo start --clear`.

Git ignores `.env`. Keep it that way.

## How to study with it

1. Open a lesson and go through the steps. Predict the result before you change a demo.
2. Each demo shows the name of its file. Open it in `src/demos` and read how it works.
3. Take the quiz.
4. Open the **Exercises** tab and edit the file it names. Compare your version with the target in the preview.
5. Run the automatic check for that exercise.

Solutions are in `src/exercises/solutions`. Try the hints first.

## Tests

Keep the app running and open a second terminal in this folder.

```bash
npm test                # the example tests, runs again when you save
npm run check           # checks all five exercises
npm run check -- 01     # checks only exercise 1
```

The exercise checks fail at first. They pass when the exercise is done.

## Where things are

```
__tests__/          example tests
exercise-checks/    automatic checks for the exercises
supabase/           the SQL for your own project
src/
  app/              screens, with the Notes app in app/notes
  components/       buttons, fields and rows used everywhere
  content/          lesson text and quiz questions
  context/          ThemeContext, CartContext, AuthContext
  demos/            one file per interactive demo
  exercises/        the files you edit
  hooks/            useBreakpoint
  lib/              the Supabase client, secure storage, notifications
```

## For teachers

- To change lesson text or quizzes, edit the files in `src/content`. To add a step, add an object to `steps`.
- `npm run check:solutions` runs the checks against the sample solutions. All of them should pass.
- To hide the answers, delete `src/exercises/solutions`, then remove `Target` and the solution imports from `src/exercises/index.ts`, `src/exercises/previews.tsx` and `src/app/preview/[id].tsx`.
- The practice server is `src/lib/practice-server.ts`. It copies only the parts of Supabase that the lessons use.
- The lessons work without internet once the app is loaded. Only a student's own Supabase project needs it.
