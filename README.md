# Family Game Night · 가족 게임의 밤

A bilingual (English / 한국어) game show for the TV: ladder (사다리 타기), prize wheel, trivia, picture reveal, phone mind games and a prize ceremony.

## The laptop hosts, the phones play

Open the page on the laptop and put it on the TV. The laptop is the host: it picks the game, starts rounds, reveals answers and can fix scores. Every play is made on a phone: ladder moves, wheel spins, trivia and picture answers, mind games, prize picks and the tie breaker.

Phones join by scanning the QR code (or typing the room code) and entering a name. The **Join with phones (폰으로 참여하기)** button in the top bar opens the code and shows how many phones are connected out of the people in the game, like 2/4. If a player's phone dies on their turn, the host can press **Auto-play this turn (이번 차례 자동 진행)**, which plays that turn without the host choosing.

## The big opening · 오프닝 쇼

A two-minute show for the first time the family sees the game. Press **🎁 The big opening (오프닝 쇼)** on the home screen, or open the page with `#reveal` at the end of the address so the home screen is never seen.

1. A wrapped present waits on the TV. Everyone scans the code, types their name, turns their sound up and presses **I'm ready (준비 완료!)**.
2. Press **Open the present (선물 열기)**. The Grinch steals the game, breaks out of the TV and hides in the phones. Each person taps him three times to get their present back.
3. Everyone holds the button on their phone to light him up together. Then each player gets a title card, and **Let's play (시작하자!)** opens the new game screen with everyone already joined.

**Space** (or the right arrow) moves the show along if anything gets stuck. Players without a phone catch him on the TV: click him or press Space. The title cards are in `RV_ROLES` in `js/screens/reveal.js`.

## How a game goes

1. Press **New game (새 게임)** at the top of the home screen.
2. Everyone scans the QR code and types their name. Then press **Next (다음)**, then tap a game.
3. The first time you open a game, a 3-step **How to play (게임 방법)** card appears. Open it again any time from the **Menu (메뉴)**, top right. Language, scores, sound, full screen and settings are there too.
4. The white **Home (처음으로)** button, top left, always takes you back to the game list. Points from every game add up into one total for the night, shown at the top of the home screen.
5. Press the gold **Finish (게임 끝내기)** button to go to the prize ceremony. From there, start a new game or go home.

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

If someone's phone has dropped out, the host's button at the bottom right moves the game along.

## The Grinch and the theme song · 그린치와 주제가

**The Grinch (그린치)** is a grumpy peppermint-striped beetle who pops up to gloat when someone loses a point, picks a wrong answer or runs out of time. He also makes surprise visits every minute or so, with his own voice and noises. Tap him to shoo him away.

The theme song starts with a new game and fades out when you open a game (turn it off with **Sound (소리)** in the menu). Its big finish plays for the champion. All the music and sounds are original and made in the browser, so there are no audio files.
