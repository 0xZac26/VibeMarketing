# Question Bank

This directory contains the pairwise comparison questions used in the aesthetic quiz. Each question presents two images side-by-side and asks the user to pick which feels more appealing. The responses are used to infer aesthetic preferences across multiple dimensions.

## Folder Structure

```
/question_bank/
  README.md          ← you are here
  /sets/
    /q001/
      metadata.json  ← question config, tags, and dimension info
      a.svg          ← image for option A
      b.svg          ← image for option B
    /q002/
      ...
```

Each question lives in its own numbered subfolder under `/sets/`. The folder name matches the `id` field in `metadata.json`.

## metadata.json Format

```json
{
  "id": "q001",
  "type": "pairwise",
  "dimension": "lighting",
  "prompt": "Which feels more appealing to you?",
  "options": [
    {
      "id": "a",
      "label": "Option A",
      "file": "a.svg",
      "tags": ["soft_light", "diffused", "natural_light", "low_contrast", "editorial", "warm"]
    },
    {
      "id": "b",
      "label": "Option B",
      "file": "b.svg",
      "tags": ["hard_flash", "high_contrast", "commercial", "sharp", "cold_tones"]
    }
  ]
}
```

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier, matches folder name (e.g. `"q001"`) |
| `type` | string | Always `"pairwise"` for this question format |
| `dimension` | string | The aesthetic dimension this question probes (see below) |
| `prompt` | string | The question text shown to the user |
| `options` | array | Exactly two options: `a` and `b` |
| `options[].id` | string | `"a"` or `"b"` |
| `options[].label` | string | Display label shown under the image |
| `options[].file` | string | Image filename relative to the question folder |
| `options[].tags` | string[] | Semantic tags applied when user selects this option |

## Aesthetic Dimensions

The quiz currently covers six dimensions. Each question is associated with one:

| Dimension | Question | Description |
|-----------|----------|-------------|
| `lighting` | q001 | Soft/diffused vs. hard/flash lighting style |
| `saturation` | q002 | Muted/desaturated vs. vivid/bold color palette |
| `minimalism` | q003 | Sparse negative space vs. rich layered complexity |
| `warmth` | q004 | Warm golden tones vs. cool blue tones |
| `cinematic` | q005 | Moody editorial/film aesthetic vs. clean studio commercial |
| `realism` | q006 | Raw documentary/analog feel vs. stylized illustration |

## Tag System

Tags are accumulated as the user makes choices. When a user selects option A in q001, all tags from that option (`soft_light`, `diffused`, etc.) are added to their preference profile. After the quiz, the tag frequencies are used to match the user to a visual aesthetic persona (e.g. "editorial minimalist", "bold commercial", "warm analog").

Tags should be:
- lowercase with underscores
- reusable across questions where the same quality appears
- descriptive of the visual/aesthetic quality, not subjective value judgments

## Adding a New Question

1. Create a new folder under `/sets/` using the next available number:
   ```
   /question_bank/sets/q007/
   ```

2. Add two image files (`a.svg` and `b.svg`, or `.jpg`/`.png` for real photos). SVGs should be 400×300px.

3. Create `metadata.json` following the format above. Choose an existing `dimension` or introduce a new one if the question probes a genuinely new aesthetic axis.

4. Register the new question in whatever index or config file the application uses to load the question set (e.g. a questions array in the app config or a database seed).

5. Make sure each option has at least 3–5 meaningful tags that will contribute usefully to the preference profile.

## Image Guidelines

- **Size:** 400 × 300 pixels (4:3 aspect ratio)
- **Format:** SVG preferred for sample/placeholder images; JPEG or PNG for real photography
- **File names:** Always `a.svg`/`a.jpg` and `b.svg`/`b.jpg` — the `file` field in metadata determines the actual filename used
- **Visual contrast:** The two options in a question should be clearly distinct so the user's choice is meaningful
- **Text labels:** Optional subtle text within the image can reinforce the concept, but should not be the primary differentiator
