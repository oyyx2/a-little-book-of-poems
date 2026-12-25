<div align="center">

<sub>CHRISTMAS EVE &nbsp; · &nbsp; 2026</sub>

# A Little Book of Poems

*Fifteen poems, a little snow, and a place to read aloud.*

[Open the collection](https://a-little-book-of-poems.pages.dev/) &nbsp; · &nbsp; [A Christmas Letter · Short film](https://github.com/oyyx2/a-little-book-of-poems/releases/tag/v1.0.0)

</div>

[![A shepherd carries a lantern home beneath Sappho’s Evening Star.](evening-star-2026.jpg)](https://a-little-book-of-poems.pages.dev/)

Every Christmas Eve, my friends and I used to gather at Acme Bookstore to read poetry aloud and make a little anthology.

This year I couldn’t make it back. So I made a place we could visit from wherever we happened to be.

There’s a moment I love when someone reads a poem aloud. A syllable travels across centuries and finds a home in a voice I know.

## Stay for the snow

Choose a poem and give it a little time. Snow will begin to gather on the letters. Brush it away with your cursor or fingertip. Move slowly across the scene and the branches shift against the hills.

Use **←** and **→** to wander, swipe on the scenery, or open **Poems** to choose a title. **Music** plays *Winter Nocturne*. It starts in silence, in case someone is reading.

[![A red bridge, a warm pavilion and a clay stove in the snow beside Bai Juyi’s poem 问刘十九.](winter-invitation-2026.jpg)](https://a-little-book-of-poems.pages.dev/#1)

The second scene is an invitation. Snow is coming. The wine is new, the stove is lit. Will you stay for a cup?

## Behind the paper theatre

Each scene is assembled from illustrated cutouts standing at different depths. A small change in perspective lets a nearby branch move across a distant roof. The snow has its own idea of the landscape. It reads the shapes of the letters, so a line of verse can hold a drift.

| File | What lives here |
| --- | --- |
| [theatre.js](theatre.js) and [theatre.css](theatre.css) | The stage, the placement of each cutout and the way it unfolds |
| [flakes.js](flakes.js) | The night sky, falling snow, letter shapes and the brush gesture |
| [poems.js](poems.js) | The reading order, texts, excerpts and links to full poems |
| [scene.js](scene.js) | Navigation, the reader, music and personal copies |
| [index.html](index.html) and [snow.css](snow.css) | The page, typography and responsive layout |

### Run it locally

The site is plain HTML, CSS and JavaScript. The artwork, fonts and music are bundled here. No build step, account or API key is needed.

```sh
git clone https://github.com/oyyx2/a-little-book-of-poems.git
cd a-little-book-of-poems
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). For a first experiment, change the depth of the stove in the second scene of `theatre.js`. The first five entries in each cutout are its image ID, horizontal centre, depth, width and height.

Some poems appear as excerpts. **Read in full** opens the linked source. **Personal edition** lets you add a copy for your own reading. It stays in that browser’s local storage.

## A Christmas Letter

The [companion film](https://github.com/oyyx2/a-little-book-of-poems/releases/download/v1.0.0/A-Christmas-Letter-2026.mp4) begins on a sheet of ivory paper. A vine curls into an eye, a sleigh draws a tree in gold thread, and the letter opens into the same three-dimensional scenes you can explore here.

Made with the help of AI for the code, illustrations, animation and original soundtrack.

## Credits and permissions

The website code is available under the [MIT License](LICENSE). The poems and translations retain their respective rights and public-domain status. The illustrations, screenshots, music and film are outside the code licence. Check the rights for individual works before reusing them.

Cormorant Garamond is by the Cormorant Project Authors and is distributed under the [SIL Open Font License](OFL.txt).

---

<div align="center">
<em>Perhaps my favourite use of new technology is keeping old traditions alive.</em>
</div>
