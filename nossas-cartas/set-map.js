// set-map.js — PT-BR colecao -> official Pokémon CDN set-code mapping
// Built & URL-validated 2026-06-02 against the live CDNs (HTTP 200 probing).
//
// THREE image hosts exist; the resolver tries them in this order per entry:
//   1. cdn:"old" -> https://assets.pokemon.com/assets/cms2/img/cards/web/<CODE>/<CODE>_<LANG>_<NUM>.png
//                   (covers ~Base..SV06 + SWSHP promos; UNPADDED num)
//   2. cdn:"cf"  -> https://dz3we2x72f7ol.cloudfront.net/expansions/<slug>/en-us/<CODE>_<LANG>_<NUM>.png
//                   (covers SV04..SV10; UNPADDED num)
//   3. mirror    -> https://images.scrydex.com/pokemon/<mirrorId>-<NUM>/large   (universal, all eras)
//             or   https://images.pokemontcg.io/<mirrorId>/<NUM>_hires.png      (vintage..me2)
//
// `validated:true` means an actual card URL on the PRIMARY host (cdn) returned HTTP 200 during build.
// `fallback:true`  means the official pokemon.com CDN does NOT serve this set reliably; the resolver
//                  MUST use the `mirror` host (mirrorId). All fallback mirrorIds were 200-verified on scrydex.
//
// LANG: always "EN" — PT-BR cards are not scanned on these hosts, only the EN print is.
// NUM is UNPADDED on every host (strip leading zeros). `pad` is kept for reference/legacy only.

