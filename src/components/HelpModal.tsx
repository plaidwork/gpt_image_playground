import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Trans } from 'react-i18next'
import { i18n, t, useLanguage } from '../lib/i18n'
import type { AppMode } from '../types'
import { useDialogLayer } from '../hooks/useDialogLayer'
import { isTauri } from '../lib/platform'
import { CheckIcon, CloseIcon, GithubIcon, HelpCircleIcon, LinkIcon } from './icons'

interface HelpModalProps {
  appMode: AppMode
  isFavoriteCollectionOverview?: boolean
  onClose: () => void
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640)
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return isMobile
}

export default function HelpModal({ appMode, isFavoriteCollectionOverview = false, onClose }: HelpModalProps) {
  useLanguage()
  const isMobile = useIsMobile()
  const isAgentMode = appMode === 'agent'
  const hasDialogRoot = typeof document !== 'undefined' && Boolean(document.getElementById('app-dialogs'))
  const layer = useDialogLayer(onClose, 'app-dialogs', hasDialogRoot)

  const taskBatchActionsContent = (
    <p>
      <Trans
        i18n={i18n}
        i18nKey="helpModal.taskBatchActionsGuide"
        components={{
          clear: <strong className="text-fg-muted font-medium" />,
          all: <strong className="text-tone-blue font-medium" />,
          invert: <strong className="text-tone-purple font-medium" />,
          collections: <strong className="text-tone-yellow font-medium" />,
          download: <strong className="text-tone-green font-medium" />,
          delete: <strong className="text-tone-red font-medium" />,
        }}
      />
    </p>
  )
  const ctrlClickToggleContent = (
    <Trans
      i18n={i18n}
      i18nKey="helpModal.ctrlClickToggleGuide"
      components={{
        ctrl: <kbd className="kbd-key" />,
        cmd: <kbd className="kbd-key" />,
      }}
    />
  )

  const content = (
    <div
      data-no-drag-select
      className="modal-shell z-[100]"
      onClick={onClose}
    >
      <div className="modal-backdrop" />
      <div
        className="relative z-10 w-full max-w-md modal-panel p-5 animate-modal-in flex flex-col max-h-[85vh] custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-base font-bold text-fg flex items-center gap-2">
            <HelpCircleIcon className="w-5 h-5 text-blue-500" />
            {t('helpModal.userGuide')}
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="modal-close"
              aria-label={t('common.close')}
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain mb-6 text-sm leading-relaxed text-fg-secondary space-y-6 custom-scrollbar pr-2 [scrollbar-gutter:stable]">
          {isAgentMode ? (
            <>
              <section>
                <div className="space-y-4">
                  <ul className="list-disc pl-4 space-y-2">
                    <li>
                      <Trans
                        i18n={i18n}
                        i18nKey="helpModal.agentNativeAndHybridGuide"
                        components={{
                          settings: <strong className="font-semibold" />,
                          hybrid: <strong className="font-semibold" />,
                        }}
                      />
                    </li>
                    <li>
                      <Trans
                        i18n={i18n}
                        i18nKey="helpModal.agentWebSearchGuide"
                        components={{ settings: <strong className="font-semibold" /> }}
                      />
                    </li>
                    <li>
                      <Trans
                        i18n={i18n}
                        i18nKey="helpModal.agentMentionGuide"
                        components={{ at: <strong className="text-tone-blue font-medium" /> }}
                      />
                    </li>
                    <li>{t('helpModal.afterResendingOrEditingAMessageSwitch')}</li>
                    <li>{t('helpModal.generatedImagesAppearInTheGalleryBy')}</li>
                  </ul>
                </div>
              </section>
            </>
          ) : isFavoriteCollectionOverview ? (
            <>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-fg-faint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  {t('helpModal.selectMultipleCollections')}
                </h4>
                <div className="space-y-4">
                  {isMobile ? (
                    <p>
                      <Trans
                        i18n={i18n}
                        i18nKey="helpModal.collectionCardSwipeGuide"
                        components={{ accent: <strong className="text-tone-blue font-medium" /> }}
                      />
                    </p>
                  ) : (
                    <ul className="list-disc pl-4 space-y-2">
                      <li>
                        <Trans
                          i18n={i18n}
                          i18nKey="helpModal.collectionDragBoxGuide"
                          components={{ accent: <strong className="text-tone-blue font-medium" /> }}
                        />
                      </li>
                      <li>{ctrlClickToggleContent}</li>
                      <li>{t('helpModal.drawingAnotherBoxAroundSelectedCardsDeselects')}</li>
                      <li>{t('helpModal.clickTheBlankAreaOutsideTheCards')}</li>
                    </ul>
                  )}
                </div>
              </section>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-fg-faint" />
                  {t('helpModal.batchActions')}
                </h4>
                <div className="space-y-4">
                  <p>
                    <Trans
                      i18n={i18n}
                      i18nKey="helpModal.collectionBatchActionsGuide"
                      components={{
                        clear: <strong className="text-fg-muted font-medium" />,
                        all: <strong className="text-tone-blue font-medium" />,
                        invert: <strong className="text-tone-purple font-medium" />,
                        download: <strong className="text-tone-green font-medium" />,
                        delete: <strong className="text-tone-red font-medium" />,
                      }}
                    />
                  </p>
                </div>
              </section>
            </>
          ) : isMobile ? (
            <>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-fg-faint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  {t('helpModal.selectMultipleTasks')}
                </h4>
                <div className="space-y-4">
                  <p>
                    <Trans
                      i18n={i18n}
                      i18nKey="helpModal.taskCardSwipeGuide"
                      components={{ accent: <strong className="text-tone-blue font-medium" /> }}
                    />
                  </p>
                </div>
              </section>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-fg-faint" />
                  {t('helpModal.batchActions')}
                </h4>
                <div className="space-y-4">
                  {taskBatchActionsContent}
                </div>
              </section>
            </>
          ) : (
            <>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-fg-faint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  {t('helpModal.selectMultipleTasks')}
                </h4>
                <div className="space-y-4">
                  <ul className="list-disc pl-4 space-y-2">
                    <li>
                      <Trans
                        i18n={i18n}
                        i18nKey="helpModal.taskDragBoxGuide"
                        components={{ accent: <strong className="text-tone-blue font-medium" /> }}
                      />
                    </li>
                    <li>{ctrlClickToggleContent}</li>
                    <li>{t('helpModal.drawingAnotherBoxAroundSelectedCardsDeselects')}</li>
                    <li>{t('helpModal.clickTheBlankAreaOutsideTheCards')}</li>
                  </ul>
                </div>
              </section>
              <section>
                <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-fg-faint" />
                  {t('helpModal.batchActions')}
                </h4>
                <div className="space-y-4">
                  {taskBatchActionsContent}
                </div>
              </section>
            </>
          )}
          {isTauri && (
            <section>
              <h4 className="mb-4 text-sm font-bold text-fg flex items-center gap-1.5">
                <LinkIcon className="w-4 h-4 text-fg-faint" />
                {t('helpModal.importConfigurationLinks')}
              </h4>
              <ul className="list-disc pl-4 space-y-2">
                <li>
                  <Trans
                    i18n={i18n}
                    i18nKey="helpModal.importLinkClipboardGuide"
                    components={{ accent: <strong className="text-tone-blue font-medium" /> }}
                  />
                </li>
                <li>
                  <Trans
                    i18n={i18n}
                    i18nKey="helpModal.importLinkProtocolGuide"
                    components={{ code: <code className="inline-code text-[0.85em]" /> }}
                  />
                </li>
              </ul>
            </section>
          )}
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-white/[0.08] flex items-center justify-center gap-1 text-sm font-medium text-gray-500 dark:text-gray-400">
          <svg className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          基于 <a href="https://github.com/CookSleep/gpt_image_playground" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4">@CookSleep</a> 构建，由 <a href="https://github.com/plaidwork/gpt_image_playground" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4">@plaidwork</a> 深度定制
        </div>
      </div>
    </div>
  )

  return hasDialogRoot ? createPortal(content, layer) : content
}
