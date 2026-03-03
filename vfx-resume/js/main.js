/**
 * VFX 이력서 메인 애플리케이션
 * - 스크롤 등장 애니메이션 (Intersection Observer)
 * - 필모그래피 필터
 * - 네비게이션 스크롤 하이라이트
 * - 숫자 카운터 애니메이션
 * - 프로그레스 바 애니메이션
 */
class VFXResumeApp {
    constructor() {
        // 필모그래피 샘플 데이터
        this.filmography = [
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

        this.currentFilter = 'all';
        this.init();
    }

    /** 앱 초기화 */
    init() {
        this.renderFilmography();
        this.setupScrollObserver();
        this.setupProgressBars();
        this.setupNavbarScroll();
        this.setupNavHighlight();
        this.setupFilterButtons();
        this.setupMobileMenu();
        this.setupStatCounters();
    }

    /** HTML 이스케이프 (XSS 방지) */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, char => map[char]);
    }

    /* ==============================
       필모그래피 렌더링 & 필터
       ============================== */

    /** 필모그래피 카드 렌더링 */
    renderFilmography(filter = 'all') {
        const grid = document.getElementById('filmography-grid');
        const filtered = filter === 'all'
            ? this.filmography
            : this.filmography.filter(item => item.type === filter);

        grid.innerHTML = filtered.map(item => `
            <article class="film-card reveal-up bg-vfx-card border border-vfx-border rounded-lg overflow-hidden
                           hover:border-vfx-purple hover:-translate-y-1"
                     data-type="${item.type}">
                <!-- 썸네일 플레이스홀더 -->
                <div class="h-36 bg-gradient-to-br from-vfx-navy via-vfx-card to-vfx-dark
                            flex items-center justify-center">
                    <span class="text-4xl">${item.type === '영화' ? '🎬' : '📺'}</span>
                </div>

                <div class="p-5">
                    <div class="flex items-center justify-between mb-2">
                        <h3 class="text-lg font-semibold text-vfx-text">${this.escapeHtml(item.title)}</h3>
                        <span class="text-vfx-dim text-sm font-mono">${item.year}</span>
                    </div>

                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-xs px-2 py-0.5 rounded-full ${
                            item.type === '영화'
                                ? 'bg-vfx-purple/20 text-vfx-purple border border-vfx-purple/30'
                                : 'bg-vfx-green/20 text-vfx-green border border-vfx-green/30'
                        }">${item.type}</span>
                        <span class="text-vfx-cyan text-sm">${this.escapeHtml(item.role)}</span>
                    </div>

                    <p class="text-vfx-dim text-xs mb-3">${this.escapeHtml(item.tasks)}</p>

                    <!-- 툴 태그 -->
                    <div class="flex flex-wrap gap-1.5">
                        ${item.tools.map(tool => `
                            <span class="text-xs px-2 py-0.5 rounded bg-vfx-navy text-vfx-blue border border-vfx-border">
                                ${this.escapeHtml(tool)}
                            </span>
                        `).join('')}
                    </div>
                </div>
            </article>
        `).join('');

        // 새 카드에 스크롤 옵저버 재적용
        this.observeNewElements();
    }

    /** 필터 버튼 이벤트 설정 */
    setupFilterButtons() {
        const buttons = document.querySelectorAll('.filter-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // 활성 버튼 스타일 전환
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // 필터 적용 후 재렌더링
                this.currentFilter = btn.dataset.filter;
                this.renderFilmography(this.currentFilter);
            });
        });
    }

    /* ==============================
       Intersection Observer 설정
       ============================== */

    /** 스크롤 등장 애니메이션 옵저버 */
    setupScrollObserver() {
        this.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.15
        });

        this.observeNewElements();
    }

    /** 새 .reveal-up 요소에 옵저버 등록 */
    observeNewElements() {
        if (!this.revealObserver) return;
        document.querySelectorAll('.reveal-up:not(.revealed)').forEach(el => {
            this.revealObserver.observe(el);
        });
    }

    /** 프로그레스 바 애니메이션 옵저버 */
    setupProgressBars() {
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bars = entry.target.querySelectorAll('.progress-bar');
                    bars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.width = bar.dataset.width + '%';
                        }, index * 150);
                    });
                    progressObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            progressObserver.observe(skillsSection);
        }
    }

    /** 네비게이션 현재 섹션 하이라이트 */
    setupNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(section => sectionObserver.observe(section));
    }

    /* ==============================
       숫자 카운터 애니메이션
       ============================== */

    /** 경력 숫자 카운터 옵저버 설정 */
    setupStatCounters() {
        const counters = document.querySelectorAll('.stat-number');

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target, 10);
                    this.animateCounter(el, target);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    /** requestAnimationFrame 기반 카운트업 애니메이션 */
    animateCounter(element, target) {
        const duration = 1500;
        const startTime = performance.now();

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // easeOutCubic 이징
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.round(eased * target);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }

    /* ==============================
       네비게이션 & 모바일 메뉴
       ============================== */

    /** 네비바 스크롤 시 배경 변경 */
    setupNavbarScroll() {
        const navbar = document.getElementById('navbar');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        }, { passive: true });
    }

    /** 모바일 메뉴 토글 */
    setupMobileMenu() {
        const toggle = document.getElementById('menu-toggle');
        const menu = document.getElementById('mobile-menu');
        const links = menu.querySelectorAll('a');

        toggle.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // 링크 클릭 시 메뉴 닫기
        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }
}

// 앱 인스턴스 생성
document.addEventListener('DOMContentLoaded', () => {
    new VFXResumeApp();
});
