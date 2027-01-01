// Fixed, hand-drawn accessories. No visitor text is interpolated into this SVG.
const gear = {
  identityBadge: '<g transform="rotate(-9 40 14)"><rect x="23" y="5" width="34" height="20" rx="4" fill="#f4fbff"/><rect x="35" y="2" width="10" height="6" rx="2" fill="#70e1cf"/><circle cx="33" cy="13" r="3" fill="currentColor" stroke="none"/><path d="M28 20q5-7 10 0Z" fill="currentColor" stroke="none"/><path d="M42 13h10m-10 5h7" fill="none" stroke-width="2"/></g>',
  forumChat: '<path fill="#71dfbe" d="M25 4H54V19H39L30 26V19H25Z"/><path d="M32 10H47M32 14H40" fill="none"/><path fill="#ffbd59" d="M47 16Q42 10 47 9Q50 8 52 11Q55 7 58 10Q61 13 57 17L52 22Z"/>',
  foldedMap: '<path fill="#bdebd4" d="M21 8L33 3L47 8L59 3V21L47 26L33 21L21 26Z"/><path d="M33 3V21M47 8V26" fill="none"/><path fill="#ff965e" d="M40 18Q31 8 40 6Q49 8 40 18Z"/><circle cx="40" cy="10" r="1.5" fill="#fff" stroke="none"/>',
  atlasGlobe: '<circle cx="40" cy="14" r="12" fill="#80caff"/><g fill="none" stroke-width="1.4" transform="rotate(18 40 14)"><ellipse cx="40" cy="14" rx="6" ry="12"/><path d="M28 14H52M30 8H50M30 20H50"/></g><circle cx="47" cy="10" r="3" fill="#ff6545"/>',
  cloudWings: '<path fill="#a5edf4" d="M30 24Q15 27 10 8L32 16M50 24Q65 27 70 8L48 16"/><path fill="#fff" d="M30 25a8 8 0 0 1 0-16 11 11 0 0 1 20 0 8 8 0 0 1 0 16Z"/>',
  aiBook: '<path d="M20 7Q31 3 40 11Q49 3 60 7V23Q49 19 40 26Q31 19 20 23Z" fill="#a9d8ff"/><path d="M40 11V26M26 12L34 14M46 14L54 12" fill="none"/>',
  maywindRadio: '<path d="M27 11L49 2" fill="none"/><rect x="22" y="9" width="36" height="17" rx="4" fill="#ff713e"/><circle cx="33" cy="17.5" r="5" fill="#fff4d6"/><path d="M43 15H53M43 20H49" fill="none"/>',
  dumbbell: '<path d="M15 15H65" stroke-width="5"/><path fill="#bcfa36" d="M20 7H27V23H20ZM53 7H60V23H53Z"/><path fill="currentColor" d="M27 4H33V26H27ZM47 4H53V26H47Z"/>',
  communeStar: '<path d="M40 2L45 10 56 12 48 19 50 28 40 23 30 28 32 19 24 12 35 10Z" fill="#ffda62"/><path d="M19 5V12M15 9H23M61 14V21M57 18H65" stroke="currentColor"/>',
  ideaBulb: '<path d="M36 22V19A9 9 0 1 1 44 19V22Z" fill="#ffda46"/><path d="M36 25H44M40 21V15L37 12M40 15L43 12M25 12H21M55 12H59M29 4L26 1M51 4L54 1" fill="none"/>',
  museumPediment: '<path fill="#f3dfb1" d="M23 11L40 2L57 11V13H23ZM26 23H54V26H26Z"/><path d="M29 14V22M36 14V22M44 14V22M51 14V22" stroke="currentColor" stroke-width="4"/><circle cx="40" cy="8" r="2" fill="currentColor"/>',
  buildHelmet: '<path d="M21 22Q21 5 40 5Q59 5 59 22Z" fill="#ff9636"/><path d="M36 15V4Q40 2 44 4V15" fill="#ffc657"/><rect x="18" y="19" width="44" height="6" rx="3" fill="#ffbe49"/>',
  postCap: '<path fill="#2979c2" d="M18 13Q40 -7 62 13L56 22H24Z"/><path fill="#193d62" d="M23 20H57Q54 29 40 27Q26 29 23 20Z"/><rect x="33" y="8" width="14" height="10" rx="2" fill="#ffe8ad"/><path d="M34 10L40 14 46 10" fill="none" stroke-width="1.5"/>',
  benchBars: '<path d="M20 23H60" fill="none"/><path fill="#a7dfff" d="M24 23V15H32V23Z"/><path fill="#7fa8ff" d="M36 23V10H44V23Z"/><path fill="currentColor" d="M48 23V4H56V23Z"/>',
  graphNodes: '<path d="M26 18L40 6 54 18 26 18M40 6V25" fill="none"/><circle cx="26" cy="18" r="5" fill="#70dfca"/><circle cx="40" cy="6" r="4" fill="#ffbf6e"/><circle cx="54" cy="18" r="5" fill="#adc4ff"/>',
  ballot: '<path d="M28 12H52L56 18V27H24V18Z" fill="#94e0d3"/><path d="M24 18H56" fill="none"/><rect x="31" y="2" width="18" height="15" rx="2" fill="white"/><path d="M36 9L39 12 45 6" fill="none" stroke="currentColor" stroke-width="3"/>',
  simGamepad: '<path d="M27 7H53L58 22L54 25L47 20H33L26 25L22 22Z" fill="#ffdc54"/><path d="M29 14H37M33 10V18" fill="none"/><circle cx="46" cy="15" r="2" fill="#558ddb"/><circle cx="51" cy="12" r="2" fill="#ef7163"/>',
  ricebowl: '<path fill="white" d="M22 15Q21 6 30 7Q38 -2 45 6Q56 3 58 15Z"/><path fill="#ff8855" d="M20 14H60Q55 29 40 29T20 14Z"/><path d="M32 19Q40 23 48 19" fill="none" stroke="white"/>',
  campusClock: '<path d="M29 24V11L40 2L51 11V24Z" fill="#f3ce85"/><path d="M25 12L40 2L55 12Z" fill="currentColor"/><circle cx="40" cy="18" r="6" fill="#fffdf5"/><path d="M40 14V18L43 20" fill="none" stroke-width="1.8"/>',
  oppCompass: '<circle cx="40" cy="15" r="12" fill="#daedff"/><path d="M47 8L42 17 33 22 38 13Z" fill="#2865ee"/><path d="M47 8L42 17 38 13Z" fill="#ff8245"/>',
  lostLens: '<path d="M47 20L57 29" stroke="currentColor" stroke-width="7"/><circle cx="37" cy="14" r="11" fill="#a2dcff"/><path d="M31 14Q31 8 37 8" stroke="white" fill="none"/>',
  rosette: '<path fill="currentColor" d="M40 2l5 4 6-1 1 6 4 5-5 4-1 6-6-1-5 4-4-5-6 1-1-6-4-5 5-4 1-6 6 1Z"/><path d="M36 11v2m8-2v2m-10 3q6 9 12 0" stroke="white" fill="none"/>',
  deskLamp: '<path d="M31 25H52M43 25L50 8 38 5" fill="none"/><path d="M29 4H40L44 16H23Z" fill="#f5d894"/><path d="M32 18L31 21M37 18L38 21"/>',
  relayPlane: '<path d="M17 14L62 2 51 27 38 18 30 25 31 17Z" fill="#b6eddc"/><path d="M31 17L62 2 38 18 30 25Z" fill="#16856d"/>',
  speech: '<path d="M25 4H55Q60 4 60 9V17Q60 22 55 22H42L33 28V22H25Q20 22 20 17V9Q20 4 25 4Z" fill="#d7d1ff"/><path d="M31 13H32M40 13H41M49 13H50" stroke-width="4"/>',
  passkey: '<path fill="currentColor" d="M36 12H57V22H51V18H45V22H39V18H36Z"/><circle cx="28" cy="15" r="10" fill="#97e4d1"/><circle cx="28" cy="15" r="3" fill="#fff"/>',
  desktop: '<rect x="25" y="4" width="30" height="19" rx="3" fill="#c9d5fb"/><path d="M28 7H52V19H28Z" stroke="none" fill="currentColor"/><path d="M30 17L37 11 43 15 49 10" stroke="white" fill="none"/><path d="M35 26H45"/>',
  flag: '<path d="M30 23V4" stroke-width="4"/><path d="M31 5Q40 0 47 6Q52 10 60 6V17Q52 21 46 17Q38 13 31 17Z" fill="currentColor"/><path d="M39 8V13M48 11V16" stroke="white"/>',
  conductor: '<path d="M18 15L22 7 40 3 58 7 62 15 56 21H24Z" fill="currentColor"/><path fill="#182843" d="M22 18H58Q55 26 40 26Q25 26 22 18Z"/><path d="M25 16H55" stroke="#ffce54"/><circle cx="40" cy="10" r="3" fill="#ffce54" stroke="none"/>',
  rooftopCat: '<path d="M25 22 26 4 35 10Q40 8 45 10L54 4 55 22Q40 28 25 22Z" fill="#ffba64"/><path d="M30 16q2 3 5 0m10 0q2 3 5 0M39 19h2M39 10v3" fill="none"/>',
  compass: '<circle cx="40" cy="15" r="12" fill="white"/><path d="M33 22L37 12 47 8 43 18Z" fill="#f78a68"/><path d="M33 22L37 12 43 18Z" fill="#6b91fa" stroke="none"/>',
  headphones: '<path d="M7 47V35C7 -4 73 -4 73 35V47" fill="none" stroke-width="5"/><path d="M20 14Q40 0 60 14" stroke="currentColor" stroke-width="6"/>',
  flask: '<path d="M35 5H45V12L54 24Q55 28 51 28H29Q25 28 26 24L35 12Z" fill="#fff"/><path d="M30 24L34 18 47 18 51 24Z" fill="#55dfba" stroke="none"/><circle cx="53" cy="9" r="3" fill="#7fffd9"/>',
  graduate: '<path d="M17 13L40 3 64 13 40 24Z" fill="#354366"/><path d="M25 17V25Q40 32 55 25V17L40 23Z" fill="currentColor"/><path d="M60 14V24" stroke="#ffcd51" stroke-width="4"/>',
  goggles: '<path d="M15 23Q40 9 65 23" stroke-width="6"/><g fill="#93e6ff" stroke-width="4"><circle cx="30" cy="19" r="9"/><circle cx="50" cy="19" r="9"/></g><path stroke="white" d="M26 19L30 15M46 19L50 15"/>',
  quill: '<path fill="#ffcc6a" d="M46 26Q40 8 68 3L65 12 59 15 63 16Q58 26 46 26Z"/><path d="M43 29L59 12"/>',
  press: '<path d="M15 24L20 8 60 8 65 24Z" fill="currentColor"/><path fill="white" d="M26 23V4H54V23Z"/><path d="M32 10H48M32 16H42"/>',
  code: '<rect x="20" y="6" width="40" height="21" rx="6" fill="#17263d"/><path d="M33 12L27 16 33 20M47 12L53 16 47 20M42 10L38 22" stroke="#8ef0d6" fill="none"/>',
  terminal: '<rect x="23" y="4" width="34" height="23" rx="5" fill="#13293d"/><path d="M30 10L36 16 30 21M41 21H49" fill="none" stroke="#affb9a"/>',
  music: '<path d="M32 22V8L53 4V19M32 13L53 9" fill="currentColor"/><g fill="currentColor"><ellipse cx="27" cy="22" rx="6" ry="5"/><ellipse cx="48" cy="19" rx="6" ry="5"/></g>',
  beret: '<path d="M40 8L45 3" stroke-width="5"/><path fill="currentColor" d="M12 24C-1 6 54 -2 65 18Q54 15 12 24Z"/><path d="M18 23Q28 18 62 18" stroke-width="5"/>',
  wrench: '<path fill="#b6dbeb" d="M47 27L56 16Q51 4 63 3L61 10 66 13 72 9Q75 20 63 21L54 31Z"/>',
  letter: '<g transform="rotate(-10 40 17)"><rect x="24" y="5" width="32" height="21" rx="3" fill="white"/><path d="M25 7L40 18 55 7" fill="none" stroke="currentColor"/></g>',
  pulse: '<path d="M15 17H29L35 5 43 27 49 11 53 17H65" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="67" cy="17" r="4" fill="#6cffa5"/>',
  friends: '<path fill="#fbc166" d="M14 5H43Q46 5 46 8V20H29L24 25 23 20H14Z"/><path fill="currentColor" d="M35 11H65V25H58V30L51 25H35Z"/><path d="M42 18H57" stroke="white"/>',
  neural: '<path d="M40 25L23 12 40 6 57 12Z" fill="none"/><path d="M40 6V25"/><g fill="currentColor"><circle cx="23" cy="12" r="5"/><circle cx="40" cy="7" r="5"/><circle cx="57" cy="12" r="5"/></g>',
  antennae: '<path d="M26 23L17 9M54 23L63 9"/><g fill="#ffc255"><circle cx="17" cy="9" r="6"/><circle cx="63" cy="9" r="6"/></g>',
  wings: '<path d="M24 27Q6 30 3 7L15 15 15 9 27 21M56 27Q74 30 77 7L65 15 65 9 53 21" fill="#c1edff"/>',
  cloud: '<path fill="#ecfbff" d="M22 24C11 20 19 8 27 12C28 0 48 0 50 12C65 5 69 26 54 25Z"/>',
  ear: '<path fill="#80e3cf" d="M16 28Q11 14 18 5Q30 11 31 22M64 28Q69 14 62 5Q50 11 49 22"/><path d="M31 20Q48 -1 58 12L52 13 58 19 43 24Z" fill="#ffdb70"/>',
  pin: '<path fill="currentColor" d="M40 28L30 16A11 11 0 1 1 50 16Z"/><circle fill="white" stroke="none" cx="40" cy="12" r="4.5"/>',
  fox: '<path fill="#ffac61" d="M15 29L10 4Q26 7 31 21M65 29L70 4Q54 7 49 21"/><path fill="#fff" stroke="none" d="M17 24L15 10 25 19M63 24L65 10 55 19"/>',
  shield: '<path fill="currentColor" d="M40 30Q25 24 27 8L40 3 53 8Q55 24 40 30Z"/><path fill="none" stroke="#fff" d="M34 15L38 19 46 11"/>',
  calendar: '<rect fill="white" x="26" y="7" width="28" height="19" rx="4"/><path stroke="currentColor" stroke-width="5" d="M29 10H51"/><path d="M34 4V10M46 4V10M35 18H44"/>',
  reporter: '<path fill="#ffe0a7" d="M15 23L23 9 36 11 49 6 61 22Z"/><path d="M9 23L68 19" stroke-width="5"/><path d="M40 18L38 7 53 4 55 17Z" fill="white"/><path d="M44 11L49 10"/>',
  scholar: '<path fill="#ffe5aa" d="M40 26Q31 21 15 21V6Q28 4 40 11Q52 4 65 6V21Q49 21 40 26Z"/><path d="M40 11V26M24 12L32 14M48 14L56 12"/>',
  star: '<path d="M40 2L45 11 56 12 48 20 50 29 40 24 30 29 32 20 24 12 35 11Z" fill="#ffce56"/>',
  retro: '<path d="M27 24V14H34V7H46V14H53V24Z" fill="#ffe4b1"/><path stroke="currentColor" stroke-width="5" d="M32 18H48"/>'
};

