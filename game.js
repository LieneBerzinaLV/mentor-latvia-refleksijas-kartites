const questions = [
  "Kā es jūtos pēc šīs tikšanās?",
  "Kura no emocijām šobrīd man ir visstiprākā?",
  "Kas man šodien sagādāja prieku?",
  "Kas man bija grūtākais?",
  "Kā mainījās mana sajūta tikšanās laikā?",
  "Kurā brīdī es jutos visvairāk iesaistīts/-a?",
  "Kad man bija viegli būt grupā?",
  "Kad man bija grūti būt grupā?",
  "Kas no citu teiktā man palika prātā?",
  "Kad es jutos sadzirdēts/-a?",
  "Ko jaunu es šodien pamanīju par sevi?",
  "Kas man izdevās labāk nekā citreiz?",
  "Ko es šodien iemācījos?",
  "Par ko es varu sevi uzslavēt?",
  "Kas šajā tikšanās reizē man bija svarīgi?",
  "Ko es paņemšu līdzi no šodienas?",
  "Kā šī pieredze var man noderēt ikdienā?",
  "Kas man lika aizdomāties?",
  "Ko es gribētu atcerēties arī vēlāk?",
  "Ko es gribētu izmēģināt nākamajā reizē?",
  "Ko es gribētu darīt citādi?",
  "Ko es vēlētos pateikt grupai?",
  "Kas man palīdzētu justies drošāk nākamajā tikšanās reizē?",
  "Ko es gaidu no nākamās nodarbības?",
  "Ja šī tikšanās būtu laikapstākļi — kādi tie būtu?",
  "Ja mana sajūta būtu krāsa — kāda tā būtu?",
  "Ja šī tikšanās būtu vārds — kāds tas būtu?",
  "Ja šī tikšanās būtu priekšmets — kas tas būtu?",
  "Ja es varētu sev kaut ko novēlēt, ko es sev novēlētu?"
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

const sourceOrder = questions.map((_, index) => index);
let order = sourceOrder.slice();
let position = 0;

function cardUrl(index) {
  const page = String(index + 2).padStart(2, '0');
  return `card-${page}.png`;
}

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
    const index = order[position - 1];
    image.alt = questions[index];
    image.hidden = false;
    fallback.hidden = true;
    fallback.textContent = questions[index];
    image.src = cardUrl(index);
    announcement.textContent = `${counter.textContent}. ${questions[index]}`;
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
  order = sourceOrder.slice();
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  position = 0;
  instruction.querySelector('details').open = false;
  render();
  announcement.textContent = 'Kārtis sajauktas. ' + counter.textContent;
});

shuffle.disabled = false;
render();