const SET_MAP = {
  // ============ SV ERA — official CDN ============
  "Escarlate e Violeta":          { cdnCode: "SV01",  cdn: "old", cfSlug: "scarlet-violet",       mirrorId: "sv1",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Scarlet & Violet base (sv1)" },
  "Scarlet & Violet":             { cdnCode: "SV01",  cdn: "old", cfSlug: "scarlet-violet",       mirrorId: "sv1",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "EN label, same set as 'Escarlate e Violeta'" },
  "Evoluções em Paldea":          { cdnCode: "SV02",  cdn: "old", cfSlug: "paldea-evolved",       mirrorId: "sv2",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Paldea Evolved (sv2)" },
  "Paldea Evolved":               { cdnCode: "SV02",  cdn: "old", cfSlug: "paldea-evolved",       mirrorId: "sv2",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "EN label of Evoluções em Paldea" },
  "Obsidiana em Chamas":          { cdnCode: "SV03",  cdn: "old", cfSlug: "obsidian-flames",      mirrorId: "sv3",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Obsidian Flames (sv3)" },
  "Chamas Obsidianas":            { cdnCode: "SV03",  cdn: "old", cfSlug: "obsidian-flames",      mirrorId: "sv3",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "alt PT name for Obsidian Flames (sv3)" },
  "Obsidian Flames":              { cdnCode: "SV03",  cdn: "old", cfSlug: "obsidian-flames",      mirrorId: "sv3",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "EN label (sv3)" },
  "Pokémon 151":                  { cdnCode: "SV3pt5",cdn: "cf",  cfSlug: "151",                 mirrorId: "sv3pt5",  lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "151 (sv3pt5); CloudFront slug '151'" },
  "Fenda Paradoxal":              { cdnCode: "SV04",  cdn: "old", cfSlug: "paradox-rift",         mirrorId: "sv4",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Paradox Rift (sv4); on BOTH old+cf" },
  "Destinos de Paldea":           { cdnCode: "SV4pt5",cdn: "cf",  cfSlug: "paldean-fates",        mirrorId: "sv4pt5",  lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Paldean Fates (sv4pt5)" },
  "Forças Temporais":             { cdnCode: "SV05",  cdn: "old", cfSlug: "temporal-forces",      mirrorId: "sv5",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Temporal Forces (sv5)" },
  "Temporal Forces":              { cdnCode: "SV05",  cdn: "old", cfSlug: "temporal-forces",      mirrorId: "sv5",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "EN label (sv5)" },
  "Conflito Primitivo":           { cdnCode: "XY5",   cdn: "old", cfSlug: null,                   mirrorId: "xy5",     lang: "EN", pad: 3, era: "XY",   validated: true,  fallback: false, notes: "Primal Clash (xy5), printedTotal 160 — NOT an SV set" },
  "Máscaras do Crepúsculo":       { cdnCode: "SV06",  cdn: "old", cfSlug: "twilight-masquerade",  mirrorId: "sv6",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Twilight Masquerade (sv6)" },
  "Fábulas Nebulosas":            { cdnCode: "SV6pt5",cdn: "cf",  cfSlug: "shrouded-fable",       mirrorId: "sv6pt5",  lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Shrouded Fable (sv6pt5)" },
  "Coroa Estelar":                { cdnCode: "SV07",  cdn: "cf",  cfSlug: "stellar-crown",        mirrorId: "sv7",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Stellar Crown (sv7); CloudFront only" },
  "Fagulhas Impetuosas":          { cdnCode: "SV08",  cdn: "cf",  cfSlug: "surging-sparks",       mirrorId: "sv8",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Surging Sparks (sv8); CloudFront only" },
  "Evoluções Prismáticas":        { cdnCode: "SV8pt5",cdn: "cf",  cfSlug: "prismatic-evolutions", mirrorId: "sv8pt5",  lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Prismatic Evolutions (sv8pt5)" },
  "Amigos de Jornada":            { cdnCode: "SV09",  cdn: "cf",  cfSlug: "journey-together",      mirrorId: "sv9",     lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Journey Together (sv9); CloudFront only" },
  "Destined Rivals":              { cdnCode: "SV10",  cdn: "cf",  cfSlug: "destined-rivals",       mirrorId: "sv10",    lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "Destined Rivals (sv10); CloudFront only" },
  "Rivais Predestinados":         { cdnCode: "SV10",  cdn: "cf",  cfSlug: "destined-rivals",       mirrorId: "sv10",    lang: "EN", pad: 3, era: "SV",   validated: true,  fallback: false, notes: "PT label of Destined Rivals (sv10)" },
  "Raio Preto":                   { cdnCode: "ZSV10pt5", cdn: "mirror", cfSlug: "black-bolt",      mirrorId: "zsv10pt5",lang: "EN", pad: 3, era: "SV",   validated: false, fallback: true,  notes: "Black Bolt (zsv10pt5); official CDN code unverified -> mirror" },
  "Fogo Branco":                  { cdnCode: "RSV10pt5", cdn: "mirror", cfSlug: "white-flare",     mirrorId: "rsv10pt5",lang: "EN", pad: 3, era: "SV",   validated: false, fallback: true,  notes: "White Flare (rsv10pt5); official CDN code unverified -> mirror" },

  // ============ MEGA EVOLUTION ERA (2025-2026) — mirror only ============
  "Megaevolução":                 { cdnCode: "ME1",   cdn: "mirror", cfSlug: "mega-evolution",    mirrorId: "me1",     lang: "EN", pad: 3, era: "ME",   validated: false, fallback: true,  notes: "Mega Evolution (me1, printedTotal 132); official CF code not resolved -> mirror" },
  "Promo Megaevolução":           { cdnCode: "MEP",   cdn: "mirror", cfSlug: null,                mirrorId: "mep",     lang: "EN", pad: 3, era: "ME",   promo: true, validated: false, fallback: true, notes: "Mega Evolution promos (mep); numero 'MEP 003' -> mirror mep-3" },
  "Fogo Fantasmagórico":          { cdnCode: "ME2",   cdn: "mirror", cfSlug: "phantasmal-flames",  mirrorId: "me2",     lang: "EN", pad: 3, era: "ME",   validated: false, fallback: true,  notes: "Phantasmal Flames (me2, printedTotal 94) -> mirror" },
  "Heróis Excelsos":              { cdnCode: "ME2pt5",cdn: "mirror", cfSlug: "ascended-heroes",    mirrorId: "me2pt5",  lang: "EN", pad: 3, era: "ME",   validated: false, fallback: true,  notes: "Ascended Heroes (me2pt5, printedTotal 217) -> mirror (scrydex only)" },
  "Ordem Perfeita":               { cdnCode: "ME3",   cdn: "mirror", cfSlug: "perfect-order",      mirrorId: "me3",     lang: "EN", pad: 3, era: "ME",   validated: false, fallback: true,  notes: "Perfect Order (me3, printedTotal 88) -> mirror (scrydex only)" },
  "Equilíbrio Perfeito":          { cdnCode: "ME3",   cdn: "mirror", cfSlug: "perfect-order",      mirrorId: "me3",     lang: "EN", pad: 3, era: "ME",   validated: false, fallback: true,  notes: "Official PT name 'Megaevolução — Equilíbrio Perfeito' = Perfect Order (me3)" },
  "Mega Evolution Energies":      { cdnCode: "MEE",   cdn: "mirror", cfSlug: null,                mirrorId: "mee",     lang: "EN", pad: 3, era: "ME",   energy: true, validated: false, fallback: true, notes: "ME basic-energy subset; numero 'MEE 005' -> mirror mee-5 (scrydex only)" },

  // ============ SV PROMOS & ENERGIES — mirror only ============
  "Promo Escarlate e Violeta":            { cdnCode: "SVP", cdn: "mirror", cfSlug: null, mirrorId: "svp", lang: "EN", pad: 3, era: "SV", promo: true,  validated: false, fallback: true, notes: "SV Black Star Promos (svp); numero 'SVP 145' -> mirror svp-145. NOT on assets.pokemon.com." },
  "Promo Black Star Escarlate e Violeta": { cdnCode: "SVP", cdn: "mirror", cfSlug: null, mirrorId: "svp", lang: "EN", pad: 3, era: "SV", promo: true,  validated: false, fallback: true, notes: "Same SV promo set (svp); numero 'SVP 159/195/211/212/225'." },
  "Energias de Escarlate e Violeta":      { cdnCode: "SVE", cdn: "mirror", cfSlug: null, mirrorId: "sve", lang: "EN", pad: 3, era: "SV", energy: true, validated: false, fallback: true, notes: "SV Energies (sve); numero 'SVE 007' -> mirror sve-7." },
  "Scarlet & Violet Energies":            { cdnCode: "SVE", cdn: "mirror", cfSlug: null, mirrorId: "sve", lang: "EN", pad: 3, era: "SV", energy: true, validated: false, fallback: true, notes: "EN label of SV Energies (sve)." },

  // ============ SWSH ERA — official CDN ============
  "Espada e Escudo":              { cdnCode: "SWSH1",  cdn: "old", cfSlug: null, mirrorId: "swsh1",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Sword & Shield base (swsh1)" },
  "Rixa Rebelde":                 { cdnCode: "SWSH2",  cdn: "old", cfSlug: null, mirrorId: "swsh2",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Rebel Clash (swsh2)" },
  "Escuridão Incandescente":      { cdnCode: "SWSH3",  cdn: "old", cfSlug: null, mirrorId: "swsh3",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Darkness Ablaze (swsh3, printedTotal 189)" },
  "Estilos de Batalha":           { cdnCode: "SWSH5",  cdn: "old", cfSlug: null, mirrorId: "swsh5",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Battle Styles (swsh5)" },
  "Reinado Arrepiante":           { cdnCode: "SWSH6",  cdn: "old", cfSlug: null, mirrorId: "swsh6",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Chilling Reign (swsh6)" },
  "Céus em Evolução":             { cdnCode: "SWSH7",  cdn: "old", cfSlug: null, mirrorId: "swsh7",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Evolving Skies (swsh7)" },
  "Golpe Fusão":                  { cdnCode: "SWSH8",  cdn: "old", cfSlug: null, mirrorId: "swsh8",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Fusion Strike (swsh8, printedTotal 264)" },
  "Fusão de Destinos":            { cdnCode: "SWSH8",  cdn: "old", cfSlug: null, mirrorId: "swsh8",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "PT-BR Fusion Strike (swsh8, printedTotal 124 printed range)" },
  "Astros Cintilantes":           { cdnCode: "SWSH9",  cdn: "old", cfSlug: null, mirrorId: "swsh9",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Brilliant Stars (swsh9)" },
  "Brilliant Stars":              { cdnCode: "SWSH9",  cdn: "old", cfSlug: null, mirrorId: "swsh9",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "EN label (swsh9)" },
  "Estrelas Radiantes":           { cdnCode: "SWSH9",  cdn: "old", cfSlug: null, mirrorId: "swsh9",      lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "PT-BR Brilliant Stars (swsh9, printedTotal 172/189-range)" },
  "Astral Radiance":              { cdnCode: "SWSH10", cdn: "old", cfSlug: null, mirrorId: "swsh10",     lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Astral Radiance (swsh10)" },
  "Origem Perdida":               { cdnCode: "SWSH11", cdn: "old", cfSlug: null, mirrorId: "swsh11",     lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Lost Origin (swsh11)" },
  "Lost Origin":                  { cdnCode: "SWSH11", cdn: "old", cfSlug: null, mirrorId: "swsh11",     lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "EN label (swsh11)" },
  "Tempestade Prateada":          { cdnCode: "SWSH12", cdn: "old", cfSlug: null, mirrorId: "swsh12",     lang: "EN", pad: 3, era: "SWSH", validated: true,  fallback: false, notes: "Silver Tempest (swsh12)" },
  "Crown Zenith":                 { cdnCode: "SWSH12.5", cdn: "mirror", cfSlug: "crown-zenith", mirrorId: "swsh12pt5", lang: "EN", pad: 3, era: "SWSH", validated: false, fallback: true, notes: "Crown Zenith (swsh12pt5); not on assets.pokemon.com -> mirror" },
  "Realeza Absoluta":             { cdnCode: "SWSH12.5", cdn: "mirror", cfSlug: "crown-zenith", mirrorId: "swsh12pt5", lang: "EN", pad: 3, era: "SWSH", validated: false, fallback: true, notes: "PT-BR Crown Zenith (swsh12pt5); printedTotal 159, e.g. Lost Vacuum 135/159 -> mirror" },
  "Destinos Brilhantes":          { cdnCode: "SWSH45", cdn: "mirror", cfSlug: "shining-fates", mirrorId: "swsh45", lang: "EN", pad: 3, era: "SWSH", validated: false, fallback: true, notes: "Shining Fates (swsh45, printedTotal 72); not on old CDN -> mirror" },
  "Promo Black Star Espada e Escudo": { cdnCode: "SWSHP", cdn: "old", cfSlug: null, mirrorId: "swshp", lang: "EN", pad: 0, era: "SWSH", promo: true, validated: true, fallback: false, notes: "SWSH promos; numero 'SWSH014' -> file SWSHP_EN_SWSH014.png (full code, NO zero strip)" },

  // ============ SM ERA — official CDN ============
  "Sol e Lua":                    { cdnCode: "SM1",  cdn: "old", cfSlug: null, mirrorId: "sm1",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Sun & Moon (sm1)" },
  "Guardiões Ascendentes":        { cdnCode: "SM2",  cdn: "old", cfSlug: null, mirrorId: "sm2",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Guardians Rising (sm2)" },
  "Sombras Ardentes":             { cdnCode: "SM3",  cdn: "old", cfSlug: null, mirrorId: "sm3",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Burning Shadows (sm3)" },
  "Invasão Carmesim":             { cdnCode: "SM4",  cdn: "old", cfSlug: null, mirrorId: "sm4",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Crimson Invasion (sm4)" },
  "Ultra Prisma":                 { cdnCode: "SM5",  cdn: "old", cfSlug: null, mirrorId: "sm5",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Ultra Prism (sm5)" },
  "Luz Proibida":                 { cdnCode: "SM6",  cdn: "old", cfSlug: null, mirrorId: "sm6",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Forbidden Light (sm6)" },
  "Tempestade Celestial":         { cdnCode: "SM7",  cdn: "old", cfSlug: null, mirrorId: "sm7",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Celestial Storm (sm7)" },
  "União de Aliados":             { cdnCode: "SM9",  cdn: "old", cfSlug: null, mirrorId: "sm9",  lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Team Up (sm9, printedTotal 181)" },
  "Elos Inquebráveis":            { cdnCode: "SM10", cdn: "old", cfSlug: null, mirrorId: "sm10", lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Unbroken Bonds (sm10)" },
  "Sintonia Mental":              { cdnCode: "SM11", cdn: "old", cfSlug: null, mirrorId: "sm11", lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Unified Minds (sm11, printedTotal 236)" },
  "Eclipse Cósmico":              { cdnCode: "SM12", cdn: "old", cfSlug: null, mirrorId: "sm12", lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Cosmic Eclipse (sm12)" },
  "Majestade de Dragões":         { cdnCode: "SM75", cdn: "old", cfSlug: null, mirrorId: "sm75", lang: "EN", pad: 3, era: "SM", validated: true,  fallback: false, notes: "Dragon Majesty (sm75, printedTotal 70)" },

  // ============ XY ERA — official CDN ============
  "XY":                           { cdnCode: "XY1",  cdn: "mirror", cfSlug: null, mirrorId: "xy1",  lang: "EN", pad: 3, era: "XY", validated: false, fallback: true,  notes: "XY base (xy1); old CDN missing tested num -> mirror (code XY1 itself is correct)" },
  "Punhos Furiosos":              { cdnCode: "XY3",  cdn: "old", cfSlug: null, mirrorId: "xy3",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Furious Fists (xy3)" },
  "Força Fantasma":               { cdnCode: "XY4",  cdn: "old", cfSlug: null, mirrorId: "xy4",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Phantom Forces (xy4, printedTotal 119)" },
  "Céus Estrondosos":             { cdnCode: "XY6",  cdn: "old", cfSlug: null, mirrorId: "xy6",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Roaring Skies (xy6, printedTotal 108)" },
  "Roaring Skies":                { cdnCode: "XY6",  cdn: "old", cfSlug: null, mirrorId: "xy6",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "EN label (xy6)" },
  "Turbo Revolução":              { cdnCode: "XY8",  cdn: "old", cfSlug: null, mirrorId: "xy8",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "BREAKthrough (xy8, printedTotal 162)" },
  "Turbo Colisão":                { cdnCode: "XY9",  cdn: "old", cfSlug: null, mirrorId: "xy9",  lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "BREAKpoint (xy9, printedTotal 122)" },
  "Destinos Conflitantes":        { cdnCode: "XY10", cdn: "old", cfSlug: null, mirrorId: "xy10", lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Fates Collide (xy10, printedTotal 124)" },
  "Cerco de Vapor":               { cdnCode: "XY11", cdn: "old", cfSlug: null, mirrorId: "xy11", lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Steam Siege (xy11)" },
  "Evoluções":                    { cdnCode: "XY12", cdn: "old", cfSlug: null, mirrorId: "xy12", lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Evolutions (xy12)" },
  "Gerações":                     { cdnCode: "G1",   cdn: "old", cfSlug: null, mirrorId: "g1",   lang: "EN", pad: 3, era: "XY", validated: true,  fallback: false, notes: "Generations (g1)" },

  // ============ BW ERA — official CDN ============
  "Black & White":                { cdnCode: "BW1",  cdn: "old", cfSlug: null, mirrorId: "bw1",  lang: "EN", pad: 3, era: "BW", validated: true,  fallback: false, notes: "Black & White base (bw1)" },
  "Próximos Destinos":            { cdnCode: "BW4",  cdn: "old", cfSlug: null, mirrorId: "bw4",  lang: "EN", pad: 3, era: "BW", validated: true,  fallback: false, notes: "Next Destinies (bw4, printedTotal 99)" },
  "Dragões Exaltados":            { cdnCode: "BW6",  cdn: "old", cfSlug: null, mirrorId: "bw6",  lang: "EN", pad: 3, era: "BW", validated: true,  fallback: false, notes: "Dragons Exalted (bw6, printedTotal 124)" },
  "Tempestade de Plasma":         { cdnCode: "BW8",  cdn: "old", cfSlug: null, mirrorId: "bw8",  lang: "EN", pad: 3, era: "BW", validated: true,  fallback: false, notes: "Plasma Storm (bw8, printedTotal 135)" },

  // ============ OTHER / mirror-resolved ============
  "Pokémon GO":                   { cdnCode: "PGO",  cdn: "mirror", cfSlug: "pokemon-go", mirrorId: "pgo", lang: "EN", pad: 3, era: "SWSH", validated: false, fallback: true, notes: "Pokémon GO (pgo); not on old CDN -> mirror" },

  // ============ INDETERMINATE — no scan resolvable ============
  "Energia Sol e Lua 2017":       { cdnCode: null, cdn: "none", cfSlug: null, mirrorId: null, lang: "EN", pad: 3, era: "SM", validated: false, fallback: true, notes: "numero 'Sem número' (no collector number) — cannot resolve a scan." },
  "Energia básica":               { cdnCode: null, cdn: "none", cfSlug: null, mirrorId: null, lang: "EN", pad: 3, era: "?",  validated: false, fallback: true, notes: "numero '-' (unknown set/number from photo) — cannot resolve." },
  "Coleção indeterminada pela foto": { cdnCode: null, cdn: "none", cfSlug: null, mirrorId: null, lang: "EN", pad: 3, era: "?", validated: false, fallback: true, notes: "numero '-' set undetermined — cannot resolve." },
  "Evoluções Prismáticas ou Heróis Excelsos": { cdnCode: null, cdn: "ambiguous", cfSlug: null, mirrorId: "sv8pt5", lang: "EN", pad: 3, era: "SV", validated: false, fallback: true, notes: "Ambiguous between sv8pt5 (Prismatic) and me2pt5 (Ascended); numero '004/131 ou 016/217'. Default mirror sv8pt5; needs manual confirm." },
};

// ---------------------------------------------------------------------------
// numToken(numero, entry) -> { num, code, mirrorNum }
//   num       : token for the <CODE>_<LANG>_<num>.png filename (UNPADDED on all live hosts)
//   code      : effective set code for the filename (usually entry.cdnCode; SWSH promos override)
//   mirrorNum : token for the mirror hosts (scrydex/pokemontcg.io); always unpadded, no prefix
//
// Handles:
//   "109/119"  -> num "109"
//   "9/102"    -> num "9"            (UNPADDED — assets.pokemon.com & cloudfront are unpadded)
//   "057/064"  -> num "57"           (strip leading zeros)
//   "SVP 145"  -> num "145", mirrorNum "145"   (promo: drop the "SVP " prefix)
//   "MEE 005"  -> num "5"
//   "SWSH014"  -> num "SWSH014"      (SWSH promo: file keeps full code; code becomes "SWSHP")
//   "Sem número" / "-" / "X ou Y" -> num null (unresolvable)
// ---------------------------------------------------------------------------
function numToken(numero, entry) {
  const out = { num: null, code: entry ? entry.cdnCode : null, mirrorNum: null };
  if (!numero || typeof numero !== "string") return out;
  const s = numero.trim();

  // unresolvable
  if (s === "-" || /sem n[úu]mero/i.test(s) || /\bou\b/i.test(s)) return out;

  // SWSH black-star promo: "SWSH014" -> keep full token, code = SWSHP
  let m = s.match(/^SWSH(\d+)$/i);
  if (m) {
    const full = "SWSH" + m[1];               // preserve original zero-padding
    out.code = "SWSHP";
    out.num = full;                           // old CDN file: SWSHP_EN_SWSH014.png
    out.mirrorNum = full;                     // scrydex: swshp-SWSH014
    return out;
  }

  // Prefixed promo/energy codes: "SVP 145", "SVE 007", "MEE 005", "MEP 003"
  m = s.match(/^([A-Za-z]+)\s+0*(\d+)$/);
  if (m) {
    const n = m[2];                           // unpadded
    out.num = n;
    out.mirrorNum = n;
    return out;
  }

  // Standard "NUM/TOTAL"
  m = s.match(/^0*(\d+)\s*\/\s*\d+/);
  if (m) {
    out.num = m[1];                           // unpadded left side
    out.mirrorNum = m[1];
    return out;
  }

  // Bare number "85" / "099"
  m = s.match(/^0*(\d+)$/);
  if (m) { out.num = m[1]; out.mirrorNum = m[1]; return out; }

  return out;
}

// ---------------------------------------------------------------------------
// buildUrl(entry, numero) -> ordered array of candidate URLs (try in order).
// The resolver should request each until one returns HTTP 200.
// ---------------------------------------------------------------------------
function buildUrl(entry, numero) {
  if (!entry) return [];
  const t = numToken(numero, entry);
  if (t.num == null && t.mirrorNum == null) return [];
  const urls = [];
  const code = t.code || entry.cdnCode;
  const lang = entry.lang || "EN";

  if (entry.cdn === "old" && code && t.num) {
    urls.push(`https://assets.pokemon.com/assets/cms2/img/cards/web/${code}/${code}_${lang}_${t.num}.png`);
  }
  if (entry.cdn === "cf" && entry.cfSlug && code && t.num) {
    urls.push(`https://dz3we2x72f7ol.cloudfront.net/expansions/${entry.cfSlug}/en-us/${code}_${lang}_${t.num}.png`);
  }
  // mirror fallbacks (universal). scrydex first (broadest coverage incl. newest sets), then pokemontcg.io.
  if (entry.mirrorId && t.mirrorNum) {
    urls.push(`https://images.scrydex.com/pokemon/${entry.mirrorId}-${t.mirrorNum}/large`);
    urls.push(`https://images.pokemontcg.io/${entry.mirrorId}/${t.mirrorNum}_hires.png`);
  }
  return urls;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SET_MAP, numToken, buildUrl };
}