export function robot(outfit) {
  return '<svg aria-hidden="true" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
    '<g stroke="#192a41" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<path fill="#eff8ff" d="M23 72Q23 49 40 49Q57 49 57 72Q40 80 23 72Z"/>' +
    '<path d="M34 67L40 70 46 67" fill="none" stroke="currentColor" stroke-width="4"/>' +
    '<rect x="3" y="34" width="74" height="20" rx="8" fill="currentColor"/>' +
    '<path d="M9 44Q9 17 40 17Q71 17 71 44Q71 63 40 63Q9 63 9 44Z" fill="#ccdde8"/>' +
    '<path d="M11 41Q11 19 40 19Q69 19 69 41Q69 57 40 57Q11 57 11 41Z" fill="#fff" stroke="none"/>' +
    '<path fill="#132840" d="M16 43Q16 30 40 30Q64 30 64 43Q64 56 40 56Q16 56 16 43Z"/>' +
    '<path stroke="#35516b" d="M23 37Q28 33 39 33"/>' +
    '<g class="eyes" fill="#90ffe1" stroke="none"><rect x="26" y="38" width="6" height="11" rx="3"/><rect x="48" y="38" width="6" height="11" rx="3"/></g>' +
    '<path d="M37 46Q40 50 43 46" fill="none" stroke="#bffaf7" stroke-width="2"/>' +
    '<path d="M22 48H24M56 48H58" stroke="#ff9d90"/>' + gear[outfit] + '</g></svg>';
}
