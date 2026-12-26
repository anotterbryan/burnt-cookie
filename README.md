# Burnt Cookie

A family game night you can play together on one device or apart on your own.

Ten games: Spin the Cookie, Variety Mix, Bake-Off, Mini Crossword, Go Fish, Quick Quiz, Family Table, Stump Each Other, Bake Together and Picture Puzzle. Themes: Everyday, Hanukkah, Christmas or Both.

## Files

- `content.js`: words, clues, trivia, phrases, jokes and dares. Edit this to add your own.
- `games.js`: the rules of each game
- `app.js`: screens, saving and playing apart
- `art.js`: every picture, drawn in code
- `sw.js`: turn alerts
- `words.json`: the dictionary

It's a plain website with no build step, hosted on GitHub Pages. Matches are saved in Supabase. The key in `app.js` is a public key by design: the tables are closed, and moves go through functions that check who you are and whether it's your turn.

This repository is public, so keep real family stories out of `content.js`. Use Stump Each Other for inside jokes, since those stay in your match.

Known limit: a match's full state is sent to its players' devices, so a determined player could peek with developer tools. We trust our families.
