const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')
const path = require('path')

const config = getDefaultConfig(__dirname)

// path.resolve creates a full Windows path (C:\Users\...) which prevents the hang
module.exports = withNativeWind(config, {
	input: path.resolve(__dirname, 'global.css'),
})
