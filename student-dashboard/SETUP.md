# Setup

Needs Node.js (LTS). In the project folder:

    npm install

Terminal 1 (sample API):

    npm run api

Terminal 2 (app):

    npx expo start          # scan the QR code with Expo Go
    npx expo start --web    # or run in the browser

## API address
The app calls http://172.16.100.244:3000/courses.
- Using the examiner's server: join the same network. You do not need `npm run api`.
- Using the sample API: your computer must have that IP, or you must change
  `API_URL` in `screens/HomeScreen.js` to your computer's IPv4 address
  (`ipconfig` on Windows). The phone and computer must share a network.

The courses in `server/db.json` are sample data.
A standalone Android build would also need cleartext HTTP enabled.
