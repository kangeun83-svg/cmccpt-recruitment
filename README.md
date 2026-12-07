# CMCCPT 임상약리과 촉탁의 채용 홍보 웹사이트

가톨릭대학교 의과대학 약리학교실 임상약리팀 · 서울성모병원 임상약리과 **촉탁의(M직군) 상시 모집**을 위한 채용 홍보 랜딩 페이지입니다.
별도 서버·데이터베이스 없이 **GitHub Pages**에서 바로 동작하는 정적 웹사이트(HTML · CSS · Vanilla JavaScript)입니다.

> 본 사이트는 지원자의 개인정보를 직접 수집하지 않습니다. 모든 지원은 Google Forms로 연결됩니다.

---

## 1. 프로젝트 구조

```text
cmccpt-recruitment/
├── index.html                  # 페이지 본문 (섹션 구성, SEO/공유 메타태그)
├── css/
│   └── style.css               # 디자인 (색상·폰트 변수는 파일 상단 :root)
├── js/
│   ├── config.js               # ★ 채용정보 설정 파일 (급여·모집상태·연락처·지원링크·모집안내·FAQ)
│   └── main.js                 # 인터랙션 (메뉴, 아코디언, 애니메이션 등)
├── assets/
│   ├── fonts/
│   │   └── inter-latin-wght-normal.woff2   # 영문 Inter 폰트 (SIL OFL)
│   ├── images/
│   │   └── og-image.png        # SNS·카카오톡 공유 이미지 (1200×630)
│   ├── icons/
│   │   └── apple-touch-icon.png
│   ├── logos/
│   │   └── cmc-cpt-logo.png    # 히어로 로고 (포스터에서 추출)
│   ├── images/qr-apply.svg     # 지원서 QR 코드
│   └── recruitment-poster.png  # 모집 포스터 (다운로드 버튼)
├── favicon.svg
├── robots.txt
├── .nojekyll                   # GitHub Pages의 Jekyll 처리 비활성화
└── README.md
```

- 한글 폰트 **Pretendard**는 jsDelivr CDN(필요한 글자만 내려받는 동적 서브셋)으로 불러옵니다. CDN 접속이 안 되면 시스템 고딕 폰트로 자동 대체됩니다.
- 모든 내부 경로는 **상대 경로**이므로 `https://kangeun83-svg.github.io/cmccpt-recruitment/` 같은 하위 경로에서도 정상 동작합니다.

---

## 2. GitHub Repository 생성 방법

1. https://github.com 에 로그인합니다.
2. 오른쪽 위 **＋ → New repository**를 클릭합니다.
3. Repository name에 `cmccpt-recruitment`를 입력합니다.
4. **Public**을 선택합니다. (무료 계정에서 GitHub Pages를 쓰려면 Public이어야 합니다.)
5. 다른 옵션(README 추가 등)은 체크하지 않고 **Create repository**를 클릭합니다.

> ⚠️ Public 저장소의 모든 파일은 누구나 볼 수 있습니다. 내부 업무 인계자료, 개인 연락처, 비공개 문서는 절대 올리지 마세요.

---

## 3. 소스코드 업로드 방법

### 방법 A. 웹 브라우저로 업로드 (가장 쉬움)

1. ZIP 파일 압축을 풉니다.
2. 생성한 저장소 화면에서 **uploading an existing file** 링크(또는 **Add file → Upload files**)를 클릭합니다.
3. `cmccpt-recruitment` 폴더 **안의 파일과 폴더 전체**(index.html, css, js, assets, favicon.svg 등)를 드래그해서 올립니다.
   - 폴더 자체가 아니라 폴더 **안의 내용**을 올려야 `index.html`이 저장소 최상위에 위치합니다.
4. 아래 **Commit changes**를 클릭합니다.

> `.nojekyll`처럼 점(.)으로 시작하는 파일은 운영체제에서 숨김 파일이라 드래그가 안 될 수 있습니다. 없어도 사이트는 동작하지만, 필요하면 **Add file → Create new file**에서 파일명 `.nojekyll`로 빈 파일을 만들어 주세요.

### 방법 B. Git 명령어 사용

```bash
cd cmccpt-recruitment
git init
git add .
git commit -m "Initial commit: recruitment landing page"
git branch -M main
git remote add origin https://github.com/kangeun83-svg/cmccpt-recruitment.git
git push -u origin main
```

---

## 4. GitHub Pages 활성화 방법

