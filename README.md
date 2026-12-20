# 트랙 분리기 (Track Splitter) — macOS · Windows

영상을 재생하면서 구간을 고르고, 원하는 비디오·오디오 트랙만 골라 하나의 파일이나 트랙별 파일로 저장하는 데스크톱 앱입니다 (macOS · Windows).
가능하면 재인코딩 없이 자르고, 필요하면 H.264/AAC 프리셋으로 인코딩합니다. 모든 처리는 Mac 안에서 이루어집니다.

- macOS: Intel · Apple Silicon 유니버설 앱, macOS 12 이상
- Windows: 10/11 x64, 설치 없이 실행하는 exe 하나
- 라이트/다크 모드, 시스템 강조 색상, 반투명 사이드바, 메뉴 막대와 단축키
- macOS 기본 열기·저장·폴더 선택 창, 저장 후 Finder에서 보기, 완료 알림

![트랙 분리기 — 2채널 블랙박스 영상, 비디오 1 보기](docs/screenshots/main-video1.png)

<table>
<tr>
<td width="50%"><img src="docs/screenshots/main-video2.png" alt="비디오 2 트랙으로 전환한 화면"></td>
<td width="50%"><img src="docs/screenshots/empty.png" alt="파일을 열기 전 시작 화면"></td>
</tr>
<tr>
<td align="center"><sub>비디오 2 트랙으로 전환 · 트랙별 썸네일</sub></td>
<td align="center"><sub>시작 화면 · 끌어다 놓거나 ⌘O</sub></td>
</tr>
</table>

## 사용 방법

1. **열기** — 영상을 창에 끌어다 놓거나 ⌘O. 비디오 트랙이 여러 개인 블랙박스 파일(전방·후방)도 트랙별로 인식합니다.
2. **확인** — 재생하며 보거나, 타임라인 썸네일 위를 끌어 원하는 장면을 찾습니다. 오른쪽 위 메뉴에서 볼 비디오 트랙을 바꿀 수 있습니다.
3. **구간 선택** — 노란 손잡이를 끌거나 I / O 키로 시작점·끝점을 정합니다. 인스펙터에서 시간을 직접 입력해도 됩니다.
4. **트랙·출력 선택** — 저장할 트랙을 체크하고, 하나의 파일로 합칠지 트랙별로 나눌지, 원본 그대로 복사할지 인코딩할지 고릅니다.
5. **내보내기** — ⌘E. 저장 위치(여러 파일이면 폴더)를 고르면 바로 만들어지고, 끝나면 Finder에서 볼 수 있습니다.

### 여러 파일 한꺼번에 처리 (대기열)

여러 파일을 한꺼번에 끌어다 놓거나 열면 왼쪽 **대기열**에 쌓입니다. 목록에서 파일을 고르면 편집기에 열려 미리 볼 수 있습니다(↑ ↓ 키로 이동).

- **개별 설정** — 파일마다 구간·트랙·출력·인코딩을 따로 정합니다. 설정을 바꾼 파일에는 점이 표시되고, "이 설정을 대기열의 다른 파일에도 적용"으로 한 번에 복사할 수도 있습니다.
- **일괄 설정** — 모든 파일에 같은 조건을 적용합니다. 트랙은 "비디오 1", "비디오 2", "오디오 1"처럼 번호로 고르고, 구간은 시간으로 지정합니다(파일이 더 짧으면 그 파일의 끝까지).
- **모두 내보내기** (⇧⌘E) — 저장할 폴더를 한 번 고르면 대기열을 위에서부터 차례로 처리합니다. 파일별 진행률과 결과(완료·실패·건너뜀)가 표시되고, 중간에 중단할 수 있습니다. 원본 그대로 담을 수 없는 파일 등은 이유와 함께 건너뜁니다.


## 다운로드

