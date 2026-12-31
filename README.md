# Endless combo

A band that never stops, improvising live in your browser. Good for work, study, or grooving to Latin for several days.

**[Play it here](https://jennygit-alt.github.io/endless_combo/)**

![Endless combo](preview.png)

## What it does

- **Nine styles:** bossa nova, jazz, jazz-hop, Latin, vaporwave, lofi, blues, funk and electro swing. Turn the record to pick one.
- **Nothing is recorded.** Every note is made up and synthesized as you listen.
- **Lick** drops The Lick into the solo. In Latin, it's El Lick.
- **Sample** plays a short tune with a beginning and an end.
- **Radio** fills the screen and moves between the styles in sets.
- **Game** has a story for every style (below), or **Falling notes**: play the drums, the bass or the solo of whatever the band improvises. No two rounds are the same.
- **The tray** at the bottom has moods, chords, instruments, a mixer and a stop timer.

Space plays or pauses, L calls The Lick, and Esc closes things. In the games, use Space, the arrows, or J, K and L. On an iPhone, check the silent switch if you hear nothing. Add the page to your home screen to use it like an app; after the first visit it also works offline.

## The nine stories

![The nine games](stories.jpg)

| Style | Game | What you do |
|---|---|---|
| Bossa nova | Shake well | A monkey runs a smoothie bar. Shake left and right, and catch the toucan's fruit with both hands. |
| Jazz | Copycat | A mouse in disguise copies the cat's phrases on low, mid and high. The club is for cats only. |
| Jazz-hop | The gentleman hops | A frog crosses a pond that is also a record. A snail calls the long jumps and quick skips. |
| Latin | Stay sharp | Cacti conga round a campfire. Learn the loop before the sandstorm hides it. |
| Vaporwave | Losing my marbles | A statue on roller skates turns the corners of a maze. Sometimes the tape skips. |
| Lofi | Don't wake the cat | No score. Land birds on the wires and they sing on every loop. |
| Blues | Mind the gap | Three hounds howl, evenly spaced. You are the fourth. |
| Funk | Nobody move | Play as many hits as the chicken calls, then freeze. |
| Electro swing | Bin there, dropped that | A raccoon DJ winds up a gramophone. Let go on the drop. |

If your taps feel late, especially on Bluetooth, use **Fix the timing** on the game card.

## How it works

No build step and no dependencies.

| File | What it is |
|---|---|
| `engine.js` | The band: harmony, bass lines, solos, drums, and every instrument's sound |
| `index.html` | The page: records, tray, picture, mixing, effects and the games |
| `sw.js`, `manifest.webmanifest`, `icon*` | Offline use and home screen |

To run it on your own computer, serve the folder and open http://localhost:8000:

```bash
python3 -m http.server
```

## Thanks

- **[Hello Foe](https://www.youtube.com/@HelloFoe)**, whose how-to videos taught this band nearly everything: the bossa bass that never changes, chords that avoid the 1, "repetition legitimizes", line clichés, the lofi birds, and El Lick, which was worked out by ear.
- The people who transcribed those videos.
- **Vektroid**, for what makes vaporwave tick.

This is a fan project. None of them are involved or have endorsed it. It borrows their advice, not their recordings or compositions.

Made with [Claude Code](https://claude.com/claude-code).
