const cards = [
  ["card-02.png","Kā es jūtos pēc šīs tikšanās?"],
  ["card-03.png","Kura no emocijām šobrīd man ir visstiprākā?"],
  ["card-04.png","Kas man šodien sagādāja prieku?"],
  ["card-05.png","Kas man bija grūtākais?"],
  ["card-06.png","Kā mainījās mana sajūta tikšanās laikā?"],
  ["card-07.png","Kurā brīdī es jutos visvairāk iesaistīts/-a?"],
  ["card-10.png","Kas no citu teiktā man palika prātā?"],
  ["card-11.png","Kad es jutos sadzirdēts/-a?"],
  ["card-12.png","Ko jaunu es šodien pamanīju par sevi?"],
  ["card-13.png","Kas man izdevās labāk nekā citreiz?"],
  ["card-14.png","Ko es šodien iemācījos?"],
  ["card-15.png","Par ko es varu sevi uzslavēt?"],
  ["card-16.png","Kas šajā tikšanās reizē man bija svarīgi?"],
  ["card-17.png","Ko es paņemšu līdzi no šodienas?"],
  ["card-18.png","Kā šī pieredze var man noderēt ikdienā?"],
  ["card-19.png","Kas man lika aizdomāties?"],
  ["card-20.png","Ko es gribētu atcerēties arī vēlāk?"],
  ["card-21.png","Ko es gribētu izmēģināt nākamajā reizē?"],
  ["card-22.png","Ko es gribētu darīt citādi?"],
  ["card-23.png","Ko es vēlētos pateikt grupai?"],
  ["card-24.png","Kas man palīdzētu justies drošāk nākamajā tikšanās reizē?"],
  ["card-25-tiksanas.png","Ko es gaidu no nākamās tikšanās reizes?"],
  ["card-26.png","Ja šī tikšanās būtu laikapstākļi — kādi tie būtu?"],
  ["card-27.png","Ja mana sajūta būtu krāsa — kāda tā būtu?"],
  ["card-28.png","Ja šī tikšanās būtu vārds — kāds tas būtu?"],
  ["card-29.png","Ja šī tikšanās būtu priekšmets — kas tas būtu?"],
  ["card-30.png","Ja es varētu sev kaut ko novēlēt, ko es sev novēlētu?"]
];

const instruction = document.querySelector('#instruction');
const question = document.querySelector('#question');
const image = document.querySelector('#question-image');
const fallback = document.querySelector('#question-fallback');
const counter = document.querySelector('#counter');
const progress = document.querySelector('#progress');
const announcement = document.querySelector('#announcement');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const shuffle = document.querySelector('#shuffle');

let order = cards.slice();
let position = 0;

function render() {
  const atInstruction = position === 0;
  instruction.hidden = !atInstruction;
  question.hidden = atInstruction;
  previous.disabled = atInstruction;
  next.disabled = position === order.length;
  progress.value = position;
  counter.textContent = atInstruction
    ? `Instrukcija · ${order.length} jautājumi`
    : `${position} / ${order.length}`;

  if (!atInstruction) {
    const [filename, questionText] = order[position - 1];
    image.alt = questionText;
    image.hidden = false;
    fallback.hidden = true;
    fallback.textContent = questionText;
    image.src = filename;
    announcement.textContent = `${counter.textContent}. ${questionText}`;
  } else {
    announcement.textContent = counter.textContent;
  }
}

image.addEventListener('error', () => {
  image.hidden = true;
  fallback.hidden = false;
});

function move(by) {
  position += by;
  render();
  if (next.disabled) previous.focus();
  if (previous.disabled) next.focus();
}

previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
shuffle.addEventListener('click', () => {
  order = cards.slice();
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  position = 0;
  instruction.querySelectorAll('details').forEach(section => { section.open = false; });
  render();
  announcement.textContent = 'Kārtis sajauktas. ' + counter.textContent;
});

shuffle.disabled = false;
render();
