module.exports = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-container": "#c44f30",
                        "secondary-container": "#ffcd6c",
                        "surface": "#fff8f2",
                        "on-surface-variant": "#544436",
                        "on-primary-fixed": "#2d1600",
                        "on-tertiary": "#ffffff",
                        "tertiary": "#a3371b",
                        "on-tertiary-container": "#fffbff",
                        "secondary-fixed-dim": "#efbf5f",
                        "primary": "#8a4d00",
                        "error": "#ba1a1a",
                        "surface-dim": "#e3d9cb",
                        "surface-container-low": "#fdf2e4",
                        "secondary-fixed": "#ffdea4",
                        "inverse-primary": "#ffb877",
                        "surface-container-highest": "#ece1d3",
                        "on-primary-container": "#fffbff",
                        "background": "#fff8f2",
                        "on-secondary-fixed-variant": "#5d4200",
                        "on-primary-fixed-variant": "#6b3b00",
                        "surface-variant": "#ece1d3",
                        "outline-variant": "#dac2b0",
                        "primary-container": "#ad6200",
                        "primary-fixed-dim": "#ffb877",
                        "inverse-on-surface": "#faefe1",
                        "tertiary-fixed": "#ffdbd2",
                        "surface-container-lowest": "#ffffff",
                        "inverse-surface": "#353027",
                        "on-primary": "#ffffff",
                        "on-error": "#ffffff",
                        "outline": "#877364",
                        "on-secondary": "#ffffff",
                        "on-background": "#201b13",
                        "tertiary-fixed-dim": "#ffb4a1",
                        "on-surface": "#201b13",
                        "error-container": "#ffdad6",
                        "surface-container": "#f7ecde",
                        "on-error-container": "#93000a",
                        "on-secondary-container": "#775600",
                        "surface-container-high": "#f1e7d9",
                        "surface-bright": "#fff8f2",
                        "primary-fixed": "#ffdcc0",
                        "on-secondary-fixed": "#261900",
                        "surface-tint": "#8d4f00",
                        "secondary": "#7b5900",
                        "on-tertiary-fixed-variant": "#862306",
                        "on-tertiary-fixed": "#3c0800"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "xl": "80px",
                        "margin-desktop": "auto",
                        "lg": "48px",
                        "gutter": "24px",
                        "base": "8px",
                        "md": "24px",
                        "margin-mobile": "16px",
                        "sm": "12px",
                        "max-width": "1200px"
                    },
                    "fontFamily": {
                        "body-md": ["Poppins", "Noto Sans Devanagari", "sans-serif"],
                        "label-sm": ["Poppins", "Noto Sans Devanagari", "sans-serif"],
                        "body-lg": ["Poppins", "Noto Sans Devanagari", "sans-serif"],
                        "headline-md": ["Noto Serif Devanagari", "serif"],
                        "headline-lg": ["Noto Serif Devanagari", "serif"],
                        "headline-xl": ["Noto Serif Devanagari", "serif"],
                        "headline-xl-mobile": ["Noto Serif Devanagari", "serif"],
                        "label-md": ["Poppins", "Noto Sans Devanagari", "sans-serif"]
                    },
                    "fontSize": {
                        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "1.0", "fontWeight": "700" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }],
                        "headline-xl": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-xl-mobile": ["36px", { "lineHeight": "1.2", "fontWeight": "700" }],
                        "label-md": ["14px", { "lineHeight": "1.0", "letterSpacing": "0.05em", "fontWeight": "500" }]
                    }
                }
            }
        ,
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")]
};
module.exports.content = ["./*.html", "./*.js"];
