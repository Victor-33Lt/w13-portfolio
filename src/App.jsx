import { useEffect, useId, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const FILTERS = [
  { id: 'all', label: '전체' },
  { id: 'live', label: '배포 완료' },
  { id: 'foundations', label: '웹 기초·게임 (4~8주)' },
  { id: 'security', label: 'React·보안 앱 (9~12주)' },
]

let supportsDisplayTransition

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  if (getComputedStyle(probe).display !== 'block') {
    probe.remove()
    supportsDisplayTransition = false
    return false
  }
  probe.style.display = 'none'
  supportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransition
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '')
    const animations = dialog.getAnimations({ subtree: true })
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ])
    }
    if (!dialog.hasAttribute('data-closing')) return
    dialog.removeAttribute('data-closing')
  }
  dialog.close()
}

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme')
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function syncMetaColorScheme(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = stored ?? 'light dark'
  }
}

function App() {
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedProject, setSelectedProject] = useState(null)
  const [storedScheme, setStoredScheme] = useState(readStoredScheme)
  const [systemScheme, setSystemScheme] = useState(getSystemScheme)

  const dialogRef = useRef(null)
  const dialogTitleId = useId()

  const activeScheme = storedScheme ?? systemScheme

  // Sync system scheme changes and cross-tab localStorage overrides
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = (e) => setSystemScheme(e.matches ? 'dark' : 'light')
    const onStorageChange = (e) => {
      if (e.key === 'color-scheme') {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null
        setStoredScheme(next)
        syncMetaColorScheme(next)
      }
    }
    mql.addEventListener('change', onSystemChange)
    window.addEventListener('storage', onStorageChange)
    return () => {
      mql.removeEventListener('change', onSystemChange)
      window.removeEventListener('storage', onStorageChange)
    }
  }, [])

  const handleToggleTheme = () => {
    const target = activeScheme === 'dark' ? 'light' : 'dark'
    const currentSystem = getSystemScheme()
    const nextStored = target === currentSystem ? null : target
    try {
      if (nextStored) {
        localStorage.setItem('color-scheme', nextStored)
      } else {
        localStorage.removeItem('color-scheme')
      }
    } catch {
      // Ignore storage failures
    }
    setStoredScheme(nextStored)
    syncMetaColorScheme(nextStored)
  }

  // Open native modal when a project is selected
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !selectedProject) return
    if (!dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  // Native <dialog> fallback for light-dismiss (browsers without closedby) & exit animation
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onCancel = (e) => {
      e.preventDefault()
      closeTopLayer(dialog)
    }

    const onClose = () => {
      dialog.returnValue = ''
      dialog.removeAttribute('data-closing')
      setSelectedProject(null)
    }

    let pointerCleanup = null
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e)
      }
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          closeTopLayer(dialog)
        }
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      pointerCleanup = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', onClose)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', onClose)
      if (pointerCleanup) pointerCleanup()
    }
  }, [])

  const deployedCount = projects.filter((p) => Boolean(p.url)).length
  const weekSpan =
    projects.length > 0
      ? `${projects[0].week}~${projects[projects.length - 1].week}주차`
      : '전체'

  const filteredProjects = projects.filter((p) => {
    if (filter === 'live') return Boolean(p.url)
    if (filter === 'foundations') return p.week <= 8
    if (filter === 'security') return p.week >= 9
    return true
  })

  const getCountForFilter = (id) => {
    if (id === 'live') return deployedCount
    if (id === 'foundations') return projects.filter((p) => p.week <= 8).length
    if (id === 'security') return projects.filter((p) => p.week >= 9).length
    return projects.length
  }

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        본문으로 바로가기
      </a>

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            W13
          </span>
          <span>웹콘텐츠 제작 포트폴리오</span>
        </div>

        <div className="topbar-actions">
          {profile.github && (
            <a
              className="icon-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={handleToggleTheme}
            aria-label={activeScheme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            <span aria-hidden="true">{activeScheme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{activeScheme === 'dark' ? '라이트 모드' : '다크 모드'}</span>
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="hero-eyebrow">한국폴리텍대학 강서캠퍼스 · 사이버보안과</p>
            <h1 id="hero-title">{profile.name || '이름을 입력하세요'}</h1>
            <p className="hero-intro">
              {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
            </p>
          </div>

          <div className="hero-stats" aria-label="학기 요약 통계">
            <div className="stat-box">
              <span className="stat-value">{projects.length}</span>
              <span className="stat-label">총 결과물</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{deployedCount}</span>
              <span className="stat-label">배포 완료</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{weekSpan}</span>
              <span className="stat-label">학습 여정</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="gallery-heading">
          <div className="controls-bar">
            <h2 id="gallery-heading" style={{ margin: 0, fontSize: '1.25rem' }}>
              한 학기 결과물 ({filteredProjects.length}개)
            </h2>

            <div className="filter-group" role="group" aria-label="결과물 분류 필터">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label} ({getCountForFilter(f.id)})
                </button>
              ))}
            </div>

            <div className="view-group" role="group" aria-label="레이아웃 보기 전환">
              <button
                type="button"
                className="pill-btn"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                카드 갤러리
              </button>
              <button
                type="button"
                className="pill-btn"
                aria-pressed={viewMode === 'timeline'}
                onClick={() => setViewMode('timeline')}
              >
                주차별 보기
              </button>
            </div>
          </div>

          <div className={`project-grid ${viewMode === 'timeline' ? 'is-timeline' : ''}`}>
            {filteredProjects.map((project, index) => {
              const isLive = Boolean(project.url)

              return (
                <article key={project.repo} className="project-card">
                  {project.image ? (
                    <img
                      className="card-media"
                      src={`./screenshots/${project.image}`}
                      alt={`${project.title} 실행 화면 스크린샷`}
                      width="1280"
                      height="800"
                      decoding="async"
                      loading={index >= 3 ? 'lazy' : undefined}
                      fetchPriority={index < 2 ? 'high' : undefined}
                    />
                  ) : (
                    <div className="card-media is-placeholder">
                      <div className="placeholder-inner">
                        <span className="placeholder-week">{project.week}주차 결과물</span>
                        <span className="placeholder-text">
                          {isLive ? '스크린샷 준비 중' : '배포 준비 중'}
                        </span>
                      </div>
                    </div>
                  )}

                  <header className="card-header">
                    <div className="card-meta-row">
                      <span className="week-badge">{project.week}주차</span>
                      <span className={`status-badge ${isLive ? 'is-live' : 'is-pending'}`}>
                        {isLive ? '● 배포 완료' : '○ 준비 중'}
                      </span>
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                  </header>

                  <div className="card-content">
                    <p className="card-summary">{project.summary || '설명이 아직 없습니다.'}</p>
                    <p className="card-learned">
                      <strong>배운 점:</strong> {project.learned || '회고 준비 중'}
                    </p>
                    <ul className="tool-list" aria-label="사용 기술 및 도구">
                      {project.tools.map((tool) => (
                        <li key={tool} className="tool-tag">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="card-footer">
                    {isLive ? (
                      <a
                        className="btn-primary"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        배포 사이트 ↗
                      </a>
                    ) : (
                      <span className="pending-note">준비 중</span>
                    )}

                    {project.code && (
                      <a
                        className="btn-secondary"
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        저장소
                      </a>
                    )}

                    <button
                      type="button"
                      className="btn-detail"
                      onClick={() => setSelectedProject(project)}
                    >
                      자세히 보기
                    </button>
                  </footer>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>
          © {new Date().getFullYear()} {profile.name || '포트폴리오'} · 웹콘텐츠 제작 13주차
        </span>
        <span>Built with React, Vite &amp; Modern Web Guidance</span>
      </footer>

      <dialog
        ref={dialogRef}
        className="detail-dialog"
        closedby="any"
        aria-labelledby={dialogTitleId}
      >
        {selectedProject && (
          <div className="dialog-inner">
            <div className="dialog-top">
              <div>
                <span className="week-badge">{selectedProject.week}주차</span>
                <h1 id={dialogTitleId} className="dialog-title">
                  {selectedProject.title}
                </h1>
              </div>
              <button
                type="button"
                className="dialog-close"
                autoFocus
                onClick={() => closeTopLayer(dialogRef.current)}
              >
                닫기
              </button>
            </div>

            {selectedProject.image && (
              <img
                className="dialog-media"
                src={`./screenshots/${selectedProject.image}`}
                alt={`${selectedProject.title} 상세 미리보기`}
                width="1280"
                height="800"
                fetchPriority="low"
              />
            )}

            <div className="dialog-section">
              <h2>결과물 소개</h2>
              <p>{selectedProject.summary}</p>
            </div>

            <div className="dialog-section">
              <h2>한 학기 회고 · 배운 점</h2>
              <p>{selectedProject.learned}</p>
            </div>

            <div className="dialog-section">
              <h2>사용 도구 및 기술</h2>
              <ul className="tool-list">
                {selectedProject.tools.map((tool) => (
                  <li key={tool} className="tool-tag">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-actions">
              {selectedProject.url ? (
                <a
                  className="btn-primary"
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  배포 사이트 열기 ↗
                </a>
              ) : (
                <span className="pending-note">배포 준비 중</span>
              )}
              {selectedProject.code && (
                <a
                  className="btn-secondary"
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 저장소 보기 ↗
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
