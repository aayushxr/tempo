# How the hero film is made

The source is `public/video/kitchen-hero.mp4` (1280 x 674, filmed by hand) and `still.jpg`, a sharp photo of the same shot. The scripts read and write the folder they are run from, so run them from an empty working folder.

1. `matte.py CLIP rvm.onnx matte.mkv 0 330`: a rough outline of the chef in every frame, with Robust Video Matting (`rvm_mobilenetv3_fp32.onnx` from github.com/PeterL1n/RobustVideoMatting, not kept here).
2. `lock.py 330`: lines every frame up with the photo, so the camera stands still (`lock.npy`).
3. `crops.py crops 60-328`, then `cut.py BiRefNet-matting 1024 1 crops fine`: the fine outline of his head and shoulders, with BiRefNet (github.com/ZhengPeng7/BiRefNet, MIT). The rough one cuts his dark hair flat against the dark hood; this one does not. Then `steady.py crops fine steady 60-328`, which stops the hairline shimmering.
4. `build.py 72 328 23`: frames 72 to 328 joined into a loop. The photo is used wherever nothing moves. It writes `hero.mp4` (copy to `public/video/hero-kitchen-film-2.mp4`), and `first.png` and `first-matte.png`, the film's first frame and its outline.
5. `stills.sh`: the still layers from that first frame (copy to `public/photos/`), so the film takes over without a jump.

Python needs `opencv-python-headless`, `onnxruntime` and `numpy<2.3`; `cut.py` needs `torch`, `torchvision`, `transformers<5`, `timm`, `kornia` and `einops`. Files in `public/` are cached for a month: give a new version a new name. The frame sizes are repeated in `new/hero-film.tsx`, and the outline's part of the picture in `.hero-part` in `globals.css`.
