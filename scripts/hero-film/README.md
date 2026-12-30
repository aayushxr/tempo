# How the hero film is made

The source is `public/video/kitchen-hero.mp4` (1280 x 674, filmed by hand) and `still.jpg`, a sharp photo of the same shot. The scripts write to the folder they are run from, so run them from an empty working folder.

1. `matte.py CLIP rvm.onnx matte.mkv 0 330`: the chef's outline in every frame, with Robust Video Matting (`rvm_mobilenetv3_fp32.onnx` from github.com/PeterL1n/RobustVideoMatting, not kept here).
2. `lock.py 330`: lines every frame up with the photo, so the camera stands still (`lock.npy`).
3. `build.py 72 328 23`: frames 72 to 328 joined into a loop. The photo is used wherever nothing moves. It writes `hero.mp4` (copy to `public/video/hero-kitchen-cutout.mp4`), and `first.png` and `first-matte.png`, the film's first frame and its outline.
4. The still layers come from that first frame, so the film takes over without a jump:

```sh
convert first.png -quality 86 -interlace JPEG hero-film-still.jpg
convert first.png \( first-matte.png -colorspace gray -level 8%,92% \) -alpha off -compose CopyOpacity -composite \
  -crop 420x560+412+256 +repage -quality 84 hero-film-chef.webp
```

Python needs `opencv-python-headless`, `onnxruntime` and `numpy<2.3`. Files in `public/` are cached for a month: give a new version a new name. The frame sizes are repeated in `new/hero-film.tsx`, and the crop box in `.hero-chef` in `globals.css`.
