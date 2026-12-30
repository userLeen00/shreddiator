#!/bin/zsh
# TEMPORARY deep voice (the Mac's own "Daniel", made lower, with a big hall behind it). To be replaced by a real person before the site goes public:
# put a recording in assets/sound/ with the same name (say-name.m4a, say-five.m4a, say-stand.m4a).
cd "${0:A:h}/.."; T=$(mktemp -d)
one() { say -v Daniel -r $3 -o $T/$1.aiff "$2"
  ffmpeg -v error -y -i $T/$1.aiff -filter_complex "[0:a]aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB,apad=pad_dur=2.6,asplit=3[a][b][c];[a]asetrate=44100*0.80,aresample=44100[a1];[b]asetrate=44100*0.504,aresample=44100,atempo=1.587,volume=0.75[b1];[c]asetrate=44100*0.80,aresample=44100,highpass=f=260,aecho=0.8:0.9:67|113|179|271|397|563:0.5|0.44|0.38|0.31|0.24|0.17,lowpass=f=2600,volume=0.42[c1];[a1][b1][c1]amix=inputs=3:normalize=0,bass=g=5:f=110,acompressor=threshold=-20dB:ratio=4:attack=4:release=160:makeup=4,alimiter=limit=0.8,afade=t=out:st=$4:d=0.7,atrim=0:$(( $4 + 0.7 ))" -ac 2 -c:a aac -b:a 128k assets/sound/$1.m4a || echo "failed $1"; }
one say-name "Shred-diator. [[slnc 350]] Built to fight for its life." 125 4.6
one say-five "Five go in. [[slnc 450]] One drives out." 125 4.0
one say-stand "Only one. [[slnc 250]] Will stand." 115 3.6
