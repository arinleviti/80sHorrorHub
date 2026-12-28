// "On VHS" — the fixed first section of the Collector's Guide, one array item per paragraph.
// The AI pipeline never reads or changes these texts. Every fact was read from photos or scans of the
// boxes and cassette labels (vhscollector.com and eBay listings, Dec 2026) or confirmed by two sources;
// keep to that rule when editing. Keys are /movies/[slug] slugs from COLLECTOR_GUIDE_SLUGS.
export const VHS_NOTES: Record<string, string[]> = {
  "critters": [
    "The first American tape came from RCA/Columbia Pictures Home Video. Look for a red border around the cover art, a dark blue back and the number 62666, which also appears in the barcode. The box is dated 1986, but the label on the cassette says 1985. We saw that on more than one copy, so it isn't a sign of a swapped tape. This box opens at the side.",
    "New Line Home Video reissued the film later. That version has no red border, the title moves to the top, and a \"Both thumbs up!\" quote sits at the bottom. The cassette label carries the New Line and Turner Home Entertainment logos.",
  ],
  "black-christmas": [
    "Warner Home Video's American tape has a 1986 copyright on the back and the number 11590 on the spine and cassette. The cover shows the wreath artwork on a pale background, with a green strip across the top of the box.",
    "Canada had its own versions. The Malo Video tape, number 90035, uses a photo of the victim wrapped in plastic, with the title in red Gothic letters. A later 25th Anniversary Edition from VSC and Critical Mass is black and silver, and its spine reads VSC 1268. All three boxes list the film at 98 minutes, so go by the cover and number to tell them apart.",
  ],
  "night-of-the-demons": [
    "Republic Pictures Home Video sold two versions, both in boxes dated 1989 with nearly the same cover. The unrated one has a yellow \"Unrated Version\" stamp on the front, runs about 90 minutes and is number 3020. The R-rated one has no stamp, runs about 87 minutes and is number 3019.",
    "Always ask for a photo of the cassette label, because it shows the number, the running time and the rating. We found an unrated box for sale with the R-rated tape inside. Some unrated boxes also have an Artisan Home Entertainment logo on the back, under the Republic one.",
  ],
  "chopping-mall": [
    "The American tape came from Lightning Video. Look for number 9957 at the top of the spine, and again inside the barcode. The film is dated 1986, but the box design is dated 1987, so sellers use both years for the same tape. It is rated R and runs about 77 minutes.",
    "The cover shows a robot hand holding a shopping bag full of body parts. Ask for a photo of the cassette as well as the box: we found a copy whose paper label had come off. A real label has the Lightning Video logo and the title in blue.",
  ],
  "re-animator": [
    "Vestron Video sold two versions in 1986, and the colour of the box tells you which is which. The unrated tape has a bright blue spine and back, and its number is VA5114. The R-rated tape has a black spine and back, and its number is VA5136.",
    "Both use the same photo of Herbert West at his desk, so look at the bottom of the cover or the spine, where the box says \"Un-Rated Edition\" or \"R-Rated Edition\". The unrated cassette label says the same and gives 86 minutes. Some unrated boxes also mention LIVE Distributing on the back.",
  ],
  "the-burning": [
    "Two American tapes share the same white cover, with the killer raising his shears over a couple in the lake. The Thorn EMI Video one is number 903. The HBO Video one is number 1058 and comes in a card box. Both list 90 minutes and an R rating, so check the logo in the corner.",
    "In Britain, VIPCO released it in 1992 as VIP015, with a black and orange cover. The front promises a \"Strong Uncut Version\", but the notice on the back admits to three short cuts, adding up to less than ten seconds. It is a PAL tape, so it won't play properly on a standard American machine.",
  ],
  "the-beyond": [
    "Early American tapes don't use the name \"The Beyond\". ThrillerVideo sold it as \"7 Doors of Death\" in a big box dated 1986, rated R and about 80 minutes long. LD Video followed in 1991 with \"7 Doors to Death\", a blue box numbered 1102.",
    "Anchor Bay's tape, dated 2000, uses the real title. It comes in a black plastic case marked \"Lucio Fulci Collection\", runs 89 minutes and is widescreen and unrated. The back says it was the first uncut release on American home video. If you are searching for the older tapes, try all three titles.",
  ],
  "videodrome": [
    "Every American version we checked has the same number, 71013, so go by the logo. The first tape, dated 1983, has MCA's rainbow-shaped \"Videocassette\" logo and lists 87 minutes. The 1987 reissue looks almost the same, but the logo is a plain \"MCA Home Video\" box and the time is 1 hour 29.",
    "A later Universal tape has a gold \"Collector's Choice\" strip across the top. All three say on the back that they are the complete uncut version, with footage not shown in cinemas.",
  ],
  "maximum-overdrive": [
    "The 1986 original is from Karl-Lorimar, number 395, with purple corner strips naming Emilio Estevez and AC/DC. The Betamax version looks nearly the same, so check the barcode: VHS ends in 03951 4 and Beta in 03952 1.",
    "We found two Anchor Bay reissues. The 1996 tape, SV10045, has a yellow and red title and \"Who Made Who?\" at the bottom. The one dated 2001, SV11635, shows a body in the grille of a truck. Copies of the 1996 tape differ: one we saw was marked as recorded in EP mode, and another had a \"Duped in SP\" sticker. SP normally gives the better picture.",
  ],
  "creepshow": [
    "Warner Home Video's first tape is dated 1983 and has a pale cover with the poster in a frame. The 1987 version is a card box with the artwork filling the front and a green strip along the top of the back. Both are number 11306.",
    "A later tape, dated 1999, is number 16053. Its back opens with the quote \"A merrily macabre comic book of a movie.\" Some later copies have a blue \"Warner Bros. Hits\" strip across the front. All of them list 120 minutes, so the running time won't help you tell them apart.",
  ],
  "pumpkinhead": [
    "The first American tape is from MGM/UA Home Video, number M901605. The film is from 1988, but the box is dated 1989. It has the painted cover, with the creature reaching out in front of a full moon.",
    "The 1997 reissue is easy to spot. It belongs to MGM/UA's \"Movie Time\" range, with a blue strip along the top, a photo of Lance Henriksen on the front and a bright orange back. Its number is M206214. The boxes list 87 minutes for the first tape and 86 for the reissue.",
  ],
  "sleepaway-camp": [
    "We found three American tapes with the same picture of a trainer with a knife through it. The first is from Media Home Entertainment, dated 1984, number M770, with the tagline under the title. The Video Treasures tape, dated 1989, is SV9074 and has the tagline at the top.",
    "Anchor Bay's version, dated 2000, is SV11201. It has a black background and adds \"...you won't be coming home!\" beside the title. The first two boxes list 90 minutes and the Anchor Bay one lists 84. On one Media copy we saw, the cassette label said 88, so a small mismatch with the box doesn't have to mean a swapped tape.",
  ],
  "friday-the-13th-the-final-chapter": [
    "Paramount used the number 1765 on every version we found, so look at the box. The first tape has white spines, with \"VHS 1765\" on one and the barcode on the other. A 1990 reissue looks very similar, with white spines and the film credits still on the front, but the barcode and the 1990 date are on the back.",
    "The 1994 reissue is the easy one: black spines, no credits on the front and a \"Gateway\" logo on the back. The two older boxes call this the fourth \"and final?\" story, while the 1994 one says \"but not final\". It is also marked EP/SLP, a slower recording speed that usually means a softer picture.",
  ],
};
