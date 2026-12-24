# Family Game Night · 가족 게임의 밤

A bilingual (English / 한국어) game show for the TV: ladder (사다리 타기), prize wheel, trivia, picture reveal, phone mind games and a prize ceremony.

## The laptop hosts, the phones play

Open the page on the laptop and put it on the TV. The laptop is the host: it picks the game, starts rounds, reveals answers and can fix scores. Every play is made on a phone: ladder moves, wheel spins, trivia and picture answers, mind games, prize picks and the tie breaker.

Phones join by scanning the QR code (or typing the room code) and entering a name. The **Join with phones (폰으로 참여하기)** button in the top bar opens the code and shows how many phones are connected out of the people in the game, like 2/4. If a player's phone dies on their turn, the host can press **Auto-play this turn (이번 차례 자동 진행)**, which plays that turn without the host choosing.

## Phone remote · 폰 리모컨

One person can run the night from their phone, so nobody has to walk to the laptop. On the laptop, open **Menu → Phone remote (폰 리모컨)** and tap their name, or tap 🎮 beside their name on the opening's join screen.

Their phone gets a strip at the bottom with the button that matters right now (Start, Reveal answer, Next question, Play again, Reveal the winners), and between games it lists every game to pick from. **🎮 More** holds the rest: how many questions, the timer, auto-play this turn, another game, how to play, finish, and handing the remote to someone else. They still play like everyone else, and the laptop's buttons keep working. During the opening the strip shrinks to a small 🎮 in the corner that can skip ahead.

## Trivia · 퀴즈

Choose how many questions on the first one (5, 10, 15, 20, 30 or all). The answer shows by itself once every connected phone has answered; **Reveal answer (정답 공개)** shows it sooner. After the last question the winners of that game come up, with **Play again (다시 하기)**.

## Before everyone arrives · 준비

Press **👥 Players (참가자)** on the home screen and type everyone's name. People tap their name on their phone later, so nobody has to type.

## The opening · 오프닝

Press **▶ New game (새 게임)**. You can do this before you share your screen, so nobody sees the home page.

1. **Welcome screen.** A snowy title screen with everyone's name on a present and its own song, which loops for as long as you need. The mouse and the small corner buttons (skip, sound, full screen, close) disappear when the mouse is still.
2. Press **Let the games begin! (게임을 시작하겠습니다!)** when everyone is sitting down. The Grinch steals the presents and the title, and smashes out through the TV (about 30 seconds).
3. **The QR code appears.** He is hiding in the phones. Everyone scans, taps their name, and presses **I'm ready (준비 완료!)**, which also checks that the phone's sound works. A guest who isn't on the list can type a name. The TV shows who is in. Someone isn't coming? Point at their name and press ×.
4. Press **Catch him! (잡으러 가자!)**. Each person taps him three times on their phone to get their present back, then everyone holds the button to light him up together (about a minute).
5. Each player gets a title card, and **Let's play! (시작하자!)** goes to the list of games.

**Space** (or the right arrow) moves the show along one step if anything gets stuck, and **Skip (건너뛰기)** jumps to the next part. Players without a phone catch him on the TV: click him or press Space. **Skip the show** on the welcome screen goes straight to joining. You can rehearse as often as you like. The title cards are in `RV_ROLES` in `js/screens/reveal.js`.

## How the night goes

1. After the opening, tap a game. Points from every game add up into one total for the night, shown at the top of the home screen.
2. For the next game, press the white **Home (처음으로)** button, top left, and tap another one. You don't need **New game** again: it starts the night over with scores at 0, and asks first if there are points to lose.
3. The first time you open a game, a 3-step **How to play (게임 방법)** card appears. Open it again any time from the **Menu (메뉴)**, top right. Language, scores, sound, full screen and settings are there too.
4. At the end of the night, press the gold **Finish (게임 끝내기)** button to go to the prize ceremony.

## Win list · 우승 기록

Every finished game adds a win for its champion (a shared crown gives each of them one). Press **🏆 Win list (우승 기록)** on the home screen or after the prize ceremony to see the total. New games, "Reset all scores to 0" and "Start over with samples" never clear it. Use **Fix the numbers (숫자 고치기)** there to add earlier wins or correct a mistake.

To start completely from scratch, press **Fresh start (새로 시작하기)** under **Settings → Backup & reset (백업 · 초기화)**. It clears player names, scores, the win list and every game in progress, after asking you to confirm. Your ladders and their stops, prizes, questions and photos stay. Everyone types their name again on their phone.

To keep the player names, press **Erase scores and win list (점수와 우승 기록 모두 지우기)** under **Settings → Backup & reset (백업 · 초기화)** or **Win list → Fix the numbers**. It sets every score to 0 and empties the win list. Players, prizes and questions stay.

- A game counts when the winners are revealed. Starting a new game without finishing the last one adds no win.
- Wins are kept by name, so use the same spelling each night.
- The list is saved in the host laptop's browser. Always host from that browser; a copy is included in the backup file under **Settings → Backup & reset (백업 · 초기화)**, along with your photos.

No sign-in needed on the phones. Players, prizes and questions can be changed under **Menu → Settings (메뉴 → 설정)**.

## Mind games · 두뇌 게임

Five quick games, all played with one or two big buttons on the phone. Before a round, the TV shows three short steps, the points, and a looping example with animal players. Each phone shows the rule too. A step plays by itself once every connected phone has answered, and nobody ever loses points.

| Game | How it works | Points |
|---|---|---|
| **Go or Stop (고! 스톱!)** | Flower cards are flipped one by one. Stop to keep your points, or go on and risk the storm card. | 1 per flower, up to 8 |
| **Yut race (윷놀이)** | Throw the sticks and race home on the traditional 29-station board. Stop exactly on the first or second corner, or the middle, and after your next throw you choose the shortcut or the long way. Land on someone to send them back. A yut, a mo or a catch throws again. | 5 for the first one home |
| **Glass bridge (유리 다리)** | Left or right? One side breaks, five times in a row. | 1 per safe step |
| **Odd or even (홀짝)** | One player hides 1 to 10 marbles and the others guess. The hider changes every round. | 1 per right guess; the hider gets 1 per wrong guess |
| **Minority wins (소수가 이긴다)** | Pick the side fewer people will pick. | 2 for the smaller side, 1 each for an even split |

If someone's phone has dropped out, the host's button at the bottom right always moves the game along, even when nobody has answered.

## The Grinch and the theme song · 그린치와 주제가

**The Grinch (그린치)** is a grumpy peppermint-striped beetle who pops up to gloat when someone loses a point, picks a wrong answer or runs out of time. He also makes surprise visits every minute or so, with his own voice and noises. Tap him to shoo him away.

The welcome screen has its own looping song. The theme song plays at the end of the opening and while you pick the first game, and fades out when you open a game (turn it all off with **Sound (소리)** in the menu). Its big finish plays for the champion. All the music and sounds are original and made in the browser, so there are no audio files.
