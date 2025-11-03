const { heroui } = require("@heroui/theme");
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1536px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        textMeglowave: "#FFFFFF80",
        blueViolet: "#7700FF",
        boderSidebar: "#FFFFFF66",
        lavenderGray: "#9D96B0",
        charcoalPurple: "#2c2731",
        darkLavenderGrey: "#332e38",
        crimsonRed: "#BE123C",
        rose: "#F43F5E",
        GunmetalGray: "#2D2B33",
        electricPurple: "#8D3BFF",
        outerSpace: "#5a565e",
        gunmetalGray: "#2D2B33",
        darkEggplant: "#1b1621",
        lightPurple: "#A673FF",
        darkGrape: "#2f2b35",
        shadowPurple: "#241d2a",
        darkIndigo: "#271e2f",
        indigoPlum: "#3b2854",
        blackViolet: "#0F0915",
        darkGraphite: "#1E1C24",
        darkPurple: "#342a40",
        phantomGrape: "#1b1521",
        mistyMauve: "#413c4c",
        darkTranslucen: "#0A001A1A",
        darkGray: "#60536d",
        darkButton: "#140C1D",
        deepPurple: "#FFFFFF08",
        charcoalBlack: "#0a0a0a",
        whiteSmokeTransparent: "#FFFFFF4D",
        darkMode: "#1C1C1E",
        darkLavender: "#6B5A7A",
        lightIndigo: "#A18AFF",
        jungleGreen: "#047857",
        faintWhite: "#FFFFFF1A",
        midnightPurple: "#08001433",
        translucentWhite: "#FFFFFF1F",
        LockRed: "#E11D481F",
        mutedPurpleGray: "#787580",
        mutedAubergine: "#372E47",
        midnightPlum: "#2c253a",
        blackberryPlum: "#27123c",
        indigoBlackTransparent: "#08001480",
        Graphite: "#302543",
        Green: "#34D399",
        orangeYellow: "#FF9D0A",
        glassWhite: "#FFFFFF0D",
        borderImg: "#FFFFFF26",
        plachorderBackground: "#FFFFFF73",
        crimsonBloom: "#E11D48",
        DarkBurgundy: "#16101B",
        LavenderMist: "#DBCDFF",
        crimsonRed: "#881337",
        paleLavender: "#F4F0FF",
        negatif: {
          500: "#F43F5E",
          700: "#BE123C",
        },
        lightGray: "#FFFFFF14",
        emerald: "#10B981",
        translucentWhite: "#FFFFFFBF",
        greenItems: "#479d9d",
        almostTransparentWhite: "#FFFFFF05",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // gradiant: "linear-gradient(180deg, #7700FF 0%, #300066 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    ({ addUtilities }) => {
      addUtilities({
        ".custom-scrollbar": {
          "&::-webkit-scrollbar": {
            width: "5px",
            height: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            height: "90px",
            borderRadius: "3px",
            background: "rgba(255,255,255,0.1)",
          },
          "&::-webkit-scrollbar-track": {
            borderRadius: "0px",
            background: "rgba(255,255,255,0.05)",
          },
        },
        ".container-max-width": {
          maxWidth: "1224px",
        },
        ".svg svg": {
          width: "100%",
          height: "100%",
        },
        ".flex-center": {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
        ".flex-col-center": {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        },
        ".absolute-center": {
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        },
        ".page-title": {
          fontWeight: "600",
          fontSize: "20px",
          textAlign: "center",
        },
        ".inherit-rounded": {
          borderRadius: "inherit",
        },
        ".break-word-table": {
          wordBreak: "break-word",
        },
      });
    },
    heroui(),
  ],
  presets: [require("@heroui/theme")],
};
