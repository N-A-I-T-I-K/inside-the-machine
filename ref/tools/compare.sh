#!/bin/sh
# usage: tools/compare.sh my_render.mp4  -> per-frame SSIM vs reference (1.0 = identical)
ffmpeg -i "$1" -i reference.mp4 -lavfi "[0:v]scale=720:1280,fps=30[a];[1:v]fps=30[b];[a][b]ssim=stats_file=ssim.log" -f null - 2>&1 | grep SSIM
# per-second average:
awk -F'[ :]' '{for(i=1;i<=NF;i++) if($i=="All") {s=int(($2-1)/30); t[s]+=$(i+1); n[s]++}} END{for(k=0;k<28;k++) printf "t=%2ds ssim=%.3f\n",k,t[k]/n[k]}' ssim.log
