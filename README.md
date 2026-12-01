# This Might Be A DOMb Idea

### 🔗 Live site: **[rickrieger.github.io/this-might-be-a-domb-idea](https://rickrieger.github.io/this-might-be-a-domb-idea/)**

My first **DOM** exercise at the **Code Immersives** bootcamp in New York City (**March 2021**). The page starts as plain HTML. [`main.js`](main.js) then changes it while it loads: colors, sizes, text, images and a new list item. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

The **DOM** (Document Object Model) is the browser's live version of the HTML page, as JavaScript objects. Every change in this exercise follows the same two steps: **find** an element, then **change** one of its properties.

```js
const paragraph = document.querySelector('p');   // 1. find the first <p>
paragraph.style.color = 'lightblue';              // 2. change it
```

| Step | Find it with | Change |
| --- | --- | --- |
| Paragraph color and text | `querySelector('p')` | `.style.color`, `.textContent` |
| Heading size | `querySelector('h1')` | `.style.fontSize = '48px'` |
| 13th item half transparent | `getElementById('item-13')` | `.style.opacity = '0.5'` |
| 3rd item's text | `getElementById('item-3')` | `.textContent = 'I say, "Hi!"'` |
| T. rex image, 300px high | `querySelectorAll('img')[0]` | `.src`, `.alt`, `.style.height` |
| My own image, 300px high | `querySelectorAll('img')[1]` | `.style.height`, `.className = 'rotate'` |
| New 16th item | `querySelectorAll('li')[15]` | `.className`, `.id = 'item-16'`, `.textContent` |

A few things to notice:

- **CSS property names become camelCase in JavaScript.** `font-size` in CSS is `.style.fontSize` in JS, because a `-` can't appear in a property name after a dot.
- **`querySelector` returns the first match; `querySelectorAll` returns all of them** in a list, so `[1]` is the second image.
- **The extra:** I gave my second image a `rotate` class. In [`style.css`](style.css), hovering over it spins it all the way around ("Hover over second picture to see something AmAzInG!").

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-01

My commits were "Finished the assignment" and then "ready" the next day. Every step worked except one, and that one wasn't my fault: the instructor's T. rex image link had gone dead.

**1. Replaced the dead T. rex image**

*Why:* the assignment's image, `tioxic.com/wp-content/uploads/trex_4.jpg`, now returns **404**, so the page showed a broken-image icon. It's replaced with a **public-domain** photo of the T. rex skeleton at the Smithsonian, saved in `images/` so it can't go dead again. The image also gets **alt text** (a description for screen readers), set from JavaScript like every other change. The old code also set the same `src` twice; the duplicate is gone.

Before:

```js
document.querySelector('img').src = 'http://www.tioxic.com/wp-content/uploads/trex_4.jpg'

document.querySelector('img').style.height = '300px';

document.querySelector('img').src = 'http://www.tioxic.com/wp-content/uploads/trex_4.jpg'
```

After:

```js
const trex = images[0];
trex.src = 'images/t-rex.jpg';
trex.alt = 'Tyrannosaurus rex skeleton at the Smithsonian National Museum of Natural History';
trex.style.height = '300px';
```

**2. Saved my second image in the repo, with alt text**

*Why:* it was hotlinked from Unsplash at **2850 pixels wide** (about 725 KB) just to be shown 300 pixels high, and its `alt` was empty. It's now a 900-pixel copy in `images/` (about 115 KB). It loads faster and won't break if the link changes. The alt text now says what it shows.

```html
<!-- before -->
<img src="https://images.unsplash.com/photo-1603756222062-...&w=2850&q=80" alt="">
<!-- after -->
<img src="images/mummers-saxophonist.jpg" alt="Costumed Mummers parade saxophonist in a feathered orange and pink outfit">
```

**3. The hover spin snapped back**

*Why:* the `transition` was inside `.rotate:hover`. So the picture spun smoothly when the mouse arrived, but the transition disappeared when the mouse left and the picture **snapped** back. Moving the transition to `.rotate` makes it spin back smoothly too. The old comment also said "Equal to rotateZ(45deg)" next to a 360-degree rotation, so I replaced it with an accurate one.

Before:

