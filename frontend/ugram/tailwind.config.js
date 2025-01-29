const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
    content: [
        "./src/**/*.{ts,tsx}",
        ".node_modules/@material-tailwind/react/components/**/*.{ts,tsx}",
        ".node_modules/@material-tailwind/react/theme/components/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
});