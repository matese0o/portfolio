// Cross-stitch charts. x, o and g are three thread colours; a dot is bare cloth.
export const motifs: Record<string, string[]> = {
  matrix: ['xx.........xx', 'x...o...o...x', 'x..oo..o.o..x', 'x...o....o..x', 'x...o...o...x', 'x..ooo.ooo..x', 'x...........x', 'x..ooo.o.o..x', 'x....o.o.o..x', 'x...oo.ooo..x', 'x....o...o..x', 'x..ooo...o..x', 'xx.........xx'],
  goat: ['........o..o..', '.........oo...', '........xxxx..', '.......xxgxx..', '.......xxxxxx.', 'x.xxxxxxxxxx..', '.xxxxxxxxxx...', '.xxxxxxxxxx...', '.xxxxxxxxxx...', '..xxxxxxxxx...', '..xx.xx.xxx...', '..xx.xx.x.x...', '..oo.oo.o.o...'],
  chip: ['...o..o..o...', '...o..o..o...', '..xxxxxxxxx..', '..x.......x..', 'oox..ggg..xoo', '..x.g...g.x..', '..x.g.o.g.x..', 'oox.g...g.xoo', '..x..ggg..x..', '..x.......x..', '..xxxxxxxxx..', '...o..o..o...', '...o..o..o...'],
  quiz: ['.xxxxxxxxxxx.', 'x...........x', 'x....ooo....x', 'x...o...o...x', 'x.......o...x', 'x......o....x', 'x.....o.....x', 'x...........x', 'x.....o.....x', 'x...........x', '.xxxxx.xxxxx.', '....x.x......', '....xx.......'],
  washer: ['xxxxxxxxxxxxx', 'x.oo.....g.gx', 'xxxxxxxxxxxxx', 'x...........x', 'x...ooooo...x', 'x..o.....o..x', 'x..o..g..o..x', 'x..og.g.go..x', 'x..ogggggo..x', 'x...ooooo...x', 'x...........x', 'xxxxxxxxxxxxx', '.xx.......xx.'],
  box: ['xxxxxxxxxxxxx', 'x....ooo....x', 'x....ooo....x', 'x....ooo....x', 'xxxxxxxxxxxxx', 'x...........x', 'x...........x', 'x.......ggg.x', 'x.......ggg.x', 'x...........x', 'xxxxxxxxxxxxx'],
  bread: ['...xxxxxxx...', '..x.......x..', '.x..o..o...x.', 'x...o..o..o.x', 'x..o..o...o.x', 'x..o..o..o..x', '.x.......o.x.', '..x.......x..', '..x.g.g.g.x..', '..x.......x..', '..xxxxxxxxx..'],
  spark: ['......x......', '......x....o.', '.....xxx..ooo', '.....xxx...o.', '...xxxxxxx...', 'xxxxxxgxxxxxx', '...xxxxxxx...', '.....xxx.....', '.o...xxx.....', 'ooo...x......', '.o....x......'],
  shield: ['xxxxxxxxxxx', 'x.........x', 'x.......o.x', 'x......oo.x', 'x.o...oo..x', 'x.oo.oo...x', 'x..ooo....x', '.x..o....x.', '.x.......x.', '..x.....x..', '...xx.xx...', '.....x.....'],
  robot: ['......o......', '......x......', '..xxxxxxxxx..', '..x.......x..', '.xx.oo.oo.xx.', 'x.x.oo.oo.x.x', 'x.x.......x.x', '.xx.ggggg.xx.', '..x.......x..', '..xxxxxxxxx..', '.....x.x.....', '...xxxxxxx...'],
  bars: ['x..........o.', 'x.........ooo', 'x........o...', 'x...o...o.xx.', 'x..o.o.o..xx.', 'x.o...o...xx.', 'x......gg.xx.', 'x......gg.xx.', 'x..xx..gg.xx.', 'x..xx..gg.xx.', 'x..xx..gg.xx.', 'xxxxxxxxxxxxx'],
  switch: ['.ooo.....ooo.', '.o.o.....o.o.', '.ooo.....ooo.', '..x.......x..', '..xx.....xx..', '...xxxxxxx...', '...xg.g.gx...', '...xxxxxxx...', '..xx.....xx..', '..x.......x..', '.ooo.....ooo.', '.o.o.....o.o.', '.ooo.....ooo.'],
  globe: ['....xxxxx....', '..xx..o..xx..', '.x...ooo...x.', '.x..o.o.o..x.', 'x...o.o.o...x', 'x..o..o..o..x', 'xgggggggggggx', 'x..o..o..o..x', 'x...o.o.o...x', '.x..o.o.o..x.', '.x...ooo...x.', '..xx..o..xx..', '....xxxxx....'],
  badge: ['...xxxxx...', '..x.....x..', '.x...o...x.', '.x..ooo..x.', '.x...o...x.', '..x.....x..', '...xxxxx...', '..gg...gg..', '..gg...gg..', '..g.....g..'],
};

const letters: Record<string, string[]> = {
  m: ['', '', 'xxxxxxxxx.', 'xxxxxxxxxx', 'xx..xx..xx', 'xx..xx..xx', 'xx..xx..xx', 'xx..xx..xx', 'xx..xx..xx'],
  a: ['', '', '.xxxxx.', '.xxxxxx', '.....xx', '.xxxxxx', 'xx...xx', 'xxxxxxx', '.xxxxxx'],
  t: ['.xx..', '.xx..', 'xxxxx', 'xxxxx', '.xx..', '.xx..', '.xx..', '.xxxx', '..xxx'],
  e: ['', '', '.xxxxx.', 'xxxxxxx', 'xx...xx', 'xxxxxxx', 'xx.....', 'xxxxxxx', '.xxxxxx'],
  s: ['', '', '.xxxxx', 'xxxxxx', 'xx....', 'xxxxxx', '....xx', 'xxxxxx', 'xxxxx.'],
};
const word = [...'matese'].map((c) => letters[c]);
motifs.matese = Array.from({ length: 9 }, (_, y) =>
  word.map((l) => l[y].padEnd(Math.max(...l.map((r) => r.length)), '.')).join('.'));
motifs.m = letters.m.slice(2);
