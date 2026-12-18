// ---------------------------------------------------------------------
// The Encyclopedia — factual and critical-analytical reference content.
// Deliberately separate from the personal Notes system
// (src/data/anime.ts's `notes` field, rendered by NotesSystem.tsx):
// everything here is general, openly-documented critical commentary and
// verifiable production fact — never presented as Zakaria's personal
// voice, memory, or opinion. That distinction is the whole point of
// having two systems instead of one: NOTES stays honestly empty until he
// writes something himself; this file can be as full as it's useful to
// be, because none of it pretends to be his.
//
// What's still intentionally absent here: personal reflection, a
// personal rating, and reproduced dialogue/quotes (copyrighted material)
// — those stay exclusively in the Notes system, or don't appear at all.
// ---------------------------------------------------------------------

export type EncyclopediaEntry = {
  /** premise-level, spoiler-free — a few sentences, not a full plot summary */
  synopsis: string;
  production: {
    studio: string;
    director: string;
    source: string;
    run: string;
  };
  worldBuilding: string;
  legacy: string;
  /** only present where there's a genuine, documented watch-order question */
  watchOrder?: string;

  // Critical/analytical commentary — general reading of the work, not
  // personal opinion. Kept spoiler-light throughout.
  themes: string;
  symbolism: string;
  philosophy: string;
  characterPsychology: string;
  moralConflicts: string;
  hiddenMeanings: string;
  memorableScenes: string;
  funFacts: string[];
  references: string[];
};

