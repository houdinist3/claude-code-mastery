# VFX Artist Web Resume - Development Roadmap

## Project Overview

VFX 아티스트를 위한 웹 기반 이력서/포트폴리오 싱글 페이지 웹사이트.
빌드 도구 없이 HTML 파일을 브라우저에서 바로 열어 확인할 수 있는 구조.

---

## Tech Stack

| 구분 | 기술 | 비고 |
|------|------|------|
| 마크업 | HTML5 | 시맨틱 태그 활용 |
| 스타일 | CSS3 | 커스텀 애니메이션, 다크 테마 |
| 스타일 프레임워크 | Tailwind CSS (CDN) | 빌드 없이 CDN으로 사용 |
| 인터랙션 | Vanilla JavaScript (ES6+) | Intersection Observer API |
| 배포 | GitHub Pages | 정적 호스팅 |

---

## VFX Skill Set (이력서 표시용)

| 툴 | 분야 | 설명 |
|----|------|------|
| Houdini | FX / Simulation | 파티클, 유체, 파괴 시뮬레이션 |
| Maya | 3D | 모델링, 애니메이션, 리깅 |
| Nuke | Compositing | 합성, 컬러 그레이딩 |
| Python | Pipeline TD | 파이프라인 툴 개발, 자동화 |
| C++ | Plugin Dev | Houdini HDK 커스텀 플러그인 |

---

## 프로젝트 구조

```
vfx-resume/
├── index.html          ← 싱글 페이지 (모든 섹션 포함)
├── css/
│   └── styles.css      ← 커스텀 스타일 + 애니메이션
├── js/
│   └── main.js         ← 스크롤 애니메이션, 필터, 인터랙션
└── assets/
    └── images/         ← 프로필 사진, 작품 썸네일
```

---

## 섹션 구성

### 1. Navigation (고정 네비게이션 바)
- 로고/이름
- 섹션 링크 (About, Skills, Filmography, Contact)
- 스크롤 시 배경 불투명 전환

### 2. Hero 섹션
- 풀스크린 다크 배경
- 이름 + 직함 (VFX Artist / TD)
- 한 줄 소개 문구
- 스크롤 다운 화살표 애니메이션

```
┌─────────────────────────────────────────┐
│                                         │
│           [다크 그라디언트 배경]            │
│                                         │
│              홍 길 동                    │
│          VFX Artist / TD                │
│                                         │
│   "디지털로 불가능을 가능하게 만듭니다"      │
│                                         │
│               ↓ Scroll                  │
└─────────────────────────────────────────┘
```

### 3. About 섹션
- 간략 자기소개 (3~4줄)
- 경력 요약 숫자 (경력 연차, 참여 작품 수, 사용 툴 수)

```
┌─────────────────────────────────────────┐
│  ABOUT                                  │
│                                         │
│  영화와 드라마의 시각효과 제작에            │
│  참여하고 있는 VFX 아티스트입니다.          │
│                                         │
│   8+ 경력    15+ 작품    5 Tools        │
└─────────────────────────────────────────┘
```

### 4. Skills 섹션
- 5개 툴 카드 (Houdini, Maya, Nuke, Python, C++)
- CSS 프로그레스 바 (숙련도 표시)
- 스크롤 시 Intersection Observer로 등장 애니메이션

```
┌──────────┐ ┌──────────┐ ┌──────────┐
│ Houdini  │ │  Maya    │ │  Nuke    │
│ FX / Sim │ │ 3D / Ani │ │  Comp    │
│ ████ 90% │ │ ███░ 85% │ │ ████ 90% │
└──────────┘ └──────────┘ └──────────┘
     ┌──────────┐ ┌──────────┐
     │ Python   │ │   C++    │
     │ Pipeline │ │ HDK/Plug │
     │ ███░ 75% │ │ ██░░ 60% │
     └──────────┘ └──────────┘
```

### 5. Filmography 섹션 (핵심)
- 작품 카드 그리드 레이아웃
- 필터 버튼 (전체 / 영화 / 드라마)
- 각 카드: 작품명, 연도, 유형, 역할, 사용 툴 태그

### 6. Contact 섹션
- 이메일
- LinkedIn / Vimeo / ArtStation 링크
- 이력서 PDF 다운로드 버튼

