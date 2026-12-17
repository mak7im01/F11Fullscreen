import { defineAddon } from '@pulsesync/addon-sdk'

import addonConfig from '../addon.config.mjs'

export default defineAddon({
    id: addonConfig.id,
    name: addonConfig.name,

    start() {
        function onKeyDown(e: KeyboardEvent): void {
            if (e.key !== 'F11') return
            e.preventDefault()

            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.error('[F11Fullscreen] Не удалось войти в полноэкранный режим:', err)
                })
            } else {
                document.exitFullscreen().catch(err => {
                    console.error('[F11Fullscreen] Не удалось выйти из полноэкранного режима:', err)
                })
            }
        }

        document.addEventListener('keydown', onKeyDown)

        return () => {
            document.removeEventListener('keydown', onKeyDown)
        }
    },
})
