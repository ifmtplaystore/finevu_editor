# 포함된 오픈소스

| 구성 요소 | 버전 | 라이선스 | 위치 |
|---|---|---|---|
| FFmpeg (ffmpeg.wasm core, libx264 등 포함) | @ffmpeg/core 0.12.10 | GPL-2.0-or-later | app/core/ |
| ffmpeg.wasm 래퍼 | @ffmpeg/ffmpeg 0.12.15 | MIT | app/ff/ |
| Mediabunny | 1.66.5 | MPL-2.0 | app/mediabunny.min.mjs |
| Electron | 45.4.1 | MIT | 데스크톱 빌드에만 포함 |

FFmpeg 빌드에 GPL 구성 요소(libx264)가 들어 있어, 앱을 배포할 때는 GPL 조건(소스 공개 또는 소스 제공 안내)을 따라야 합니다.
FFmpeg.wasm 소스: https://github.com/ffmpegwasm/ffmpeg.wasm
