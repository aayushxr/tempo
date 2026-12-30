# How the kit film is made

The film in the package section: one sensor turns, the base station turns in beside it, the other sensors settle and the power cable runs off to the right. 240 frames at 60 a second, 4 seconds, 1440 x 1440. `scene.js` holds the 3D models (the same ones as in our product films) and the movement, in `frame(p)`.

From an empty working folder:

```sh
R=PATH/TO/REPO
$R/scripts/kit-film/render.sh 240 0 119 & $R/scripts/kit-film/render.sh 240 120 239 & wait
ffmpeg -framerate 60 -i %03d.webp -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 21 -movflags +faststart kit-film.mp4
```

The first and last stills (`kit-film-first.webp`, `kit-film-last.webp`) come from the finished film, not from the frames, so nothing jumps when it starts or stops.

- The background is the panel's own colour, violet-50 (`#f4f1ff`). Change both together.
- The callouts' places in `new/package.tsx` are in % of the last frame. If the last frame changes, set them again.
- Files in `public/` are cached for a month: give a new version a new name.
