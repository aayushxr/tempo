#!/bin/sh
# The still layers, from the film's first frame (first.png, first-matte.png): the photo, the chef on his part of it, and his shadow.
set -e
P='860x446+200+215'
convert first.png -quality 86 -interlace JPEG hero-film-still-2.jpg
convert first.png \( first-matte.png -colorspace gray -level 24%,84% \) -alpha off -compose CopyOpacity -composite \
  -crop $P +repage -quality 84 hero-film-chef-2.webp
convert first-matte.png -colorspace gray -crop $P +repage -resize 200x104! -negate -quality 80 hero-film-shade.webp
