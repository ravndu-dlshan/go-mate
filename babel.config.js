module.exports = function(api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // Reanimated plugin must be last and should be specified as a plain string
            'react-native-reanimated/plugin',
        ],
    };
};