```css
.rotate:hover{
    transform: rotate(360deg);
    transition: transform 1s; /* Equal to rotateZ(45deg) */
}
```

After:

```css
.rotate {
    transition: transform 1s;
}

.rotate:hover {
    transform: rotate(360deg);
}
```

**4. Images fit on phones**

*Why:* at 300px high, both photos are about 450px wide, wider than most phones, so the page scrolled sideways. `max-width: 100%` keeps them on screen, and `object-fit: cover` trims the sides instead of squashing the picture. I checked at 360px wide: no sideways scroll, and both images still 300px high.

**5. Tidied `main.js`**

*Why:* `x = document.querySelectorAll('img')` was assigned without `const` or `let`, which creates a **global** variable. The same elements were looked up again and again. Now each element is found once and given a clear name (`paragraph`, `trex`, `secondImage`, `newItem`), with a comment for each assignment step. The text changes use **`textContent`** instead of `innerHTML`, since they're plain text: `innerHTML` would also treat any `<tags>` in the string as HTML. I also fixed the page title to "DOMb" to match the assignment.

Before:

```js
x = document.querySelectorAll('img');

x[1].style.height = '300px';

const y = document.querySelectorAll('li');

y[15].className = 'item';
y[15].id = 'item-16';

document.getElementById('item-16').innerHTML = "Won't get fooled again."

x[1].className = 'rotate';
```

After:

```js
const secondImage = images[1];
secondImage.style.height = '300px';
secondImage.className = 'rotate';

const newItem = listItems[15];
newItem.className = 'item';
newItem.id = 'item-16';
newItem.textContent = "Won't get fooled again.";
```

**6. Published it and added this README**

*Why:* the repo had no live site. It's now on GitHub Pages (link at the top). I checked in a browser that every assignment step applies.

## Image credits

- **T. rex skeleton**: [Tyrannosaurus Rex skeleton in the Dinosaurs hall, Smithsonian National Museum of Natural History](https://commons.wikimedia.org/wiki/File:Tyrannosaurus_Rex_skeleton_is_on_display_in_the_Dinosaurs_hall_at_the_Smithsonian%27s_National_Museum_of_Natural_History_in_Washington,_D.C..jpg). Smithsonian photo by John Gibbons, via Wikimedia Commons. **Public domain.** Resized to 960 pixels wide.
- **Mummers saxophonist**: from [Unsplash](https://unsplash.com/), used under the [Unsplash License](https://unsplash.com/license). Resized to 900 pixels wide.

---

## Original assignment (from the instructor)

### This Might Be A DOMb Idea

Your task (whether you choose to accept it or not?) is to manipulate the DOM in the following ways:

* Change the font color of the paragraph to light blue.
* Change the font size of the heading to 48px.
* Change the text of the paragraph to be the following Hipster Ipsum:

> Lorem ipsum dolor amet viral meh selfies drinking vinegar, intelligentsia poke flannel twee paleo enamel pin cray. Banjo celiac crucifix, kickstarter la croix air plant jianbing hashtag vinyl hell of man bun selvage schlitz banh mi. Tacos hella raclette quinoa blog, williamsburg adaptogen tbh. Hexagon af stumptown lumbersexual synth gentrify quinoa enamel pin celiac master cleanse. Truffaut typewriter shoreditch, semiotics iceland mixtape taxidermy umami distillery austin hashtag. Food truck synth wayfarers, street art banh mi actually authentic. Bitters tousled tattooed vegan neutra pug hell of fixie chia unicorn letterpress.

* Change the 13th item to be half transparent.
* Change the 3rd item's text to say:
> I say, "Hi!"
* Change the image below the list to be [this image](http://www.tioxic.com/wp-content/uploads/trex_4.jpg).
* Change that image's size to be 300 pixels high.
* Add a new image of your choice below or to the right of the other image, using HTML, and then, with JavaScript, make it 300 pixels high.
* Add a 16th `<li>` to the list. You can use the html file to write in the `li`, and then, with JavaScript, give it the same class as the others and an id that follows the others' numbering scheme.
* Give that `<li>` the following text:
> Won't get fooled again.


### Guidelines

Every change should be done via JavaScript.
