// Every change below is made with JavaScript, as the assignment asks.
// Each block: find an element on the page, then change one thing about it.

const heading = document.querySelector('h1');
const paragraph = document.querySelector('p');
const images = document.querySelectorAll('img');
const listItems = document.querySelectorAll('li');

// Paragraph: light blue text
paragraph.style.color = 'lightblue';

// Heading: 48px
heading.style.fontSize = '48px';

// Paragraph: new text. textContent sets plain text; innerHTML would also
// read any HTML tags in the string, which isn't needed here.
paragraph.textContent = 'Lorem ipsum dolor amet viral meh selfies drinking vinegar, intelligentsia poke flannel twee paleo enamel pin cray. Banjo celiac crucifix, kickstarter la croix air plant jianbing hashtag vinyl hell of man bun selvage schlitz banh mi. Tacos hella raclette quinoa blog, williamsburg adaptogen tbh. Hexagon af stumptown lumbersexual synth gentrify quinoa enamel pin celiac master cleanse. Truffaut typewriter shoreditch, semiotics iceland mixtape taxidermy umami distillery austin hashtag. Food truck synth wayfarers, street art banh mi actually authentic. Bitters tousled tattooed vegan neutra pug hell of fixie chia unicorn letterpress.';

// 13th item: half transparent
document.getElementById('item-13').style.opacity = '0.5';

// 3rd item: new text (single quotes outside, so the double quotes inside need no escaping)
document.getElementById('item-3').textContent = 'I say, "Hi!"';

// First image: the T. rex, 300px high.
// The original image link (tioxic.com) went dead, so this uses a public-domain
// photo saved in the repo. alt text describes it for screen readers.
const trex = images[0];
trex.src = 'images/t-rex.jpg';
trex.alt = 'Tyrannosaurus rex skeleton at the Smithsonian National Museum of Natural History';
trex.style.height = '300px';

// Second image (added in the HTML): 300px high, and it spins on hover (see style.css)
const secondImage = images[1];
secondImage.style.height = '300px';
secondImage.className = 'rotate';

// 16th item (an empty <li> added in the HTML): same class as the others,
// the next id in the numbering scheme, and its text
const newItem = listItems[15];
newItem.className = 'item';
newItem.id = 'item-16';
newItem.textContent = "Won't get fooled again.";
