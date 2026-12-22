#!/bin/bash
set -eu
mkdir -p shots
node run.mjs full
node score.mjs
ffmpeg -v error -y -f s16le -ar 48000 -ac 2 -i score.pcm -af loudnorm=I=-16:TP=-1.5:LRA=10 -ar 48000 music.wav
ffmpeg -v error -y -framerate 24 -i shots/%d.jpg -i music.wav -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset fast -crf 16 -c:a aac -b:a 224k -movflags +faststart jiangge-christmas-tree.mp4
