# Laser Tag: Multiplayer

No installs needed. Everything is inside this folder.

## Folder structure (keep it exactly like this)
laser_tag_multiplayer/
  server.js        <- the game server (run this)
  ws-lite.js       <- built-in WebSocket code used by server.js
  package.json
  README.md
  public/
    index.html     <- the game page (served by server.js)

## Run it
1. Open a terminal in the laser_tag_multiplayer folder
2. node server.js        (or: npm start)
3. Open http://localhost:3002

Do NOT double-click index.html. The page needs the server running.

## Phones and tablets
Open the same link on your phone (Codespaces: use the public port 3002 link).
Left half of the screen = move stick. Right half = aim stick (fires while aimed).
Round button = your tank's ability. TANKS button = garage. Tap answers in the quiz panel.

## Quiz
Questions are IGCSE Mathematics, Physics, Computer Science and Chemistry. Difficulty rises as you earn quiz points (5 levels).
Maths, Physics and CS also use randomly generated numbers, so they don't repeat.
To add your own questions, edit the BANK list near the top of server.js: [level, subject, question, correct, wrong, wrong, wrong].

The server uses port 3002. To use another port: PORT=4000 node server.js

## Tanks, evolution and levels
Earn XP by damaging players, getting kills and answering quiz questions correctly.
There are 30 tanks in an evolution tree. At levels 2, 5, 9 and 13 a popup appears at the top of the screen
showing the tanks you can evolve into (with previews and abilities). Pick one and watch your tank turn white and
transform. Press T (or the EVOLUTION button) to see the whole tree: your path is gold, your next options glow.
Every tank has its own stats, look and ability (E, right-click, or the round button on phones).

To try everything fast: START_LEVEL=13 node server.js

## Admin
Set a secret key on the SERVER (never put it in index.html or config.js):
  ADMIN_KEY=mySecretKey node server.js
On Render: Environment -> add ADMIN_KEY. If you do not set one, a random key is printed in the server log each start.
In the game open the EVOLUTION tree, type the key in the box at the bottom and press Unlock admin.
Admins get: +500 XP, max level, god mode, full heal, and can tap ANY tank in the tree to become it.
Wrong keys are limited to 5 tries per connection.

## Putting the game on lasertanks.gt.tc
gt.tc is InfinityFree hosting. It can show web pages but cannot run Node.js, so the game is split in two:
1. WEBSITE: upload everything inside the public/ folder (index.html and config.js) to the htdocs folder of lasertanks.gt.tc.
2. GAME SERVER: run server.js on something that supports Node.js and WebSockets (GitHub Codespaces for testing,
   or a Node host such as Render, Railway or Fly.io - check their current free plans). Upload the whole folder there
   (start command: node server.js; the host sets the port automatically).
3. Open public/config.js (the copy on your website) and set the server address, for example:
     window.GAME_SERVER = "wss://your-server.onrender.com";
   Codespaces example: window.GAME_SERVER = "wss://yourname-3002.app.github.dev";  (port 3002 set to Public)
Use wss:// if your website is https. A page on https cannot connect to ws://.

## GitHub Codespaces
Run the command above, then open the Ports tab, find port 3002 and set
visibility to Public. Share that link with friends. Add ?room=abc to the
end of the link to put people in the same room.
