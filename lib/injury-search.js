// Match everyday terms to existing guides, without inferring a diagnosis.
const aliases = {
  pubalgia: 'ingle pelvis pubis aductor aductores',
  ciatica: 'espalda baja pierna gluteo ciatico',
  tendinitis: 'tendon rotula tendinopatia rodilla saltador',
  hombro: 'capsulitis adhesiva rigidez brazo',
  contractura: 'cuello cervical espalda musculo muscular tension trapecio',
  bursitis: 'hombro codo cadera rodilla bursa',
  condromalacia: 'rotula rotuliana rodilla',
  periostitis: 'espinilla pantorrilla tibia correr',
  epitrocleitis: 'codo golfista interno interna antebrazo',
};

const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const filler = new Set('a de del el en la las lo los mi mis me un una al tengo duele duelen dolor dolores siento molesta molestia molestias'.split(' '));

export function matchesInjury(item, query) {
  const words = normalize(query).match(/[a-z0-9]+/g) || [];
  const terms = words.filter(word => !filler.has(word));
  const index = normalize([item.name, item.area, item.zone, aliases[item.page], ...item.sports].join(' '));
  return terms.every(word => index.includes(word) || (word.endsWith('s') && word.length > 3 && index.includes(word.slice(0, -1))));
}
