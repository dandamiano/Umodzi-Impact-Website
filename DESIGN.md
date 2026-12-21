# Umodzi Impact — Design Guide

**Direction:** Warm, energetic and credible — playful in the details, professional in the message. Visitors should feel out-of-office energy *and* trust us with their team, from a youth group to a board.

Same brand assets (logo, hex colours, fonts). We change **voice, colour roles, layout energy, and interaction** — not invent a new brand.

---

## 1. Brand personality

| We are | We are not |
|--------|------------|
| Playful facilitators | A stiff consulting firm |
| Warm, energetic, human | Formal, brochure-heavy |
| Outdoor, Malawi, real teams | Stock-photo corporate |
| Clear *and* fun | Confusing jokes that hide the CTA |

**Voice test:** If the first screen could belong to any generic NGO after removing the logo, the branding is too weak. If it could belong to a bank, it’s too corporate.

**Copy tone:** Short, warm, human. Lead with the outcome in plain words; add at most one playful touch per section. Avoid invented jargon (“mission brief”, “crew”, “the trail”). Never bury the next step in a joke.

**Balance rule:** the scrapbook lives in the *frame* (photos, tape, stamps). The *message* (headlines, body copy, buttons) sits straight and reads clearly.

---

## 2. Visual concept

**Primary metaphor: scrapbook / field zine**  
Polaroids, tape, stamps, squiggles, torn edges, soft colour washes, slight tilts.

**Secondary energy:** geometric confetti (dots, squares, rings) — **no emoji**.

**One composition per first viewport:** brand signal + one stamp + one headline + one short line + one CTA group + one dominant visual. No hero card stacks, no floating promo badges on photos.

**Hero imagery (committed):** polaroid collage as the dominant visual—not a full-bleed photo plane. Keep the stack readable; one photo stamp max.

---

## 3. Colour usage

**Hex values stay fixed.** Roles and volume change for energy.  
Source of truth: `lib/brand.ts` + `color-usage-guide.html`.

| Colour | Hex | Share (feel) | Use for |
|--------|-----|--------------|---------|
| Royal blue (navy) | `#314172` | ~32% | Type, structure, primary buttons — fewer big “serious” slabs |
| Orange | `#F18B05` | ~30% | Energy: ribbons, stamps, tape, squiggles, celebration |
| Green | `#396831` | ~20% | Outdoor / alive: field washes, nature cues, values |
| Teal | `#26546B` | ~18% | Secondary motion: active nav, focus, labels |

**Surfaces (derived, not brand swatches):**

- Paper `#FFFFFF` — header, footer, calm reading  
- Mist `#FFF7EF` — warm peach-tinted quiet bands  
- Wash orange / green / teal — scrapbook fills (`wash-orange`, `wash-green`, `wash-teal`)

**Rules:**

- Orange is weak on white (~2.5:1) → accents only, not long body text  
- Header/footer stay white so the teal logo stays clear  
- Prefer alternating washes (orange / teal / green / mist) over repeated full-bleed navy  
- Do not invent a fifth brand colour or default to purple gradients / cream-serif-terracotta clichés  

---

## 4. Typography

| Role | Font | Use |
|------|------|-----|
| Display | Montserrat | Titles, stamps, UI labels |
| Serif | EB Garamond | Punchlines, witty ledes |
| Body | Arial | Supporting paragraphs |

**Type moves that feel youthful:**

- Split headlines: Montserrat lead + EB Garamond *italic* punchline (`.gallery-punch`), sitting straight  
- Hand-drawn squiggle underline — **Home hero only**  
- Stamp labels in small tracked caps — one per section  
- Short paragraphs; scannable chunks (HCI: impatient, visual-first readers)  

---

## 5. Layout & components

**Do**

- Full-bleed photo energy; overlapping polaroids; torn section edges  
- Sticky captions, tape bars, light tilts (±1–3°) — **on photos, stamps and tape only**  
- One section stamp per section; heroes may add one photo stamp  
- One job per section: one headline + short support  
- Confetti: full on the Home hero and closings; about half elsewhere  
- Senior offers (Transform, Executive Leadership Forum) use a calm card: no tape, no tilt, navy or crisp white  
- One line of real proof (from an approved case study) beats a stat strip  

**Don’t**

- Default to card grids for storytelling  
- Cards in the hero  
- Detached badges / chips floating on hero media  
- Dense newspaper columns or corporate “stat strip” clutter  
- Tilted headlines, body text or buttons  
- Decorative stamps that carry no meaning (“Bring a friend”, “All welcome”)  

**Gallery pattern (reference):** scrapbook hero → max 2-row spotlight → paginated wall → playful CTA.

---

## 6. Motion

Ship **2–3 intentional motions** per page, not constant noise.

1. Hero enter (`.motion-enter` — rise / settle / scribble)  
2–3. Page signatures — Home: audience marquee + photo strip; Services: pathway reveal; About: mission/vision + values scroll reveals  
Hover transitions and form feedback stay. Other below-fold rise/scribble stay static.

Always respect `prefers-reduced-motion`.

---

## 7. Imagery

- Real Umodzi photos: circles, outdoors, play, facilitation  
- Captions can be witty; **alt text stays descriptive**  
- Photos are the visual anchor — not abstract gradients alone  

---

## 8. Interaction (HCI)

Play raises emotion **without blocking tasks**.

| Pattern | How we use it |
|---------|----------------|
| Clear goals + feedback | Enquiry steps, page stamps, success states |
| Do, don’t only read | Short vibe quiz → packages; interactive picks |
| Micro-delight | Hover wiggles, tape, confetti on success |
| Consistent humour | Same voice on errors, 404, empty states |
| Optional easter eggs | Logo wink, funny footer — never required for the task |

**Avoid:** pointless animation, jokes that need a reread, playfulness only on Gallery while other pages stay stiff.

---

## 9. Page rollout priority

1. **Tone system** — headlines, CTAs, errors site-wide  
2. **Home** — match Gallery scrapbook energy + colour washes  
3. **Services / Packages / Experiences** — same voice and colour roles  
4. **Interactive “team vibe → package”** moment  
5. **Enquiry delight** — progress + fun confirmation  

---

## 10. Quality checks

Before shipping a page, ask:

1. Does the first viewport feel like **Umodzi + fun**, not any corporate site — and would a CEO still trust it?  
2. Are brand colours used with the **energetic roles** above?  
3. Is there a clear next step that humour doesn’t hide?  
4. Does it work on mobile without chaos? (Photo frames sit straight below 640px; stamps and tape keep their tilt.)  
5. Does reduced-motion still make sense?  

---

## File map

| File | Role |
|------|------|
| `DESIGN.md` | This guide |
| `lib/brand.ts` | Colour + font tokens / usage notes |
| `color-usage-guide.html` | Share visual for colour volume |
| `app/globals.css` | CSS tokens including washes |
| `Branding Guideline.jpg` | Original brand reference (logo, swatches) |
