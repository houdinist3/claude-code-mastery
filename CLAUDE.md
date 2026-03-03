# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

이 저장소에는 두 개의 프로젝트가 있다:

1. **버킷 리스트 앱** (`bucket-list-main/bucket-list-main/`) - 완성된 CRUD 웹앱
2. **VFX 아티스트 웹 이력서** (루트, 개발 예정) - `ROADMAP.md` 참조

## 기술 스택

- HTML5, CSS3, Vanilla JavaScript (ES6+)
- Tailwind CSS (CDN 방식, 빌드 도구 없음)
- LocalStorage API (데이터 저장)
- 프레임워크 없음 - 순수 JS 클래스 기반 아키텍처

## 실행 방법

빌드 도구가 없으므로 `index.html`을 브라우저에서 직접 열거나 로컬 서버를 사용한다:

```bash
# 버킷 리스트 앱 실행
cd bucket-list-main/bucket-list-main
python -m http.server 8000
# http://localhost:8000 접속
```

## 아키텍처 (버킷 리스트 앱)

**모듈 분리 패턴**: Storage 계층과 App 계층이 분리되어 있다.

- `js/storage.js` → `BucketStorage` 클래스: LocalStorage CRUD 및 필터/통계 로직. 전역 정적 메서드로 호출 (`BucketStorage.addItem()`, `BucketStorage.getFilteredList()`)
- `js/app.js` → `BucketListApp` 클래스: DOM 조작, 이벤트 바인딩, 렌더링. 전역 변수 `app`으로 인스턴스 노출 (인라인 `onclick` 핸들러에서 사용)
- `css/styles.css` → Tailwind CSS를 보완하는 커스텀 스타일. 현재 스타워즈 다크 테마 적용

**데이터 흐름**: 사용자 이벤트 → `BucketListApp` 메서드 → `BucketStorage` 정적 메서드 → LocalStorage → `app.render()` 재호출

## 코드 컨벤션

- 클래스 기반 OOP 패턴 사용 (ES6 class)
- HTML 내 인라인 `onclick`으로 이벤트 연결 시 전역 `app` 인스턴스 참조
- Tailwind 유틸리티 클래스와 `css/styles.css` 커스텀 스타일을 함께 사용
- `escapeHtml()` 메서드로 XSS 방지 처리