[Releases](https://github.com/ifmtplaystore/finevu_editor/releases/latest)에서 받으세요.

**macOS** — `TrackSplitter-<버전>-mac-universal.dmg`
1. dmg를 열고 **Track Splitter**를 응용 프로그램 폴더로 끌어다 놓습니다.
2. 처음 실행하면 "확인되지 않은 개발자" 경고가 뜹니다 (Apple Developer ID 서명 전이기 때문).
3. **시스템 설정 → 개인정보 보호 및 보안**에서 맨 아래 **그래도 열기**를 누르면, 이후로는 경고 없이 열립니다.

**Windows (10/11)** — 일반 PC는 `x64`, Snapdragon 등 ARM 기반 PC는 `arm64`를 받으세요.
- `TrackSplitter-<버전>-win-<x64|arm64>.zip` (권장): 압축을 풀고 폴더 안의 `Track Splitter.exe`를 실행합니다. 설치가 필요 없고 바로 뜹니다.
- `TrackSplitter-<버전>-win-<x64|arm64>-portable.exe`: 파일 하나로 실행합니다. 실행할 때마다 내부 압축을 푸느라 첫 화면까지 몇 초~수십 초 걸릴 수 있습니다.
- 코드 서명 전이라 처음에 SmartScreen 경고가 뜨면 **추가 정보 → 실행**을 누르세요.

## 단축키

| 동작 | 키 |
|---|---|
| 열기 / 이 파일 내보내기 | ⌘O / ⌘E (Windows: Ctrl+O / Ctrl+E) |
| 대기열 모두 내보내기 | ⇧⌘E (Windows: Ctrl+Shift+E) |
| 이전·다음 파일 | ↑ ↓ |
| 재생·일시 정지 | Space |
| 1초 / 10초 이동 | ← → / ⇧← ⇧→ |
| 한 프레임 이동 | , . |
| 이전·다음 키프레임 | [ ] |
| 시작점·끝점 설정 | I O |
| 시작점·끝점으로 이동 | ⇧I ⇧O |
| 구간 해제 | X |
| 대기열 보기/가리기 | ⌃⌘S (Windows: Ctrl+Shift+S) |
| 인스펙터 보기/가리기 | ⌥⌘I (Windows: Ctrl+Alt+I) |

## 폴더 구성

```
app/                 화면과 처리 로직 (index.html, FFmpeg wasm, Mediabunny)
assets/              파비콘
scripts/make-web.mjs app/ → desktop/app/ 복사
desktop/             Electron 셸 (main.js: 창·메뉴·대화상자, preload.js: 화면에 노출하는 Mac 기능)
.github/workflows/   GitHub Actions에서 macOS 유니버설 빌드
```

## 빌드

```bash
cd desktop
npm ci
npm start            # 개발 모드 실행
npm run dist:mac     # macOS에서: dist/TrackSplitter-<버전>-mac-universal.dmg / .zip
npm run dist:win     # Windows·Linux에서: x64·arm64용 무설치 exe와 zip
```

main 브랜치에 푸시하면 Actions가 .dmg/.zip(macOS)과 .exe(Windows)를 빌드해 `desktop/package.json`의 버전(예: v1.1.2)으로 Release를 만듭니다. 새 버전을 내려면 그 버전 번호를 올려서 푸시하세요.

## 서명

서명하지 않은 앱은 Gatekeeper가 막고, Apple Silicon에서는 "손상된 앱"으로 표시될 수 있습니다.
배포하려면 Apple Developer Program의 Developer ID 인증서로 서명·공증하세요. 저장소 Secrets에 아래 값을 넣으면 워크플로가 자동으로 처리합니다.

- `MAC_CERT_P12_BASE64` — Developer ID Application 인증서(.p12)를 base64로 인코딩한 값
- `MAC_CERT_PASSWORD` — .p12 비밀번호
- `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID` — 공증용

## 라이선스

FFmpeg 빌드에 GPL 구성 요소(libx264)가 포함되어 이 프로젝트는 GPL-3.0-or-later로 배포합니다. `THIRD_PARTY_NOTICES.md`를 보세요.