export const ENCYCLOPEDIA: Record<string, EncyclopediaEntry> = {
  aot: {
    synopsis:
      "Humanity lives behind massive walls after nearly being wiped out by " +
      "Titans — giant, mindless humanoids that devour people seemingly for " +
      "no reason. When a Colossal Titan breaches his hometown's wall, Eren " +
      "Yeager enlists to fight back, setting off a story that expands far " +
      "beyond a simple monster-defense premise into questions of history, " +
      "propaganda, and who the real enemy has been all along.",
    production: {
      studio: "WIT Studio (Seasons 1–3 Part 1), MAPPA (The Final Season)",
      director: "Tetsurō Araki",
      source: "Manga by Hajime Isayama, serialized in Bessatsu Shōnen Magazine (Kodansha), 2009–2021",
      run: "2013–2023",
    },
    worldBuilding:
      "Three concentric walls — Maria, Rose, and Sina — enclose the last of " +
      "humanity in a world stripped of most of its history. Much of the " +
      "series' momentum comes from systematically dismantling what the " +
      "walls, and the people inside them, were never told.",
    legacy:
      "One of the best-selling manga franchises of all time, credited with " +
      "significantly boosting international interest in seinen-leaning " +
      "shōnen storytelling; the studio change for the final season (WIT to " +
      "MAPPA) was widely covered in anime press at the time.",
    themes:
      "The series returns constantly to the idea that fear of the outside " +
      "produces the very violence it claims to prevent — each faction is " +
      "convinced it's acting defensively, which is precisely what makes " +
      "the cycle so hard to break. Freedom and security are treated as " +
      "genuinely incompatible goals rather than a problem with an easy fix.",
    symbolism:
      "The walls themselves are the show's central symbol — protection " +
      "that is indistinguishable from imprisonment. Titan transformations, " +
      "steam, and the recurring motif of characters literally not being " +
      "able to see past a barrier (walls, oceans, fog) all reinforce the " +
      "same idea: knowledge withheld is a kind of cage.",
    philosophy:
      "The show leans toward a fairly bleak determinism — memory, " +
      "inherited hatred, and the weight of history repeatedly override " +
      "individual choice, echoing the kind of historical pessimism found " +
      "in thinkers who see cycles of violence as structurally self-" +
      "perpetuating rather than a failure of individual virtue.",
    characterPsychology:
      "Eren's arc is built around a slow, deliberate inversion: a boy " +
      "defined by wanting freedom becomes willing to remove everyone " +
      "else's. The show is more interested in how trauma and inherited " +
      "purpose calcify into something indistinguishable from the hatred " +
      "he started out fighting than in a clean redemption or villain arc.",
    moralConflicts:
      "Almost every major faction has a legitimate grievance and an " +
      "atrocity to answer for, which is the point — the story deliberately " +
      "resists letting the audience settle on a side, forcing the question " +
      "of whether preventing one's own people's annihilation can ever " +
      "justify inflicting it on someone else's.",
    hiddenMeanings:
      "Early scenery choices (the Shiganshina district's real-world " +
      "German-inspired naming and architecture) foreshadow the series' " +
      "later pivot toward real-world historical parallels long before " +
      "that connection is made explicit to the audience.",
    memorableScenes:
      "The Colossal Titan's first appearance over the wall — shot as a " +
      "slow, near-silent reveal before the chaos begins — is frequently " +
      "cited as one of the more effective cold opens in the medium, " +
      "precisely because of how long it lets the wrongness of the image sit.",
    funFacts: [
      "Hajime Isayama has said the Titans' unsettling faces were partly " +
        "inspired by drunk people he observed on trains.",
      "The Attack Titan's design went through significant revisions " +
        "between the manga's early chapters and its later, more refined art.",
      "The series' opening theme 'Guren no Yumiya' by Linked Horizon " +
        "became one of the most recognizable anime openings internationally.",
      "The studio switch from WIT to MAPPA for the final season was " +
        "reportedly due to WIT's scheduling capacity, not a creative dispute.",
      "Isayama has cited Berserk as a major influence on the series' tone.",
    ],
    references: [
      "The Nazi-era-adjacent aesthetic and naming choices in the later " +
        "story draw direct visual inspiration from 20th-century European " +
        "history, used deliberately to universalize the story's warnings " +
        "about nationalism.",
      "Isayama has cited the manga Blame! and the film The Truman Show as " +
        "influences on the 'world bounded by an unknown edge' premise.",
    ],
  },

  "berserk-1997": {
    synopsis:
      "Guts, a lone mercenary swordsman, and Griffith, the ambitious " +
      "leader of the Band of the Hawk mercenary company, forge a bond " +
      "during a war-torn medieval campaign — one that the story makes " +
      "clear from its framing device will end in catastrophe long before " +
      "it shows you why.",
    production: {
      studio: "OLM, Inc.",
      director: "Naohito Takahashi",
      source: "Manga by Kentaro Miura, serialized in Young Animal (Hakusensha) since 1989",
      run: "1997–1998",
    },
    worldBuilding:
      "A grim, low-fantasy medieval Europe-inspired world where political " +
      "ambition and supernatural horror sit side by side — the 1997 " +
      "adaptation covers the manga's Golden Age arc, the foundation the " +
      "rest of the story is built on.",
    legacy:
      "Regarded as one of the most influential dark-fantasy manga ever " +
      "made, cited as a direct influence on the Dark Souls game series " +
      "among others. Kentaro Miura passed away in 2021 with the manga " +
      "incomplete; it has continued under his close collaborators.",
    watchOrder:
      "The 1997 TV series adapts the Golden Age arc only and ends on a " +
      "cliffhanger; the story continues in the three Golden Age Arc films " +
      "(2012–2013) and the Berserk (2016–2017) TV series.",
    themes:
      "Ambition is treated as something close to a force of nature — " +
      "Griffith's dream doesn't corrupt him so much as reveal what he was " +
      "always willing to sacrifice for it. The series is equally concerned " +
      "with class: Guts and Griffith's bond only works as long as Guts " +
      "stays useful to a dream he can never actually share ownership of.",
    symbolism:
      "The Brand of Sacrifice, burned into survivors of the story's " +
      "central betrayal, functions as a literalized version of trauma — a " +
      "mark that guarantees the past will keep finding you regardless of " +
      "how far you run. Guts's oversized sword mirrors his refusal to " +
      "adapt his methods to a world that keeps demanding subtlety instead.",
    philosophy:
      "Miura's world operates on something close to a Nietzschean reading " +
      "of will-to-power taken to its most brutal conclusion — Griffith's " +
      "arc plays almost like a direct, unsentimental illustration of what " +
      "it costs to actually become an 'übermensch' figure who answers to " +
      "no morality above his own ambition.",
    characterPsychology:
      "Guts's entire personality is a coping mechanism built from a " +
      "childhood defined by having no value except as a tool — his " +
      "difficulty accepting found family later in the story isn't a " +
      "character flaw so much as the completely logical result of that " +
      "starting point.",
    moralConflicts:
      "The Golden Age arc's central tension isn't good against evil, but " +
      "genuine loyalty against genuine ambition — the story refuses to " +
      "let you conclude that Griffith's dream was worthless, which is " +
      "exactly what makes the arc's ending land as tragedy rather than " +
      "simple villainy.",
    hiddenMeanings:
      "Griffith's dream is repeatedly associated with birds and flight " +
      "imagery throughout the arc — a motif that quietly reframes his " +
      "ambition as something that was always going to require leaving " +
      "everyone earthbound behind.",
    memorableScenes:
      "The falcon-of-light imagery tied to Griffith recurs at pivotal " +
      "moments across the arc, and its visual consistency — established " +
      "well before its full meaning is clear — is often cited as some of " +
      "Miura's most disciplined foreshadowing.",
    funFacts: [
      "Kentaro Miura originally conceived Berserk as a much shorter " +
        "one-shot before expanding it into the ongoing series.",
      "The 1997 anime's soundtrack, composed by Susumu Hirasawa, remains " +
        "one of the most widely referenced scores in dark-fantasy anime.",
      "Miura was a friend and frequent collaborator of One Piece creator " +
        "Eiichiro Oda, who has cited Berserk as a major influence.",
      "The manga's art grew dramatically more detailed over its multi-" +
        "decade run, particularly in its rendering of texture and armor.",
      "Following Miura's death in 2021, the manga's continuation was " +
        "confirmed to be based on his own notes and outlines.",
    ],
    references: [
      "Griffith's rise and fall echoes classical tragic-hero structures, " +
        "particularly the Faustian bargain archetype of trading one's " +
        "humanity for the fulfillment of an all-consuming ambition.",
      "The series' demonic 'Godhand' entities and apocalyptic imagery draw " +
        "visibly from European Christian iconography, filtered through a " +
        "much darker, amoral cosmology.",
    ],
  },

  "cowboy-bebop": {
    synopsis:
      "Spike Spiegel and Jet Black make a living hunting bounties aboard " +
      "the spaceship Bebop in a scattered, lived-in solar system, joined " +
      "over time by a con artist, a hacker kid, and a data dog — each " +
      "episode largely self-contained, with a slower-burn history between " +
      "Spike and Jet's pasts running underneath.",
    production: {
      studio: "Sunrise",
      director: "Shinichiro Watanabe",
      source: "Original story (not adapted from a manga)",
      run: "1998–1999",
    },
    worldBuilding:
      "A lived-in, jazz-scored future where humanity has spread across the " +
      "solar system after Earth became partly uninhabitable — closer to a " +
      "neo-noir crime anthology than a conventional space opera.",
    legacy:
      "Widely credited as one of the anime series most responsible for " +
      "building a Western audience for anime in the late 1990s/early " +
      "2000s; its score by Yoko Kanno and the Seatbelts is considered a " +
      "landmark anime soundtrack in its own right.",
    themes:
      "Every major character is running from a version of themselves they " +
      "used to be — the show treats the bounty-hunting premise as almost " +
      "incidental to its real subject, which is how people carry an " +
      "unresolved past around with them even while trying to outrun it.",
    symbolism:
      "Smoking, in particular Spike's cigarettes, recurs as a marker of " +
      "time running out that a character has stopped trying to fight; the " +
      "series' jazz and blues score functions almost as a second narrator, " +
      "commenting on a scene's mood more directly than the dialogue does.",
    philosophy:
      "The show's ethos leans existentialist — its characters are largely " +
      "denied clean meaning or resolution, and the series treats that " +
      "absence of a tidy answer as the honest one, rather than a problem " +
      "to be solved by the finale.",
    characterPsychology:
      "Spike's detachment reads less as coolness than as a specific " +
      "survival strategy for someone who has already lost the person and " +
      "purpose that mattered most to him — his casual demeanor is " +
      "consistently undercut by how seriously the show takes his past.",
    moralConflicts:
      "The bounty-hunting premise repeatedly puts the crew in the position " +
      "of profiting from other people's desperation, and the show rarely " +
      "lets that sit comfortably — many 'bounties of the week' are treated " +
      "with more sympathy than the framing device would suggest.",
    hiddenMeanings:
      "Episode titles are consistently drawn from music genres and songs, " +
      "a structural choice that mirrors the show's belief that mood and " +
      "tone matter as much as plot mechanics in telling this kind of story.",
    memorableScenes:
      "The show's cold opens, often abstract or tonally disconnected from " +
      "the episode that follows, are a structural signature — trusting the " +
      "audience to sit with a mood before being given context for it.",
    funFacts: [
      "The English dub, produced with unusual care for its era, is widely " +
        "regarded as one of the best anime dubs ever made.",
      "Composer Yoko Kanno formed a fictional in-universe band, the " +
        "Seatbelts, specifically to perform the show's eclectic score.",
      "Only 26 episodes were produced, despite the show's outsized " +
        "influence on the medium's reputation abroad.",
      "Director Shinichiro Watanabe has said he intentionally structured " +
        "episodes like short films rather than a serialized arc.",
      "The series was initially restricted on Japanese television due to " +
        "some episodes' violent content before airing uncut later.",
    ],
    references: [
      "The title itself nods to the American Western genre, blended " +
        "deliberately with film noir detective tropes and jazz-age " +
        "aesthetics rather than typical space-opera science fiction.",
      "Individual episodes reference real jazz standards, blues history, " +
        "and classic noir films directly in their structure and titling.",
    ],
  },

  evangelion: {
    synopsis:
      "Fourteen-year-old Shinji Ikari is recruited by his estranged father " +
      "to pilot a biomechanical mecha called an Evangelion, defending " +
      "Tokyo-3 from mysterious beings called Angels — a premise that " +
      "increasingly becomes a vehicle for the psychological interiority of " +
      "its characters rather than a conventional mecha-versus-monster show.",
    production: {
      studio: "Gainax (animation by Tatsunoko Production)",
      director: "Hideaki Anno",
      source: "Original story by Hideaki Anno (concurrent manga adaptation by Yoshiyuki Sadamoto)",
      run: "1995–1996",
    },
    worldBuilding:
      "Set in 2015, fifteen years after a global cataclysm, in the " +
      "fortified city of Tokyo-3 — built around the secretive organization " +
      "Nerv and the still-unfolding truth of what actually happened during " +
      "Second Impact.",
    legacy:
      "Frequently cited among the most influential anime ever made for its " +
      "genre-subverting approach to mecha storytelling; its final two " +
      "television episodes were famously controversial for their abstract, " +
      "introspective departure from the show's action framework, later " +
      "revisited in The End of Evangelion and the Rebuild film series.",
    themes:
      "The recurring 'Hedgehog's Dilemma' — the idea that closeness to " +
      "others causes pain, but isolation causes worse — sits at the center " +
      "of nearly every relationship in the show, framing intimacy itself " +
      "as a risk its characters are barely equipped to take.",
    symbolism:
      "The AT Field, ostensibly a combat mechanic, doubles as the show's " +
      "central metaphor for the psychological boundary each person " +
      "maintains around themselves; crosses, blood imagery, and biblical " +
      "references recur throughout largely for aesthetic and thematic " +
      "resonance rather than literal theology.",
    philosophy:
      "The series draws heavily and openly on psychoanalytic ideas, " +
      "particularly Jungian concepts of individuation and the difficulty " +
      "of forming a coherent self — Instrumentality, the show's climactic " +
      "concept, is essentially a literalized fear of losing individual " +
      "identity entirely by merging with everyone else.",
    characterPsychology:
      "Shinji's paralysis isn't framed as weakness so much as an " +
      "accurate response to being handed responsibility by a father who " +
      "offers him no warmth in return — nearly every pilot in the show is " +
      "defined by a specific, coherent psychological wound rather than a " +
      "generic archetype.",
    moralConflicts:
      "Nerv's leadership repeatedly frames catastrophic, ethically " +
      "indefensible choices as necessary for humanity's survival, and the " +
      "show is more interested in how that logic damages the people " +
      "carrying it out than in litigating whether it was justified.",
    hiddenMeanings:
      "The recurring silhouette-and-shadow imagery in the show's most " +
      "abstract sequences is frequently read as representing characters " +
      "seeing themselves, or each other, honestly for the first time — a " +
      "visual echo of the series' therapeutic framing device.",
    memorableScenes:
      "The show's final two episodes, largely abstract and confined to " +
      "sparse, stage-play-like visuals, remain one of the most debated " +
      "endings in anime — deliberately prioritizing psychological " +
      "resolution over the plot closure viewers expected.",
    funFacts: [
      "Hideaki Anno has been open about drawing on his own experiences " +
        "with depression while developing the show's psychological focus.",
      "Budget and schedule constraints directly shaped the increasingly " +
        "abstract visual style of the final episodes.",
      "The End of Evangelion film was made partly in response to fan " +
        "backlash over the television finale's ambiguous ending.",
      "Studio Khara's later Rebuild of Evangelion films re-tell and " +
        "diverge from the original story rather than simply remaking it.",
      "The Evangelion units' design intentionally blurs the line between " +
        "machine and living organism, reinforced throughout the story.",
    ],
    references: [
      "Draws explicitly on Judeo-Christian religious iconography (Angels, " +
        "crosses, the Dead Sea Scrolls) largely for symbolic texture " +
        "rather than doctrinal accuracy.",
      "The concept of Instrumentality is widely read as an extension of " +
        "Jungian collective-unconscious ideas about the dissolution of " +
        "individual ego boundaries.",
    ],
  },

  "fullmetal-alchemist": {
    synopsis:
      "Brothers Edward and Alphonse Elric lose parts of their bodies in a " +
      "forbidden attempt to bring their mother back through alchemy. Ed, " +
      "now a state alchemist with automail limbs, searches for the " +
      "Philosopher's Stone to restore what they lost — a search that " +
      "pulls them into a conspiracy far larger than either brother expected.",
    production: {
      studio: "Bones",
      director: "Seiji Mizushima (2003); Yasuhiro Irie (Brotherhood, 2009)",
      source: "Manga by Hiromu Arakawa, serialized 2001–2010, collected in 27 volumes",
      run: "2003–2004 (original); 2009–2010 (Brotherhood)",
    },
    worldBuilding:
      "The industrial nation of Amestris runs on a strict system of " +
      "alchemical law — equivalent exchange — that the story uses as both " +
      "a magic system and a recurring moral framework for its cast.",
    legacy:
      "Brotherhood is frequently ranked among the highest-rated anime of " +
      "all time on aggregator sites; the existence of two distinct " +
      "adaptations of the same source material, with different endings, " +
      "is itself a well-documented point of discussion among fans.",
    watchOrder:
      "The two anime are not sequential. The 2003 series was produced " +
      "while the manga was still ongoing, so it diverges into its own " +
      "original ending partway through (concluded in the film Conqueror " +
      "of Shamballa). Brotherhood (2009) was made after the manga " +
      "finished and is the faithful, complete adaptation. They're " +
      "generally recommended as alternatives rather than watched back to back.",
    themes:
      "Equivalent exchange — nothing is gained without an equal loss — " +
      "is stated as a literal rule of alchemy early on, then spent the " +
      "rest of the story being quietly disproven: grief, forgiveness, and " +
      "sacrifice in the story never actually balance evenly.",
    symbolism:
      "Ed's automail limbs and Al's armor body are the story's clearest " +
      "symbols of cost made permanent and visible — the brothers wear " +
      "their mistake rather than being allowed to move past it invisibly, " +
      "which keeps the story's central price grounded in the everyday.",
    philosophy:
      "The series takes a broadly humanist position against the two " +
      "extremes it keeps putting its characters through — blind faith in " +
      "systems (the military, alchemy-as-law) on one side, and nihilistic " +
      "power-seeking on the other — landing on individual compassion as " +
      "the thing actually worth building a life around.",
    characterPsychology:
      "Ed's brashness functions as armor for a guilt he's not ready to sit " +
      "with — his insistence on fixing everything himself is as much " +
      "about control after a catastrophic loss of it as it is about " +
      "loving his brother.",
    moralConflicts:
      "Several of the story's antagonists are given enough interiority " +
      "that their positions — particularly around what a state owes its " +
      "soldiers and civilians — complicate any simple reading of the " +
      "military as purely villainous or purely necessary.",
    hiddenMeanings:
      "The Homunculi are each named after one of the seven deadly sins, " +
      "and their individual behaviors and defeats are quietly built around " +
      "the specific vice they represent rather than being arbitrary labels.",
    memorableScenes:
      "The brothers' failed transmutation, shown largely through " +
      "restrained, non-graphic staging rather than explicit horror, sets " +
      "the tone for how the whole series treats loss — as consequence to " +
      "be lived with, not spectacle.",
    funFacts: [
      "Hiromu Arakawa grew up on a farm and has cited that upbringing as " +
        "an influence on the series' matter-of-fact treatment of death.",
      "Brotherhood was produced specifically to give the manga a faithful " +
        "adaptation after the 2003 series diverged from it.",
      "Arakawa often drew herself as a cow in author photos and bonus " +
        "art, a running joke throughout the manga's volumes.",
      "The Elric brothers' home region, Resembool, is based partly on " +
        "rural Welsh countryside according to the author.",
      "The series has one of the more precisely defined and consistently " +
        "enforced magic systems in shōnen anime, rarely broken for plot convenience.",
    ],
    references: [
      "The alchemical framework draws on real historical alchemy and " +
        "hermetic philosophy, particularly the idea of equivalent exchange " +
        "as a stand-in for the law of conservation of mass.",
      "Character and place names throughout draw from a mix of European " +
        "history and mythology, loosely evoking early-20th-century industrial Europe.",
    ],
  },

  gto: {
    synopsis:
      "Eikichi Onizuka, a 22-year-old ex-biker-gang member with no " +
      "conventional qualifications for the job, talks his way into a " +
      "teaching position at a private middle school and sets out, in his " +
      "own chaotic way, to become the greatest teacher in Japan.",
    production: {
      studio: "Studio Pierrot",
      director: "Noriyuki Abe",
      source: "Manga by Tooru Fujisawa, serialized in Weekly Shōnen Magazine, 1997–2002",
      run: "1999–2000",
    },
    worldBuilding:
      "A grounded, contemporary Tokyo private-school setting — GTO is a " +
      "continuation of Fujisawa's earlier Shonan Junai Gumi, following the " +
      "same protagonist years after his delinquent youth.",
    legacy:
      "The manga won the 1998 Kodansha Manga Award; the franchise spawned " +
      "a live-action drama, a live-action film, and multiple sequel manga " +
      "series, making it one of the more multi-adapted delinquent-turned-" +
      "mentor stories in the medium.",
    themes:
      "The show repeatedly argues that genuine authority has to be earned " +
      "through honesty rather than institutional title — Onizuka is " +
      "credible to his students precisely because he refuses the " +
      "performative distance most adults in the show maintain.",
    symbolism:
      "Onizuka's motorcycle and delinquent past are treated less as a " +
      "reformed-bad-boy gimmick than as the actual source of his " +
      "credibility — the show frames his rough edges as the tool that " +
      "lets him reach kids the polished system already failed.",
    philosophy:
      "There's a strong humanist current running under the comedy — every " +
      "'problem student' in the show turns out to be a reasonable person " +
      "responding to an unreasonable situation, and the series' idea of " +
      "justice is almost always restorative rather than punitive.",
    characterPsychology:
      "The students Onizuka clashes with are consistently written with a " +
      "specific, sympathetic wound underneath the misbehavior — the show's " +
      "comedic tone doesn't stop it from taking teenage isolation and " +
      "manipulation by adults fairly seriously.",
    moralConflicts:
      "Onizuka regularly breaks rules and uses unconventional, sometimes " +
      "genuinely reckless methods to protect his students, and the show " +
      "consistently asks whether that's justified when the system's " +
      "'proper' channels have already failed the kids in question.",
    hiddenMeanings:
      "The recurring adult antagonists in the show are almost always " +
      "revealed to be acting from their own insecurity or thwarted " +
      "ambition rather than genuine malice — a quiet running argument " +
      "that cruelty in institutions usually comes from fear, not evil.",
    memorableScenes:
      "Onizuka's unconventional classroom interventions — often absurd on " +
      "the surface — are structured so the emotional payoff for the " +
      "student involved lands as sincere, which is a big part of why the " +
      "comedy doesn't undercut the show's warmth.",
    funFacts: [
      "GTO is a direct sequel to Fujisawa's earlier manga Shonan Junai " +
        "Gumi, following the same character years later.",
      "The franchise has been adapted into a live-action TV drama, a " +
        "live-action film, and multiple continuation manga series.",
      "Fujisawa has cited his own experiences as a rebellious youth as " +
        "inspiration for Onizuka's characterization.",
      "The manga's Kodansha Manga Award win in 1998 helped cement it as a " +
        "major franchise beyond its initial serialization.",
      "The 1999 anime adaptation condensed and adapted only a portion of " +
        "the much longer manga's total story.",
    ],
    references: [
      "The 'reformed delinquent as unconventional mentor' archetype draws " +
        "on a long tradition in Japanese youth media of outsider figures " +
        "reaching students that the establishment can't.",
    ],
  },

  "hunter-x-hunter": {
    synopsis:
      "Gon Freecss sets out to become a licensed Hunter, following in the " +
      "footsteps of the father he barely remembers — a premise that opens " +
      "the door to a world of exams, assassins, and increasingly high-" +
      "stakes arcs that push well past a typical adventure-of-the-week " +
      "structure.",
    production: {
      studio: "Madhouse",
      director: "Hiroshi Kojina",
      source: "Manga by Yoshihiro Togashi, serialized in Weekly Shōnen Jump since 1998",
      run: "2011–2014",
    },
    worldBuilding:
      "A Hunter Association grants a small number of people wide-ranging " +
      "legal and social privileges in exchange for passing a brutal " +
      "qualifying exam — the story uses that premise to move between very " +
      "different settings and tones arc to arc.",
    legacy:
      "This 2011 series is the second anime adaptation (after a 1999–2001 " +
      "version); the manga is well known for its author's extended " +
      "hiatuses, often attributed to his health, and the anime has been " +
      "on hold since 2014 pending enough source material.",
    themes:
      "The show is unusually direct about the idea that raw talent and " +
      "good intentions don't automatically make someone a good person — " +
      "Gon's single-minded drive is treated as a real character flaw with " +
      "real costs, not just a shōnen protagonist's virtue.",
    symbolism:
      "The Hunter License itself symbolizes a kind of societal permission " +
      "to operate outside normal rules — the story is consistently " +
      "interested in what that unearned power reveals about the people " +
      "who hold it, for better and worse.",
    philosophy:
      "Togashi's Nen system, with its explicit categorization of user " +
      "types and rules, reflects a broader authorial interest in systems " +
      "thinking — the show treats power itself as something governed by " +
      "internally consistent logic rather than narrative convenience.",
    characterPsychology:
      "Killua's loyalty to Gon is complicated by his own trauma from a " +
      "family that treated him as a weapon rather than a person — his arc " +
      "is as much about learning he's allowed to want things for himself " +
      "as it is about friendship.",
    moralConflicts:
      "The Chimera Ant arc in particular puts the audience in the position " +
      "of sympathizing with beings created explicitly to be monstrous, " +
      "repeatedly asking whether nature or circumstance is the more " +
      "honest explanation for cruelty.",
    hiddenMeanings:
      "Character auras and Nen abilities are frequently designed to " +
      "reflect the user's core personality or unresolved psychology " +
      "directly, making the power system a form of characterization " +
      "rather than just a combat mechanic.",
    memorableScenes:
      "The Chimera Ant arc's handling of Meruem and Komugi is widely " +
      "cited as some of the series' most emotionally ambitious writing, " +
      "using a relationship between the arc's antagonist and an ordinary " +
      "human to complicate the whole arc's moral framing.",
    funFacts: [
      "Yoshihiro Togashi's hiatuses have become so well known that they're " +
        "a recurring subject of jokes within the anime community itself.",
      "This 2011 adaptation was made specifically to give the manga a " +
        "more faithful, better-paced retelling than the 1999 version.",
      "Togashi is married to Sailor Moon creator Naoko Takeuchi.",
      "The Nen system's rules were reportedly designed to be rigorous " +
        "enough to prevent easy power-scaling arguments among fans.",
      "The Chimera Ant arc is frequently cited as one of the most " +
        "acclaimed extended story arcs in modern shōnen manga.",
    ],
    references: [
      "The Hunter exam structure draws loosely on classic adventure and " +
        "trial narratives, testing candidates across wildly different " +
        "skill domains rather than a single measure of strength.",
    ],
  },

  "jujutsu-kaisen": {
    synopsis:
      "Yuji Itadori, an ordinary high schooler with unusual physical " +
      "strength, swallows a cursed talisman to save his friends and ends " +
      "up sharing his body with Ryomen Sukuna, a legendary curse — pulling " +
      "him into the world of jujutsu sorcerers who fight curses born from " +
      "human negative emotion.",
    production: {
      studio: "MAPPA",
      director: "Sunghoo Park",
      source: "Manga by Gege Akutami, serialized in Weekly Shōnen Jump, 2018–2024",
      run: "2020–present",
    },
    worldBuilding:
      "Curses are literalized negative human emotion, exorcised only by " +
      "other curses — a premise that lets the series pair contemporary " +
      "Japanese school life with a fairly dark cosmology underneath it.",
    legacy:
      "Became one of the best-selling manga series of its era and one of " +
      "the biggest anime franchises of the early 2020s; the prequel film " +
      "Jujutsu Kaisen 0 grossed over $190 million worldwide.",
    themes:
      "The series repeatedly asks what a 'good death' looks like, framing " +
      "Yuji's core choice — to live in a way he won't regret, rather than " +
      "to win — as a direct rebuttal to more conventional shōnen framings " +
      "of heroism as strength alone.",
    symbolism:
      "Curses given physical form out of collective human negativity " +
      "function as a literal externalization of emotional damage — the " +
      "show's cosmology treats shame, fear, and resentment as forces with " +
      "real, dangerous mass rather than abstractions.",
    philosophy:
      "Yuji's stated goal — to give people a proper death rather than " +
      "seeking personal glory — echoes existentialist ideas about finding " +
      "meaning through chosen action in an indifferent world, since the " +
      "story is explicit that sorcerers rarely get happy endings.",
    characterPsychology:
      "Megumi's guarded pragmatism reads as a defense against a world " +
      "that's already asked children to make life-or-death decisions — " +
      "his conflicts with Yuji's more idealistic instincts are framed as " +
      "two reasonable responses to the same unreasonable job.",
    moralConflicts:
      "Sukuna's presence inside Yuji constantly complicates the show's " +
      "morality: Yuji is punished by parts of his own society for a " +
      "danger he didn't choose and can't fully control, raising real " +
      "questions about guilt by association versus genuine culpability.",
    hiddenMeanings:
      "Character names throughout are frequently drawn from real " +
      "onmyōji, historical exorcism traditions, and classical Japanese " +
      "folklore figures, rewarding familiarity with that source material.",
    memorableScenes:
      "The Shibuya Incident arc reframes the entire series' stakes by " +
      "removing several major characters' safety nets simultaneously, " +
      "and is widely regarded as the point where the story's tone " +
      "decisively shifts from school drama to full-scale war.",
    funFacts: [
      "Gege Akutami worked in architecture before becoming a manga " +
        "artist, an influence often cited in the series' spatial fight scenes.",
      "The prequel film Jujutsu Kaisen 0 was originally intended as the " +
        "story's opening arc before being adapted as a standalone film.",
      "MAPPA's production on the series has been widely discussed in " +
        "industry press regarding animator working conditions.",
      "Character names are frequently drawn from real historical Japanese " +
        "exorcists and onmyōji figures.",
      "The series became one of the fastest-selling manga in Japan during " +
        "its concluding arcs.",
    ],
    references: [
      "Draws on real onmyōdō (Japanese esoteric cosmology and exorcism) " +
        "traditions for much of its terminology and character naming.",
      "Sukuna's design and legend are loosely inspired by an actual figure " +
        "from Japanese folklore associated with the Gifu region.",
    ],
  },

  monster: {
    synopsis:
      "Dr. Kenzo Tenma, a talented neurosurgeon in Germany, makes a " +
      "principled decision to save a young patient's life over a more " +
      "politically advantageous surgery — and years later has to reckon " +
      "with who that patient became.",
    production: {
      studio: "Madhouse",
      director: "Masayuki Kojima",
      source: "Manga by Naoki Urasawa, serialized in Big Comic Original (Shogakukan), 1994–2001, 18 volumes",
      run: "2004–2005",
    },
    worldBuilding:
      "Late-Cold-War-adjacent Germany, largely grounded in real geography " +
      "and history rather than an invented setting — part of what gives " +
      "the series its procedural, unusually restrained tone for a " +
      "psychological thriller.",
    legacy:
      "The manga won the grand prize at the 1999 Osamu Tezuka Cultural " +
      "Prize; the 74-episode anime is a notably faithful, nearly scene-" +
      "for-scene adaptation of the source material.",
    themes:
      "The series is fundamentally a study of nature versus nurture " +
      "without offering an easy answer — the same childhood horror " +
      "produces radically different adults, and the show refuses to let " +
      "either genetics or environment fully explain the result.",
    symbolism:
      "The recurring picture-book 'The Nameless Monster,' referenced " +
      "throughout the story, mirrors its central antagonist's own " +
      "condition directly — a being defined by consuming identity from " +
      "others because it was never allowed to form one of its own.",
    philosophy:
      "Tenma's arc plays like an extended argument for a fairly strict " +
      "deontological ethics — he keeps acting according to a fixed moral " +
      "principle (the equal value of every life) even as the plot " +
      "repeatedly makes that principle personally, professionally, and " +
      "physically costly.",
    characterPsychology:
      "The series is unusually patient about tracing exactly how " +
      "childhood neglect and identity erasure metastasize over decades — " +
      "its antagonist is written with enough interiority that the horror " +
      "comes from understanding him, not just fearing him.",
    moralConflicts:
      "Tenma's founding decision — saving one patient at outsized personal " +
      "cost — is never validated by easy narrative reward, and the show " +
      "spends its length asking whether that choice was righteous or " +
      "simply the origin of a catastrophe he now has to personally undo.",
    hiddenMeanings:
      "Recurring dual/mirrored character pairs throughout the story quietly " +
      "reinforce its nature-versus-nurture premise, letting the audience " +
      "compare very similar starting points reaching very different outcomes.",
    memorableScenes:
      "The show's patient, near-procedural pacing in its investigative " +
      "sequences is a deliberate structural choice, building dread through " +
      "accumulation of small, mundane details rather than shock.",
    funFacts: [
      "Naoki Urasawa reportedly did extensive research into European " +
        "settings and history to ground the manga's geography accurately.",
      "The manga won the grand prize at the 1999 Osamu Tezuka Cultural Prize.",
      "The anime adaptation is unusually faithful, following the manga's " +
        "pacing and structure closely across all 74 episodes.",
      "Urasawa is also known for Pluto and 20th Century Boys, both sharing " +
        "Monster's dense, mystery-driven storytelling approach.",
      "The story's German setting was chosen partly to explore Cold War-" +
        "era Europe's political and social anxieties directly.",
    ],
    references: [
      "The in-story picture book 'The Nameless Monster' functions as a " +
        "direct allegorical reference to the antagonist's own psychology, " +
        "echoing the classic literary device of the story-within-a-story.",
      "The series' grounded, procedural tone draws visibly from Western " +
        "crime and psychological-thriller fiction traditions rather than " +
        "typical anime genre conventions.",
    ],
  },

  "one-piece": {
    synopsis:
      "Monkey D. Luffy, a young man who gained rubber-like powers from a " +
      "cursed fruit, sets out with a growing crew to find the legendary " +
      "treasure One Piece and become the Pirate King — a premise that has " +
      "since expanded into one of the largest fictional worlds ever " +
      "serialized.",
    production: {
      studio: "Toei Animation",
      director: "various series directors across its run",
      source: "Manga by Eiichiro Oda, serialized in Weekly Shōnen Jump since 1997",
      run: "1999–present",
    },
    worldBuilding:
      "An ocean-spanning world of islands, governments, and pirate crews " +
      "held together by the Grand Line — built incrementally over decades " +
      "of serialization rather than planned out in full from the start.",
    legacy:
      "One of the best-selling manga series in history, with well over " +
      "500 million copies in print; the anime is one of the longest-" +
      "running television series of any kind, having aired weekly with " +
      "few interruptions since 1999.",
    themes:
      "Found family is the series' most consistent engine — nearly every " +
      "major arc ends with the Straw Hats absorbing someone whose " +
      "original family or crew failed them, reframing 'crew' as something " +
      "chosen rather than inherited.",
    symbolism:
      "Devil Fruits — power gained at the literal cost of never being able " +
      "to swim again — encode the series' recurring idea that meaningful " +
      "strength almost always comes with an irreversible trade-off, not a " +
      "free upgrade.",
    philosophy:
      "Luffy's worldview is closer to a lived ethic than an argued one: " +
      "freedom, defined as the right to choose your own path even at " +
      "real cost, is treated as close to an intrinsic good, echoing a " +
      "fairly optimistic humanism running underneath the adventure plotting.",
    characterPsychology:
      "Major supporting characters are consistently given a full flashback " +
      "arc explaining exactly why they want what they want before being " +
      "allowed to join the crew — the show treats backstory as a " +
      "prerequisite for earning the audience's investment, not an add-on.",
    moralConflicts:
      "The World Government and its enforcement arm, the Marines, are " +
      "written with real internal disagreement about what justice means, " +
      "consistently complicating any simple pirates-good/government-bad " +
      "reading of the setting.",
    hiddenMeanings:
      "Long-running background details — flags, dates, throwaway dialogue " +
      "— are frequently revealed to be foreshadowing planted many years " +
      "before their payoff, a hallmark of Oda's long-term plotting.",
    memorableScenes:
      "Arcs built around a crew member's personal history (rather than the " +
      "main treasure-hunting plot) are consistently the material fans " +
      "point to as the show's emotional high points, more than any single " +
      "action set piece.",
    funFacts: [
      "Eiichiro Oda has maintained an unusually consistent weekly " +
        "publishing schedule for over two decades.",
      "The manga has sold more than 500 million copies worldwide, among " +
        "the best-selling in publishing history.",
      "Oda has stated he plotted the series' broad ending years in " +
        "advance, despite its enormous ongoing length.",
      "The anime has produced over 1,000 episodes, making it one of the " +
        "longest continuously running anime series ever.",
      "Oda was a friend and admirer of Berserk creator Kentaro Miura, " +
        "whose influence he has openly acknowledged.",
    ],
    references: [
      "The Golden Age of Piracy and real historical pirates (partial " +
        "namesakes for several characters) are a loose recurring " +
        "inspiration for the setting's tone and iconography.",
      "Individual arcs draw on varied global folklore and myth — Egyptian, " +
        "Arabian, and Japanese influences all appear in different island settings.",
    ],
  },

  "vinland-saga": {
    synopsis:
      "Thorfinn grows up among Viking raiders following the death of his " +
      "father at the hands of the mercenary captain Askeladd — and the " +
      "story spends its length complicating what looked, at first, like a " +
      "straightforward revenge story.",
    production: {
      studio: "Wit Studio (Season 1), MAPPA (Season 2)",
      director: "Shūhei Yabuta",
      source: "Manga by Makoto Yukimura, serialized in Weekly Shōnen Magazine (Kodansha) since 2005",
      run: "2019–2023",
    },
    worldBuilding:
      "Grounded in real 11th-century North Atlantic history — Denmark's " +
      "rule over England, Leif Erikson, and the broader Viking Age — with " +
      "fictional characters woven into real historical events and figures.",
    legacy:
      "Widely praised for pairing a historically-researched setting with a " +
      "story that increasingly interrogates the value of the violence its " +
      "early chapters seemed to promise; the mid-series studio change from " +
      "Wit Studio to MAPPA (mirroring Attack on Titan's) was directly " +
      "addressed by both the director and manga author.",
    themes:
      "The series deliberately spends its early chapters glorifying " +
      "combat prowess only to spend the rest of the story dismantling " +
      "that glorification — Thorfinn's arc is structured as an argument " +
      "that revenge and violence are a trap disguised as purpose.",
    symbolism:
      "Land — the promise of Vinland specifically — functions as the " +
      "story's counter-symbol to the sword: a stated ambition to build " +
      "rather than take, set up as the alternative Thorfinn spends the " +
      "story slowly, painfully learning to want instead.",
    philosophy:
      "The series reads as a direct, deliberate argument for pacifism " +
      "grounded in lived consequence rather than abstract principle — " +
      "Thorfinn doesn't arrive at nonviolence through a sudden realization " +
      "but through the accumulated, specific cost of years spent as a killer.",
    characterPsychology:
      "Askeladd's calculating warmth toward Thorfinn is never fully " +
      "separable from his own guilt and ambition — the show resists " +
      "resolving him into either a father figure or a manipulator, letting " +
      "both readings sit uncomfortably true at once.",
    moralConflicts:
      "The story repeatedly asks whether a 'true warrior' who needs no " +
      "sword is a coherent ideal or a contradiction, using Thorfinn's " +
      "father's stated philosophy as a standard the rest of the story " +
      "measures every act of violence against.",
    hiddenMeanings:
      "Recurring dream sequences involving Thorfinn's father are staged " +
      "with deliberate visual stillness compared to the show's otherwise " +
      "kinetic combat, marking them as the story's actual moral compass " +
      "rather than a nostalgic aside.",
    memorableScenes:
      "The transition from the series' battle-heavy first arcs into its " +
      "quieter, agrarian second-season material is a structurally bold " +
      "choice, deliberately testing whether the audience followed the " +
      "story for violence or for Thorfinn himself.",
    funFacts: [
      "Makoto Yukimura conducted extensive historical research into the " +
        "Viking Age, and several characters are based on real historical figures.",
      "The mid-series shift in tone and studio (Wit to MAPPA) was " +
        "publicly discussed by the creative team as intentional given the " +
        "story's own thematic shift.",
      "Yukimura has cited a desire to write an 'anti-war' story from " +
        "within a genre defined by battle as a core motivation.",
      "Leif Erikson and King Canute both appear in fictionalized form " +
        "alongside the invented Thorfinn.",
      "The manga's art is noted for unusually detailed depictions of " +
        "period-accurate ships, armor, and agricultural tools.",
    ],
    references: [
      "Draws directly on real Viking Age history, particularly the " +
        "Danish conquest of England and the Norse exploration of North America.",
      "Thorfinn is loosely modeled on the historical Icelandic explorer " +
        "Thorfinn Karlsefni, reimagined with an entirely fictional backstory.",
    ],
  },

  frieren: {
    synopsis:
      "After the party of heroes defeats the Demon King, the world settles " +
      "into peace and the group drifts apart. Frieren, an elf mage for whom " +
      "a decade is a passing moment, only begins to understand what her " +
      "human companions meant to her after they are gone — and sets out on a " +
      "quieter journey to learn how short-lived people live and love.",
    production: {
      studio: "Madhouse",
      director: "Keiichirō Saitō",
      source: "Manga by Kanehito Yamada and Tsukasa Abe, serialized in Weekly Shōnen Sunday (Shogakukan) since 2020",
      run: "2023–present (Season 1: 28 episodes)",
    },
    worldBuilding:
      "A post-victory fantasy world still dotted with dungeons, old shrines " +
      "and ordinary towns. The story moves slowly across decades, so places " +
      "and people recede or grow around a protagonist who barely ages.",
    legacy:
      "Acclaimed for its calm pacing and its focus on memory and grief inside " +
      "a classic fantasy setting; its first season won several international " +
      "awards and became one of the most widely discussed anime of the 2020s.",
    themes:
      "Time, memory and the value of ordinary days. The series asks how a " +
      "long-lived person can truly know someone whose whole life fits inside " +
      "one of her journeys, and treats the effort to pay attention as the " +
      "heart of the story.",
    symbolism:
      "Swords, grimoires and keepsakes collect on Frieren's journey as small " +
      "physical records of people she barely knew the first time around; " +
      "the act of carrying these objects forward mirrors the story's idea of " +
      "grief as slow, deliberate remembrance.",
    philosophy:
      "A gentle meditation on finitude — mortality is what gives human " +
      "choices their weight, and the series treats learning to appreciate " +
      "that as a form of growth rather than a source of despair.",
    characterPsychology:
      "Frieren's detachment is not coldness but the natural tempo of a life " +
      "measured in centuries; her arc is about developing the habits of " +
      "attention that mortals learn by necessity.",
    moralConflicts:
      "The story repeatedly contrasts the value of power with the value of " +
      "kindness, and asks whether a demon can be understood through human " +
      "allegory at all — the answer it offers is deliberately uneasy.",
    hiddenMeanings:
      "The recurring image of a journey viewed end-to-end — the hero's " +
      "party retracing its own footsteps — quietly frames memory as the real " +
      "adventure the story is about.",
    memorableScenes:
      "The funeral that opens the story, and the slow sequence of quiet " +
      "encounters in its wake, are widely cited as the moment the series " +
      "makes its real premise clear without a single raised voice.",
    funFacts: [
      "Adapted from Kanehito Yamada and Tsukasa Abe's manga, which began " +
        "serialization in 2020 and is still ongoing.",
      "The anime's first season covered 28 episodes and ended on an arc " +
        "that remains one of the series' most acclaimed.",
      "Frieren's design draws on classic elf imagery, but her love of " +
        "collecting mundane spells is the characterization fans most often cite.",
      "The series' score was composed by Evan Call, known for his orchestral " +
        "work on other high-profile anime productions.",
      "It won Anime of the Year at the 2024 Crunchyroll Anime Awards.",
    ],
    references: [
      "Draws on the wider fantasy tradition of post-quest storytelling, " +
        "where the interesting question is what heroes do after the war ends.",
      "Its use of the demon as a fundamentally alien intelligence echoes " +
        "classic mythological and folkloric treatments of spirits rather than " +
        "modern monster-of-the-week conventions.",
    ],
  },

  "death-note": {
    synopsis:
      "A high-school student at the top of his country finds a notebook that " +
      "kills anyone whose name is written in it. With a death god as witness, " +
      "he sets out to punish criminals and build a perfect world — attracting " +
      "the attention of a world-famous detective who refuses to accept a " +
      "world where no one gets away with murder.",
    production: {
      studio: "Madhouse",
      director: "Tetsurō Araki",
      source: "Manga by Tsugumi Ohba and Takeshi Obata, serialized in Weekly Shōnen Jump, 2003–2006",
      run: "2006–2007 (37 episodes)",
    },
    worldBuilding:
      "Largely contemporary Japan, with a matter-of-fact supernatural premise: " +
      "shinigami, the death gods, and their notebooks. The story stays " +
      "grounded in police procedure, surveillance and media panic.",
    legacy:
      "One of the most widely watched and parodied psychological thrillers " +
      "in anime, noted for turning a simple premise into a long duel of " +
      "deduction; it also provoked real discussion about censorship and the " +
      "ethics of vigilante justice.",
    themes:
      "Power without accountability and the seduction of certainty. The " +
      "series treats the idea of deciding who deserves to live as a question " +
      "that corrupts the person asking it, even when his first intentions " +
      "seem reasonable.",
    symbolism:
      "The notebook is the story's central symbol: an ordinary, pocket-sized " +
      "object that turns judgment into a routine written act. Apples and the " +
      "shinigami's realm recur as quiet reminders of the cost attached to it.",
    philosophy:
      "A thought experiment on justice, consequentialism and the threat of " +
      "a self-appointed moral authority — the show rarely lets either side " +
      "claim a clean answer.",
    characterPsychology:
      "Light's brilliance is inseparable from his boredom and his resentment " +
      "of a world he believes is beneath him; the story is honest about how " +
      "small that first temptation is and how far it travels.",
    moralConflicts:
      "The core conflict sets two people who are each convinced they serve " +
      "the greater good against each other, and asks whether a better world " +
      "built on fear deserves the name at all.",
    hiddenMeanings:
      "The two central characters are deliberately mirrored — both brilliant, " +
      "both theatrical, both deeply invested in winning — so that the chase " +
      "reads as a battle between two versions of the same hunger.",
    memorableScenes:
      "The quiet, almost domestic duel of note-passing and potato-chip-level " +
      "planning in the early episodes is still the series' best example of " +
      "turning small gestures into high suspense.",
    funFacts: [
      "The manga ran in Weekly Shōnen Jump from 2003 to 2006 and is collected " +
        "in 12 volumes.",
      "The anime is frequently credited with bringing a new wave of " +
        "international viewers to psychological thriller anime.",
      "The series' creators, writer Tsugumi Ohba and artist Takeshi Obata, " +
        "later collaborated again on the manga Bakuman. and Platinum End.",
      "The story inspired a live-action Japanese film series and later a " +
        "stage adaptation.",
      "The death note's rules are introduced so carefully that a dedicated " +
        "fan community still debates the loopholes.",
    ],
    references: [
      "Its detective-versus-genius structure is often compared to classic " +
        "locked-room mysteries and cat-and-mouse crime fiction.",
      "The shinigami are modeled loosely on Western images of the Grim " +
        "Reaper, filtered through a distinctly casual, contemporary manga style.",
    ],
  },

  "steins-gate": {
    synopsis:
      "In a small Akihabara apartment-lab, a self-proclaimed mad scientist " +
      "and his two friends discover that their modified microwave can send " +
      "messages into the past. At first it means small prizes and strange " +
      "coincidences — then it means rewriting history, and SERN, a secretive " +
      "research institute, taking an interest in what they have built.",
    production: {
      studio: "White Fox",
      director: "Hiroshi Hamasaki and Takuya Satō",
      source: "Visual novel by 5pb. and Nitroplus (2009)",
      run: "2011 (24 episodes)",
    },
    worldBuilding:
      "A recognizable 2010s Akihabara, from small shops to the chaotic " +
      "apartment-lab, that becomes a stage for branching timeliness — each " +
      "small change ripples into a noticeably different present.",
    legacy:
      "Considered a landmark science-fiction visual novel adaptation and " +
      "widely praised for the coherence of its time-travel logic; the " +
      "franchise has expanded into games, films and sequel series.",
    themes:
      "Responsibility for the consequences of our choices, and the grief of " +
      "being the only person who remembers a changed world. The story pairs " +
      "playful laboratory comedy with the slow accumulation of real loss.",
    symbolism:
      "The microwave, the sticker-covered lab equipment and the static " +
      "fuzz of intercepting signals all suggest a world that can be tuned " +
      "like a radio; the divergence meter turns an abstract idea into a " +
      "number that keeps changing.",
    philosophy:
      "A story about determinism and its loopholes — whether the future is " +
      "fixed, and what it costs to be the one person trying to shift it.",
    characterPsychology:
      "Okabe's theatrical 'Hououin Kyouma' persona reads as a shield for " +
      "grief and guilt; the more seriously the story takes the stakes, the " +
      "more often the act drops. His friendships are the emotional core.",
    moralConflicts:
      "The story is built around the problem of who deserves saving when " +
      "every choice takes something from someone else — and whether a single " +
      "life can be worth the many it might cost.",
    hiddenMeanings:
      "The recurring perfectly ordinary dialogue lines started after every " +
      "phone call are a joke at first and a horror later — the series " +
      "teaches the audience to read routine as evidence of a loop.",
    memorableScenes:
      "The slow pivot from lab comedy into desperation over the middle " +
      "stretch — particularly the repeated, increasingly painful attempts " +
      "to undo one decision — is the heart of the show for most viewers.",
    funFacts: [
      "The original visual novel was released in 2009 by 5pb. and Nitroplus.",
      "The anime was directed by Hiroshi Hamasaki and Takuya Satō and " +
        "animated by White Fox.",
      "A feature film sequel, Steins;Gate: The Movie − Load Region of Déjà " +
        "Vu, followed in 2013.",
      "The show's opening song, 'Hacking to the Gate' by Kanako Itō, became a " +
        "lasting fan favorite.",
      "Its depiction of Akihabara in the late 2000s is now a time capsule " +
        "of the area's electronics-shop era.",
    ],
    references: [
      "Draws on real concepts from physics and information theory, including " +
        "John Titor, an internet figure whose time-travel claims are referenced " +
        "directly in the story.",
      "References SERN, a fictional stand-in for CERN, and its Large Hadron " +
        "Collider research.",
    ],
  },

  erased: {
    synopsis:
      "Satoru Fujinuma keeps finding himself thrown back a few minutes at a " +
      "time to prevent sudden tragedy — a phenomenon he calls Revival. After " +
      "a murder in the present makes him the prime suspect, Revival sends him " +
      "back eighteen years to his own childhood, where a classmate's " +
      "disappearance becomes the crime he was never able to prevent.",
    production: {
      studio: "A-1 Pictures",
      director: "Tomohiko Itō",
      source: "Manga by Kei Sanbe, serialized in Young Ace (Kadokawa), 2012–2016",
      run: "2016 (12 episodes)",
    },
    worldBuilding:
      "A snowy, working-class town in 1988 Hokkaido and the same town " +
      "eighteen years later — the contrast between the era's houses, school " +
      "and shut-down streets carries much of the story's atmosphere.",
    legacy:
      "A compact, widely watched thriller whose first episode became a " +
      "notable talking point for its structure; the anime is known as a " +
      "faithful but condensed adaptation of the manga, with a different ending.",
    themes:
      "Second chances, the failure of adults to protect children, and the " +
      "solitude of a child who has no one to tell. The story treats rescue " +
      "as a daily, unglamorous practice rather than a single heroic act.",
    symbolism:
      "Snow and the recurring image of a cold, enclosed town underline the " +
      "isolation of its children; the red of a scarf and coat marks warmth " +
      "and vulnerability against the white landscape.",
    philosophy:
      "A fairly direct moral story about responsibility: a person who can " +
      "see a disaster coming is not allowed to look away, even when it is " +
      "inconvenient or frightening.",
    characterPsychology:
      "Satoru's adult detachment comes from having survived childhood " +
      "anger and guilt; returning to his younger self lets him build the " +
      "trust he failed to offer the first time around.",
    moralConflicts:
      "The story repeatedly asks what a child could possibly have done where " +
      "adults failed, and makes the answer 'enough, if someone believed them' " +
      "the emotional spine of the mystery.",
    hiddenMeanings:
      "The title's literal meaning — a town with only me in it — describes " +
      "the protagonist's isolation, and the story's answer to it is the " +
      "recovery of ordinary connections.",
    memorableScenes:
      "The sequence of Satoru waking up in his childhood room, grounded by " +
      "the familiar ceiling and the noise of his mother in the house, is a " +
      "clean, memorable hook for the series' central premise.",
    funFacts: [
      "The manga by Kei Sanbe ran from 2012 to 2016 and was collected in " +
        "eight volumes.",
      "The 2016 anime adaptation was produced by A-1 Pictures and aired as " +
        "one twelve-episode season.",
      "The series was a notable hit on streaming platforms and helped raise " +
        "the profile of its source manga outside Japan.",
      "A live-action film adaptation of the same manga was released in " +
        "Japan in 2017.",
      "The story is set in Hokkaido, and its snowbound setting is frequently " +
        "described as a character in itself.",
    ],
    references: [
      "The villain's methods and the missing-child case draw on well-known " +
        "patterns from true-crime and detective fiction rather than the " +
        "supernatural.",
      "Satoru's ability is presented in the tradition of Japanese suspense " +
        "manga's 'ordinary person with one strange gift' premise.",
    ],
  },
};

export function getEncyclopedia(slug: string): EncyclopediaEntry | undefined {
  return ENCYCLOPEDIA[slug];
}
