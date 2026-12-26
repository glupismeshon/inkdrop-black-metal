const subscriptions = []
const root = document.documentElement

function deactivate() {
  for (const sub of subscriptions.splice(0)) sub.dispose()
  root.removeAttribute('data-black-metal')
  root.removeAttribute('data-bm-intensity')
}

module.exports = {
  activate({ config }) {
    deactivate()
    subscriptions.push(config.observe('black-metal.colorScheme', value => {
      root.setAttribute('data-black-metal', value || 'Black Metal')
    }))
    subscriptions.push(config.observe('black-metal.accentIntensity', value => {
      root.setAttribute('data-bm-intensity', value === 'Original' ? 'Original' : 'Enhanced')
    }))
  },
  deactivate
}
