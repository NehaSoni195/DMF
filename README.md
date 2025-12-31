<<<<<<< HEAD
Fetal Movement Tracker App
Overview

This app allows users to track fetal movements during pregnancy and view previously saved sessions. It has three main screens: Home, Counter, and an Information Sheet.

Screens & Functionality

1. Home Screen

Displays a list of all previously saved fetal movement tracking sessions.

Requirements Implemented:

Shows past records including:

Date of session

Time taken to record 10 kicks (in minutes)

Records are stored in local storage

List persists even after the app restarts

The bookmarking feature (e.g., for articles) is static.

2. Counter Screen

Used to track fetal movements.

Requirements Implemented:

Timer starts at 00:00

User actions:

Save the session: Adds the session to local storage

Go back without saving: Discards the current session

Saved sessions appear on the Home Screen automatically.

3. Information Sheet (“i” Button)

An information icon in the UI.

Requirements Implemented:

Opens a bottom sheet or modal on tap

Displays bullet points explaining how to track fetal movements

Content matches the text provided in the Figma file

Local Data Storage

Each session is saved as a structured entry in local storage.

On app startup, all sessions are loaded, sorted by date/time.

Data is serialized for saving and parsed when retrieved.
=======
# DMF
>>>>>>> 0f1407fd4e59692d0634732e43025ab0cd360435
