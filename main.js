

document.querySelector('p').style.color = 'lightblue';


document.querySelector('h1').style.fontSize = '48px';


document.querySelector('p').innerHTML = 'Lorem ipsum dolor amet viral meh selfies drinking vinegar, intelligentsia poke flannel twee paleo enamel pin cray. Banjo celiac crucifix, kickstarter la croix air plant jianbing hashtag vinyl hell of man bun selvage schlitz banh mi. Tacos hella raclette quinoa blog, williamsburg adaptogen tbh. Hexagon af stumptown lumbersexual synth gentrify quinoa enamel pin celiac master cleanse. Truffaut typewriter shoreditch, semiotics iceland mixtape taxidermy umami distillery austin hashtag. Food truck synth wayfarers, street art banh mi actually authentic. Bitters tousled tattooed vegan neutra pug hell of fixie chia unicorn letterpress.';


document.getElementById('item-13').style.opacity = '0.5';


document.getElementById('item-3').innerHTML = 'I say, "Hi!"';


// The original image link (tioxic.com) went dead, so this uses a public-domain
// photo saved in the repo. alt text describes it for screen readers.
document.querySelector('img').src = 'images/t-rex.jpg';
document.querySelector('img').alt = 'Tyrannosaurus rex skeleton at the Smithsonian National Museum of Natural History';


document.querySelector('img').style.height = '300px';

x = document.querySelectorAll('img');

x[1].style.height = '300px';

const y = document.querySelectorAll('li');

y[15].className = 'item';
y[15].id = 'item-16';

document.getElementById('item-16').innerHTML = "Won't get fooled again."

x[1].className = 'rotate';