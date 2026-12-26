const subscriptions = []
const root = document.documentElement
const schemes = [
  'Black Metal', 'Bathory', 'Burzum', 'Dark Funeral', 'Gorgoroth',
  'Immortal', 'Khold', 'Marduk', 'Mayhem', 'Nile', 'Venom'
]

function deactivate() {
  for (const sub of subscriptions.splice(0)) sub.dispose()
  root.removeAttribute('data-black-metal')
  root.removeAttribute('data-bm-intensity')
}

function installShortcuts({ config, commands, packages }) {
  const platform = document.body.classList
  function cycle(step) {
    const current = schemes.indexOf(config.get('black-metal.colorScheme'))
    const next = (Math.max(current, 0) + step + schemes.length) % schemes.length
    config.set('black-metal.colorScheme', schemes[next])
  }
  subscriptions.push(commands.add(document.body, {
    'black-metal:next-scheme': () => cycle(1),
    'black-metal:previous-scheme': () => cycle(-1)
  }))

  // Run after Inkdrop's own handlers. Physical keys also work on a Russian layout.
  function handle(event) {
    const mac = platform.contains('platform-darwin')
    if (!mac && !platform.contains('platform-win32')) return
    if (!event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
        event.defaultPrevented || event.getModifierState('AltGraph')) return
    const step = event.code === 'BracketLeft' ? 1 : event.code === 'BracketRight' ? -1 : 0
    if (!step || !config.get('black-metal.keyboardShortcuts')) return
    const target = event.target
    if (target.closest?.('input,textarea,select,[role="dialog"],[role="textbox"]:not(.cm-content)')) return
    if (!event.shiftKey) {
      if (!mac) return
      if (target.closest?.('.cm-editor') &&
          (target.closest('.cm-vimMode') || packages?.isPackageActive?.('vim'))) return
    }
    event.preventDefault()
    if (!event.repeat) cycle(step)
  }
  window.addEventListener('keydown', handle)
  subscriptions.push({ dispose: () => window.removeEventListener('keydown', handle) })
}

module.exports = {
  activate(env) {
    deactivate()
    const { config } = env
    subscriptions.push(config.observe('black-metal.colorScheme', value => {
      root.setAttribute('data-black-metal', value || 'Black Metal')
    }))
    subscriptions.push(config.observe('black-metal.accentIntensity', value => {
      root.setAttribute('data-bm-intensity', value === 'Original' ? 'Original' : 'Enhanced')
    }))
    if (env.commands) installShortcuts(env)
  },
  deactivate
}
