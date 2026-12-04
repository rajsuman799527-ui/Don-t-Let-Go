# Horror Couple (2-player co-op horror) - kaise chalaye

Browser game (Three.js). Koi install nahi. Tablet/phone/PC ke browser mein chalta hai.

## Files
| File | Kya hai |
|---|---|
| `index.html` | Game ka shell. **Isi ko kholna hai.** Teeno scenes ko ek ke baad ek chalata hai |
| `menu.html` | Scene 0: menu, lobby, room code, bot mode |
| `forest.html` | Scene 1 + 2: jungle mein couple, monster, horse, teleport |
| `house.html` | Scene 3: ghar mein haath bandhe hue, rassi, phir ghoomna |
| `controller.html` | Sirf test ke liye: character ke walk/run/crouch wagairah dekhne ka playground |
| `config.js` | Multiplayer ki network settings (TURN server, agar zarurat pade) |
| `models/` | Saare 3D models (36 MB total) |

> Game ko **web server** se kholna padta hai. `index.html` par double-click karne se models load nahi honge.

## 1) Pehle apne tablet/PC par test karo
Termux (Android) mein:
```
pkg update && pkg install -y git python unzip
termux-setup-storage                      # ek baar, storage permission do
cd ~ && unzip ~/storage/downloads/horror-couple.zip -d horror-couple
cd horror-couple
python3 -m http.server 8080
```
Phir tablet ke browser mein kholo: `http://localhost:8080`

PC par: folder mein terminal kholo, `python3 -m http.server 8080`, phir `http://localhost:8080`.

**Akele test karne ke liye:** menu mein PLAY -> PLAY WITH BOT -> CONTINUE.

Tez test ke raaste (bot mode, menu skip):
- `http://localhost:8080/?start=forest` seedha jungle
- `http://localhost:8080/?start=house` seedha ghar
- `...?start=forest&scene2` seedha monster wala hissa (`&t=30` laga ke 30 sec se)
- `...?debug` FPS aur debug info dikhata hai

## 2) GitHub par daalna (aur free link banana)
1. github.com par naya **empty** repo banao (jaise `horror-couple`), README/gitignore mat jodo.
2. Personal Access Token banao: GitHub -> Settings -> Developer settings -> Personal access tokens -> Tokens (classic) -> `repo` permission. Wo token password ki jagah chalega.
3. Terminal mein (project folder ke andar):
```
git config --global user.name  "Tumhara Naam"
git config --global user.email "tumhara@email.com"
git init -b main
git add .
git commit -m "Horror Couple game"
git remote add origin https://github.com/TUMHARA-USERNAME/horror-couple.git
git push -u origin main
```
(username poochhe to GitHub username, password mein **token** paste karo.)

4. Repo -> **Settings -> Pages** -> Source: *Deploy from a branch* -> Branch: `main` / `(root)` -> Save.
5. 1-2 minute baad link milega: `https://TUMHARA-USERNAME.github.io/horror-couple/`. Ye link dono tablets par kholo.

Size: models 36 MB hain, sab files 100 MB limit ke andar hain, to Git LFS ki zarurat nahi. Naya model ya code badal ke dobara: `git add . && git commit -m "update" && git push`.

## 3) Multiplayer kaise kaam karta hai
- Koi game server nahi hai. **PeerJS (WebRTC)**: dono tablets seedha ek dusre se jude hote hain. PeerJS ka free cloud sirf shuruaat mein "introduce" karta hai (room code se).
- Host: PLAY -> CREATE GAME -> 4 akshar ka **room code** dikhta hai. Wo code doosre ko batao.
- Doosra: PLAY -> JOIN GAME -> code daalo.
- Host = **boy**, jo join kare = **girl**. Dono lobby mein dikhte hain. Sirf host ko CONTINUE dikhta hai.
- Connection menu se banta hai, aur poore game mein wahi chalta hai (forest ke baad ghar tak). Ghar mein dono ki rassi ka progress, HELP button aur positions isi connection se sync hote hain.
- Jungle wali movie (Scene 1+2) dono tablets par apni-apni chalti hai (dono dekhte hain, interact nahi karte), isliye thoda aage-peeche ho sakti hai.
- Dono tablets par **internet** chahiye. WiFi sabse achha rehta hai.

**Agar connect na ho** ("Could not connect"): kuch mobile-data networks seedha peer-to-peer rok dete hain. Tab ek TURN server lagao:
1. https://www.metered.ca/tools/openrelay/ (ya metered.ca ka free plan) se TURN ka host, username, password lo.
2. `config.js` kholo, neeche wale `//` hata ke apni values daalo, save karke `git push` karo.

## 4) Pehli baar chalane par ye dekhna
1. Menu mein room dikha? Lobby mein boy aur girl dono poore dikhte hain?
2. Jungle: couple raaste par chal raha hai? Boy ka walk theek lagta hai? Horse ka muh aage ki taraf hai?
3. Ghar: spawn kisi deewar ke andar to nahi? PULL button chal raha hai?

Tuning (URL ke aakhir mein lagao, code badalna nahi padta):
| Dikkat | Kya lagao |
|---|---|
| Boy ka ghutna/kohni ulta mud raha hai | `?flip=KNEE` ya `?flip=KNEE,ELBOW` (aur: LEG, ARM, LEAN, ANKLE, TWIST, HEAD) |
| Boy ke haath galat | `?arm=0.6` |
| Horse ulta/ghuma hua | `?hyaw=0` ya `?hyaw=90` aur `?hpitch=0` |
| Jungle ke ped chhote/bade | `?env=250` (chhota) / `?env=600` |
| Tablet slow | `?q=low` (jungle) aur `?quality=low` (ghar) |
| Ghar mein character deewar mein | `house.html` ke CONFIG mein `SPAWN_POS` / `SPAWN_YAW` (`?debug` coordinates dikhata hai) |

## Jo abhi nahi hai / dhyan rakho
- Girl ke model mein **skeleton nahi** hai, to uske haath-pair nahi hilte (poora sharir halka hilta hai). Walk-run ke liye rigged girl model chahiye (controller ready hai).
- Ghar abhi simple hai, free-roam sirf placeholder hai. Aage ka gameplay (puzzle, monster) baad mein.
- Models: apne GLB files ki license check karo agar game public release karna ho.
- Ye code tablet par chalakar poori tarah test nahi hua. Pehle `?debug` ke saath dekho aur dikkat batao.
