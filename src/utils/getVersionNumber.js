const pkg = require('../../package.json')

export const getPackageVersionNumber = () => `v${pkg.version}`