1. 저장소 상단 **Settings** 탭 → 왼쪽 메뉴 **Pages**로 이동합니다.
2. **Build and deployment → Source**를 **Deploy from a branch**로 선택합니다.
3. **Branch**를 `main`, 폴더를 `/ (root)`로 선택하고 **Save**를 클릭합니다.
4. 1~3분 후 페이지 상단에 배포 주소가 표시됩니다.

## 5. 배포 URL 확인 방법

- Settings → Pages 상단의 **Your site is live at …** 주소를 확인합니다.
- 기본 형식: `https://kangeun83-svg.github.io/cmccpt-recruitment/`
- 저장소 첫 화면 오른쪽 **Deployments** 항목에서도 확인할 수 있습니다.

### ★ 배포 후 반드시 수정할 항목

`index.html` 상단 `<head>`에 있는 `USERNAME`을 실제 GitHub 계정명으로 바꿔주세요. (총 4곳)

```html
<link rel="canonical" href="https://kangeun83-svg.github.io/cmccpt-recruitment/">
<meta property="og:url" content="https://kangeun83-svg.github.io/cmccpt-recruitment/">
<meta property="og:image" content="https://kangeun83-svg.github.io/cmccpt-recruitment/assets/images/og-image.png">
<meta name="twitter:image" content="https://kangeun83-svg.github.io/cmccpt-recruitment/assets/images/og-image.png">
```

> 카카오톡·페이스북 공유 미리보기는 `og:image`가 **https로 시작하는 절대 주소**여야 이미지가 표시됩니다.

---

## 6. 콘텐츠 수정 및 업데이트 방법

### 6-1. 채용정보 수정 → `js/config.js` 한 곳만 수정

| 수정하려는 내용 | config.js 항목 | 반영 위치 |
|---|---|---|
| 지원서 링크 | `applyUrl` | 모든 ‘지원하기’ 버튼 |
| 문의 이메일 | `contactEmail` | 채용 문의 버튼, FAQ, 하단 CTA, 푸터 |
| 모집 상태 문구 | `recruitStatus` | 히어로, 모바일 하단 버튼 |
| 모집 마감 처리 | `isClosed: true` | 지원 버튼 비활성화 + 마감 안내 |
| 급여 숫자·문구 | `salaryNumber`, `salaryUnit`, `salaryNote` | 핵심정보 영역 |
| 핵심정보 4칸 | `keyInfo` | 히어로 바로 아래 |
| 모집 안내 표 | `details` | 모집 안내 섹션 |
| FAQ | `faq` | 자주 묻는 질문 |
| 포스터 다운로드 | `posterUrl` | 하단 CTA 버튼 (값이 있을 때만 노출) |

**근무조건 추가 예시** (근무조건이 확정되었을 때만 추가하세요)

```js
details: [
  ...
  { label: '근무시간', value: '확정된 내용 입력' },
],
```

**FAQ 추가 예시**

```js
faq: [
  ...
  { q: '새 질문', a: '새 답변. 이메일을 넣으려면 {email} 이라고 쓰면 자동으로 링크가 됩니다.' },
],
```

> 작은따옴표(`'`)와 항목 끝의 쉼표(`,`)가 지워지면 페이지가 정상 동작하지 않습니다. 수정 후 반드시 배포 페이지를 확인해주세요.

### 6-2. 함께 수정해야 하는 곳 (`index.html`)

급여·모집 상태가 바뀌면 검색엔진/공유 미리보기 문구도 수정하세요.

- `<title>`
- `<meta name="description">`
- `<meta property="og:description">`, `<meta name="twitter:description">`
- 그 외 섹션 본문(About Us, 연구 역량 수치, 주요 업무, Why Join Us, 커리어 경로)은 `index.html`에서 직접 수정합니다. 각 섹션은 `SECTION 01. HERO`처럼 주석으로 구분되어 있습니다.
- 급여 금액은 `index.html` 안에도 JavaScript가 꺼진 환경을 위한 기본 문구가 있으므로, 금액이 바뀌면 `850`을 검색해 함께 바꿔주세요.

### 6-3. 수정 방법 (웹에서)

1. GitHub 저장소에서 수정할 파일(예: `js/config.js`)을 클릭합니다.
2. 오른쪽 위 연필(✏️) 아이콘을 클릭합니다.
3. 내용을 수정한 뒤 **Commit changes**를 클릭합니다.
4. 1~3분 후 배포 사이트에 자동 반영됩니다. (반영이 안 보이면 브라우저 새로고침: Ctrl+F5 / Cmd+Shift+R)

### 6-4. 색상·디자인 수정

`css/style.css` 상단 `:root`의 변수(`--navy`, `--teal` 등)를 바꾸면 사이트 전체 색상이 함께 바뀝니다.

