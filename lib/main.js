const attribute = 'data-black-metal'
let subscription

function apply(scheme) {
  document.documentElement.setAttribute(attribute, scheme || 'Black Metal')
}

module.exports = {
  activate(env) {
    subscription?.dispose()
    subscription = env.config.observe('black-metal.colorScheme', apply)
  },

  deactivate() {
    subscription?.dispose()
    subscription = undefined
    document.documentElement.removeAttribute(attribute)
  }
}
