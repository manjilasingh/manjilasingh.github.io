# Photos

Drop your photos into this folder with these exact names. Each one replaces its placeholder on the site automatically.

| File | Where it shows | Best shape |
| --- | --- | --- |
| `hero.jpg` | Polaroid pinned to the terminal in the hero | Portrait, about 4:5 |
| `awi.jpg` | Attached to the Development Operations Engineer I entry | Portrait, about 4:5 |
| `research.jpg` | Attached to the Graduate Research Assistant entry | Portrait, about 4:5 |
| `webdev.jpg` | Attached to the Web Developer Student Assistant entry | Portrait, about 4:5 |
| `grad-bs.jpg` | Bachelor's degree card | 4:3 frame; portrait photos work (crop keeps the lower part) |
| `grad-ms.jpg` | Master's degree card | 4:3 frame; portrait photos work (crop keeps the lower part) |
| `contact.jpg` | Portrait in the Contact section, shown through a hole torn in the paper | Portrait, 3:4 |

Tips: keep each file under about 500 KB (resize to roughly 1200 px on the long side).

**Use `.jpg` or `.png` only.** Most browsers can't show iPhone `.heic` photos, and GitHub Pages treats
`photo.JPG` and `photo.jpg` as different files, so keep extensions lowercase. To convert a HEIC on a Mac:

```bash
sips -Z 1600 -s format jpeg -s formatOptions 82 IMG_1234.heic --out research.jpg
```

Your full-size originals are in `originals/`, which is git-ignored so they never get uploaded.
