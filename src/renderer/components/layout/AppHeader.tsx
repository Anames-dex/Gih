import React, { useState } from 'react'
import { showConfirm } from '@/renderer/utils/dialog'
import type { RemoteProviderInfo, RecentRepository, GitBranch as GitBranchType } from '@/shared/types'
import {
  FolderGit2,
  ArrowDown,
  ArrowUp,
  RefreshCw,
  GitBranch,
  Archive,
  Terminal,
  Search,
  FolderOpen,
  Loader2,
  Download,
  ExternalLink,
  ChevronDown,
  ShieldAlert,
  Clock,
  User,
  X,
  Keyboard,
  Check,
  Plus,
  PanelLeft,
  PanelRight
} from 'lucide-react'

interface AppHeaderProps {
  repoName: string
  currentBranch: string | null
  branches?: GitBranchType[]
  remoteInfo?: RemoteProviderInfo | null
  recentRepos?: RecentRepository[]
  onSelectRecentRepo?: (path: string) => void
  onRemoveRecentRepo?: (path: string) => void
  onConfigureAuthor?: () => void
  onFetch: () => void
  onPull: () => void
  onPush: (forceWithLease?: boolean) => void
  onOpenRemoteUrl?: (url: string) => void
  onCheckoutBranch?: (branchName: string) => void
  onNewBranch: () => void
  onStash: () => void
  onOpenRepo: () => void
  onCloneRepo?: () => void
  onToggleTerminal: () => void
  onOpenCommandPalette: () => void
  onOpenShortcuts?: () => void
  isFetching?: boolean
  isPulling?: boolean
  isPushing?: boolean
  isStashing?: boolean
  isSidebarCollapsed?: boolean
  isStagingCollapsed?: boolean
  onToggleSidebar?: () => void
  onToggleStaging?: () => void
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  repoName,
  currentBranch,
  branches,
  remoteInfo,
  recentRepos = [],
  onSelectRecentRepo,
  onRemoveRecentRepo,
  onConfigureAuthor,
  onFetch,
  onPull,
  onPush,
  onOpenRemoteUrl,
  onCheckoutBranch,
  onNewBranch,
  onStash,
  onOpenRepo,
  onCloneRepo,
  onToggleTerminal,
  onOpenCommandPalette,
  onOpenShortcuts,
  isFetching = false,
  isPulling = false,
  isPushing = false,
  isStashing = false,
  isSidebarCollapsed = false,
  isStagingCollapsed = false,
  onToggleSidebar,
  onToggleStaging,
}) => {
  const [isPushMenuOpen, setIsPushMenuOpen] = useState(false)
  const [isRepoMenuOpen, setIsRepoMenuOpen] = useState(false)
  const [isBranchMenuOpen, setIsBranchMenuOpen] = useState(false)
  const [branchFilter, setBranchFilter] = useState('')
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)

  return (
    <header className="h-12 bg-surface border-b border-surface-border flex items-center justify-between gap-2 px-3 select-none shrink-0" style={{ WebkitAppRegion: 'drag' } as any}>
      {/* Left: App Brand & Repository Switcher */}
      <div className={`flex items-center gap-2 min-w-0 shrink ${isMac ? 'pl-20' : ''}`} style={{ WebkitAppRegion: 'no-drag' } as any}>
        <div className="hidden sm:flex items-center pr-2 border-r border-surface-border shrink-0">
          <img
            src="/logo.png"
            alt="Gih"
            className="h-8 w-auto object-contain drop-shadow select-none cursor-pointer active:scale-95 transition-transform"
            title="Gih"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setIsRepoMenuOpen((p) => !p)}
            className="flex items-center gap-2 px-2.5 py-1 rounded bg-surface-subtle hover:bg-surface-hover active:scale-95 border border-surface-border text-xs text-slate-300 font-medium transition-all shadow-sm"
            title="Repository options and recent repositories"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
            <span className="max-w-[140px] truncate">{repoName || 'Select Repo'}</span>
            <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${isRepoMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {isRepoMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsRepoMenuOpen(false)} />
              <div
                className="absolute top-full mt-1.5 left-0 z-50 bg-[#0f172a] border border-surface-border rounded-xl shadow-2xl p-2 min-w-[300px] text-xs space-y-2 backdrop-blur-md animate-fade-in"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Current Repo Details */}
                <div className="px-2.5 py-1.5 rounded-lg bg-surface-subtle border border-surface-border/50">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Current Repository</div>
                  <div className="font-semibold text-slate-200 truncate mt-0.5">{repoName || 'No repository selected'}</div>
                </div>

                {/* Recent Repositories */}
                {recentRepos && recentRepos.length > 0 && (
                  <div>
                    <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center justify-between">
                      <span>Recent Repositories</span>
                      <Clock className="w-3 h-3" />
                    </div>
                    <div className="max-h-48 overflow-y-auto space-y-0.5 mt-1">
                      {recentRepos.map((repo) => (
                        <div
                          key={repo.path}
                          className="group flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-slate-300 transition-colors cursor-pointer"
                          onClick={() => {
                            setIsRepoMenuOpen(false)
                            onSelectRecentRepo?.(repo.path)
                          }}
                        >
                          <div className="min-w-0 pr-2">
                            <div className="font-medium text-slate-200 truncate">{repo.name}</div>
                            <div className="text-[10px] text-slate-500 font-mono truncate">{repo.path}</div>
                          </div>
                          {onRemoveRecentRepo && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                onRemoveRecentRepo(repo.path)
                              }}
                              className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 rounded transition-opacity"
                              title="Remove from recent"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-1 border-t border-surface-border space-y-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsRepoMenuOpen(false)
                      onOpenRepo()
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-slate-300 flex items-center gap-2 transition-colors"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Open Another Folder...</span>
                  </button>

                  {onCloneRepo && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsRepoMenuOpen(false)
                        onCloneRepo()
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-slate-300 flex items-center gap-2 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Clone Remote Repository...</span>
                    </button>
                  )}

                  {onConfigureAuthor && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsRepoMenuOpen(false)
                        onConfigureAuthor()
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-slate-300 flex items-center gap-2 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Git Author Identity...</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {onCloneRepo && (
          <button
            onClick={onCloneRepo}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-subtle hover:bg-surface-hover active:scale-95 border border-surface-border text-xs text-slate-300 font-medium transition-all shadow-sm"
            title="Clone a remote repository from URL"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>Clone</span>
          </button>
        )}

        {currentBranch && (
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsBranchMenuOpen((p) => !p)
                setBranchFilter('')
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/25 text-sky-400 text-xs font-mono transition-colors active:scale-95"
              title="Switch active branch"
            >
              <GitBranch className="w-3 h-3 shrink-0" />
              <span className="max-w-[140px] truncate">{currentBranch}</span>
              {(() => {
                const b = branches?.find((br) => br.name === currentBranch && !br.isRemote)
                if (!b || (!b.ahead && !b.behind)) return null
                return (
                  <span className="flex items-center gap-1 text-[10px] ml-0.5 bg-surface/80 px-1 rounded border border-sky-500/30 font-semibold select-none">
                    {Boolean(b.ahead) && <span className="text-emerald-400">↑{b.ahead}</span>}
                    {Boolean(b.behind) && <span className="text-rose-400">↓{b.behind}</span>}
                  </span>
                )
              })()}
              <ChevronDown className={`w-3 h-3 text-sky-400/80 transition-transform ${isBranchMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isBranchMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsBranchMenuOpen(false)} />
                <div
                  className="absolute top-full mt-1.5 left-0 z-50 bg-[#0f172a] border border-surface-border rounded-xl shadow-2xl p-2 min-w-[260px] text-xs space-y-2 backdrop-blur-md animate-fade-in"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      autoFocus
                      value={branchFilter}
                      onChange={(e) => setBranchFilter(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setIsBranchMenuOpen(false)
                      }}
                      placeholder="Filter branches..."
                      className="w-full bg-[#090b10] border border-surface-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div className="max-h-56 overflow-y-auto space-y-0.5">
                    {(branches || [])
                      .filter((b) => !branchFilter.trim() || b.name.toLowerCase().includes(branchFilter.toLowerCase().trim()))
                      .map((b) => {
                        const isCurrent = b.name === currentBranch && !b.isRemote
                        return (
                          <button
                            key={b.name}
                            type="button"
                            onClick={() => {
                              setIsBranchMenuOpen(false)
                              if (!isCurrent) onCheckoutBranch?.(b.name)
                            }}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                              isCurrent
                                ? 'bg-sky-500/20 text-sky-300 font-semibold'
                                : 'text-slate-300 hover:bg-surface-hover hover:text-white'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <GitBranch className={`w-3 h-3 shrink-0 ${b.isRemote ? 'text-indigo-400' : 'text-sky-400'}`} />
                              <span className="truncate font-mono">{b.name}</span>
                            </div>
                            {isCurrent && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                          </button>
                        )
                      })}
                  </div>

                  <div className="pt-1 border-t border-surface-border/60">
                    <button
                      type="button"
                      onClick={() => {
                        setIsBranchMenuOpen(false)
                        onNewBranch()
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-sky-300 font-medium flex items-center gap-2 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>Create New Branch...</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {remoteInfo && (
          <button
            onClick={() => onOpenRemoteUrl?.(remoteInfo.webUrl)}
            className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-subtle hover:bg-surface-hover active:scale-95 border border-surface-border text-xs text-slate-300 font-medium transition-all shadow-sm shrink-0"
            title={`Open ${remoteInfo.name} repository in default browser`}
          >
            <ExternalLink className="w-3 h-3 text-sky-400" />
            <span className="capitalize hidden xl:inline">{remoteInfo.name}</span>
          </button>
        )}
      </div>

      {/* Center: Quick Action Toolbar */}
      <div className="flex items-center gap-1 min-w-0 shrink" style={{ WebkitAppRegion: 'no-drag' } as any}>
        <button
          onClick={onFetch}
          disabled={isFetching}
          className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-hover active:scale-95 transition-all disabled:opacity-50 border border-transparent hover:border-surface-border/50"
          title="Fetch from all remotes"
        >
          {isFetching ? (
            <Loader2 className="w-3.5 h-3.5 text-sky-400 animate-spin" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5 text-sky-400" />
          )}
          <span className="hidden lg:inline">{isFetching ? 'Fetching...' : 'Fetch'}</span>
        </button>

        <button
          onClick={onPull}
          disabled={isPulling}
          className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-hover active:scale-95 transition-all disabled:opacity-50 border border-transparent hover:border-surface-border/50"
          title="Pull from upstream"
        >
          {isPulling ? (
            <Loader2 className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
          ) : (
            <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
          )}
          <span className="hidden lg:inline">{isPulling ? 'Pulling...' : 'Pull'}</span>
        </button>

        {/* Push Split Button (Standard vs Force-with-lease) */}
        <div className="relative inline-flex items-center">
          <button
            onClick={() => onPush(false)}
            disabled={isPushing}
            className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-l-md text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-hover active:scale-95 transition-all disabled:opacity-50 border border-transparent hover:border-surface-border/50"
            title="Push commits to upstream"
          >
            {isPushing ? (
              <Loader2 className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
            ) : (
              <ArrowUp className="w-3.5 h-3.5 text-indigo-400" />
            )}
            <span className="hidden lg:inline">{isPushing ? 'Pushing...' : 'Push'}</span>
          </button>
          <button
            type="button"
            disabled={isPushing}
            onClick={() => setIsPushMenuOpen((prev) => !prev)}
            className="px-1.5 py-1.5 rounded-r-md text-slate-400 hover:text-white hover:bg-surface-hover border-l border-surface-border/50 transition-all disabled:opacity-50"
            title="Push options (Force with lease)"
          >
            <ChevronDown className="w-3 h-3" />
          </button>

          {isPushMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsPushMenuOpen(false)} />
              <div
                className="absolute top-full mt-1 right-0 z-50 bg-[#0f172a] border border-surface-border rounded-xl shadow-2xl p-1.5 min-w-[240px] text-xs space-y-1 backdrop-blur-md animate-fade-in"
                onClick={() => setIsPushMenuOpen(false)}
              >
              <button
                type="button"
                onClick={() => onPush(false)}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-slate-200 flex items-center gap-2 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <div>
                  <div className="font-medium">Standard Push</div>
                  <div className="text-[10px] text-slate-400">git push</div>
                </div>
              </button>

              <button
                type="button"
                onClick={async () => {
                  setIsPushMenuOpen(false)
                  if (
                    await showConfirm({
                      title: 'Safe Force Push',
                      message:
                        'Push with --force-with-lease safely updates the remote branch only if no teammate has updated upstream. Proceed?',
                      confirmLabel: 'Force Push',
                      danger: true,
                    })
                  ) {
                    onPush(true)
                  }
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-950/40 text-amber-300 flex items-center gap-2 transition-colors border border-amber-500/20"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <div>
                  <div className="font-medium">Safe Force Push</div>
                  <div className="text-[10px] text-amber-400/80">git push --force-with-lease</div>
                </div>
              </button>
            </div>
          </>
        )}
        </div>

        <div className="w-px h-4 bg-surface-border mx-1" />

        <button
          onClick={onNewBranch}
          className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-hover active:scale-95 transition-all border border-transparent hover:border-surface-border/50"
          title="Create new branch"
        >
          <GitBranch className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden lg:inline">Branch</span>
        </button>

        <button
          onClick={onStash}
          disabled={isStashing}
          className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-hover active:scale-95 transition-all disabled:opacity-50 border border-transparent hover:border-surface-border/50"
          title="Stash uncommitted changes"
        >
          {isStashing ? (
            <Loader2 className="w-3.5 h-3.5 text-purple-400 animate-spin" />
          ) : (
            <Archive className="w-3.5 h-3.5 text-purple-400" />
          )}
          <span className="hidden lg:inline">{isStashing ? 'Stashing...' : 'Stash'}</span>
        </button>
      </div>

      {/* Right: Command Palette & Terminal Toggle (leaving room for Windows window control buttons) */}
      <div className={`flex items-center gap-1.5 shrink-0 ${isMac ? 'pr-4' : 'pr-32'}`} style={{ WebkitAppRegion: 'no-drag' } as any}>
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-subtle hover:bg-surface-hover active:scale-95 border border-surface-border text-xs text-slate-400 transition-all shadow-sm"
          title={`Open Command Palette (${isMac ? '⌘K' : 'Ctrl+K'})`}
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden 2xl:inline">Commands</span>
          <kbd className="hidden xl:inline px-1 py-0.2 rounded bg-surface-border text-[10px] text-slate-400 font-mono">
            {isMac ? '⌘K' : 'Ctrl+K'}
          </kbd>
        </button>

        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className={`p-1.5 rounded-md active:scale-95 transition-all border ${
              !isSidebarCollapsed
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                : 'text-slate-400 hover:text-white hover:bg-surface-hover border-transparent hover:border-surface-border/50'
            }`}
            title={isSidebarCollapsed ? 'Show Sidebar (Branches & Files)' : 'Minimize Sidebar'}
          >
            <PanelLeft className="w-4 h-4" />
          </button>
        )}

        {onToggleStaging && (
          <button
            type="button"
            onClick={onToggleStaging}
            className={`p-1.5 rounded-md active:scale-95 transition-all border ${
              !isStagingCollapsed
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                : 'text-slate-400 hover:text-white hover:bg-surface-hover border-transparent hover:border-surface-border/50'
            }`}
            title={isStagingCollapsed ? 'Show Staging & Inspector Panel' : 'Minimize Staging & Inspector Panel'}
          >
            <PanelRight className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={onToggleTerminal}
          className="p-1.5 rounded-md hover:bg-surface-hover active:scale-95 text-slate-400 hover:text-white transition-all border border-transparent hover:border-surface-border/50"
          title="Toggle Terminal & Visual Shell (Ctrl+J)"
        >
          <Terminal className="w-4 h-4 text-slate-400" />
        </button>

        {onOpenShortcuts && (
          <button
            onClick={onOpenShortcuts}
            className="p-1.5 rounded-md hover:bg-surface-hover active:scale-95 text-slate-400 hover:text-white transition-all border border-transparent hover:border-surface-border/50"
            title="Keyboard Shortcuts Cheatsheet (? or F1)"
          >
            <Keyboard className="w-4 h-4 text-slate-400" />
          </button>
        )}
      </div>
    </header>
  )
}