---

## 7. 공식 로고 및 포스터 파일 교체 방법

### 공식 로고

히어로 왼쪽 위의 로고(`assets/logos/cmc-cpt-logo.png`)는 모집 포스터에서 잘라낸 이미지라 해상도가 낮습니다. 원본 로고 파일(PNG 또는 SVG)이 있으면 교체를 권장합니다.

1. 원본 로고를 `assets/logos/cmc-cpt-logo.png`와 **같은 이름**으로 덮어써서 업로드합니다. 흰 배경용 로고가 맞으며, 높이 150px 이상 권장합니다.
2. SVG처럼 다른 형식이면 `index.html`에서 `cmc-cpt-logo.png`를 검색해 파일명을 바꿔주세요.

### 모집 포스터 다운로드 버튼

현재 `assets/recruitment-poster.png`가 연결되어 있습니다.

1. 포스터가 바뀌면 같은 이름으로 덮어쓰거나, PDF로 올리는 경우 `assets/recruitment-poster.pdf`로 업로드합니다.
2. 파일명이 바뀌면 `js/config.js`의 `posterUrl`을 그 경로로 수정합니다.
3. 하단 CTA에 **모집 포스터 다운로드** 버튼이 자동으로 나타납니다. 값을 비우면(`''`) 버튼이 사라집니다.

---

### 지원서 QR 코드

하단 지원 영역의 QR 코드(`assets/images/qr-apply.svg`)는 현재 지원서 링크(`forms.gle/Yifk3iFgbKF9pKmP8`)를 담고 있습니다. **지원 링크를 바꾸면 QR 코드도 새로 만들어야 합니다.** 무료 QR 생성기에서 새 링크로 SVG 또는 PNG를 만든 뒤, 같은 이름으로 덮어쓰면 됩니다. PNG로 만들었다면 `index.html`의 `qr-apply.svg`도 함께 바꿔주세요.

## 8. 카카오톡 공유 이미지 설정 및 변경 방법

1. 새 이미지를 **1200 × 630 px** PNG 또는 JPG로 준비합니다. (핵심 문구는 가운데 영역에 배치, 파일 크기 1MB 이하 권장)
2. `assets/images/og-image.png` 파일을 같은 이름으로 덮어써서 업로드합니다.
3. `index.html`의 `og:image` 주소가 실제 배포 URL(절대 주소)인지 확인합니다. (5장 ‘배포 후 반드시 수정할 항목’ 참고)
4. 카카오톡은 미리보기를 캐시합니다. 이미지를 바꾼 뒤에는 **카카오 개발자 공유 디버거**(https://developers.kakao.com/tool/debugger/sharing)에서 URL을 입력하고 **캐시 초기화**를 눌러주세요.
   - 페이스북: https://developers.facebook.com/tools/debug/
   - 캐시를 강제로 피하려면 이미지 파일명을 바꾸고(`og-image-v2.png`) 메타태그 경로도 함께 바꾸는 방법도 있습니다.

---

## 9. 향후 유지관리 체크리스트

- [ ] 급여·모집 상태 변경 시 `js/config.js` + `index.html`의 description/OG 문구 함께 수정
- [ ] 지원서(Google Forms) 링크가 바뀌면 `applyUrl` 수정 후 실제 클릭 테스트
- [ ] 모집 종료 시 `isClosed: true` 설정
- [ ] 근무조건이 공식 확정된 경우에만 `details`/`faq`에 추가
- [ ] 공식 로고·사진은 사용 승인을 받은 파일만 업로드
- [ ] 내부 업무 인계자료, 환자정보, 임상시험 내부정보, 개인 휴대전화 번호, 계정·비밀번호는 저장소에 올리지 않기
- [ ] 광고·추적 스크립트 추가 금지

## 10. 기술 정보

- HTML5 · CSS3(Custom Properties, Grid, Flexbox) · Vanilla JavaScript · SVG
- 빌드 과정 없음 — 파일을 그대로 올리면 동작합니다.
- 접근성: 시맨틱 마크업, 키보드 탐색, 포커스 표시, 본문 바로가기, `prefers-reduced-motion` 지원, 색상 대비 확보
- 외부 요청: Pretendard 폰트 CDN(jsDelivr) 1건 외 없음. 분석/광고 스크립트 없음.
- 폰트 라이선스: Pretendard, Inter 모두 SIL Open Font License 1.1
- 페이지 내 약물 농도–시간 곡선 그래픽은 **장식용 예시**이며 실제 연구 데이터가 아닙니다.