---

## Filmography 샘플 데이터

```javascript
const filmography = [
  {
    title: "외계+인 2부",
    year: 2024,
    type: "영화",
    role: "FX Artist",
    tasks: "대규모 파괴 시뮬레이션, 파티클 이펙트",
    tools: ["Houdini", "Nuke"]
  },
  {
    title: "서울의 봄",
    year: 2023,
    type: "영화",
    role: "Compositing Artist",
    tasks: "CG 합성, 환경 매트페인팅 합성",
    tools: ["Nuke", "Maya"]
  },
  {
    title: "무빙",
    year: 2023,
    type: "드라마",
    role: "FX TD",
    tasks: "슈퍼파워 이펙트, 와이어 제거, 환경 확장",
    tools: ["Houdini", "Nuke", "Python"]
  },
  {
    title: "범죄도시 3",
    year: 2023,
    type: "영화",
    role: "Compositing Artist",
    tasks: "액션 시퀀스 합성, CG 통합",
    tools: ["Nuke"]
  },
  {
    title: "지금 우리 학교는",
    year: 2022,
    type: "드라마",
    role: "FX Artist",
    tasks: "좀비 트랜스폼 이펙트, 혈흔 시뮬레이션",
    tools: ["Houdini", "Maya", "Nuke"]
  },
  {
    title: "승리호",
    year: 2021,
    type: "영화",
    role: "FX TD",
    tasks: "우주 파티클, 폭발 시뮬레이션, 잔해 시뮬레이션",
    tools: ["Houdini", "Python", "C++"]
  }
];
```

---

## 개발 단계

### Phase 1: 프로젝트 셋업 및 레이아웃

- [ ] 폴더 구조 생성 (`index.html`, `css/`, `js/`, `assets/`)
- [ ] Tailwind CSS CDN 연결
- [ ] `index.html`에 6개 섹션 시맨틱 마크업 작성
- [ ] `css/styles.css`에 CSS 변수, 다크 테마 기본 색상 정의
- [ ] Navigation 바 구현 (고정, 스크롤 시 배경 변경)

### Phase 2: 각 섹션 UI 구현

- [ ] Hero 섹션 - 풀스크린 다크 그라디언트 배경 + 텍스트
- [ ] About 섹션 - 자기소개 + 경력 숫자 카드
- [ ] Skills 섹션 - 툴 카드 5개 + CSS 프로그레스 바
- [ ] Filmography 섹션 - 작품 카드 그리드 + 필터 버튼
- [ ] Contact 섹션 - 연락처 링크 + PDF 다운로드 버튼
- [ ] 모바일 반응형 레이아웃 (Tailwind 브레이크포인트 활용)

### Phase 3: JavaScript 인터랙션

- [ ] `main.js` 작성
- [ ] Intersection Observer로 스크롤 등장 애니메이션 (fade-in, slide-up)
- [ ] Filmography 필터 기능 (전체/영화/드라마)
- [ ] Navigation 스크롤 하이라이트 (현재 섹션 표시)
- [ ] 부드러운 스크롤 이동 (`scroll-behavior: smooth`)

### Phase 4: 마무리 및 배포

- [ ] 전체 UI 점검 및 여백/간격 조정
- [ ] 호버 효과, 전환 애니메이션 다듬기
- [ ] OG 메타태그 설정 (SNS 공유 미리보기)
- [ ] GitHub Pages 배포

---

## 일정 (예상)

| Phase | 내용 | 기간 |
|-------|------|------|
| Phase 1 | 셋업 & 레이아웃 | 1일 |
| Phase 2 | 섹션 UI 구현 | 2~3일 |
| Phase 3 | JS 인터랙션 | 1~2일 |
| Phase 4 | 마무리 & 배포 | 1일 |
| **합계** | | **5~7일** |

---

## 참고 사항

- 모든 작품 데이터는 **샘플**이며 실제 참여 작품으로 교체 필요
- 썸네일 이미지는 저작권 확인 후 사용 (없으면 그라디언트 플레이스홀더)
- NDA가 걸린 작품은 작품명만 표기하고 상세 내용 생략
- 쇼릴 영상이 있다면 Hero 섹션에 YouTube/Vimeo 임베드 가능
