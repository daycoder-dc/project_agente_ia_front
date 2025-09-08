import { definePreset } from "@primeuix/themes";
import Material from "@primeuix/themes/material";

export const customPreset = definePreset(Material, {
  components: {
    inputtext: {
      root: {
        borderRadius: '3rem',
      },
      colorScheme: {
        light: {
          root: {
            hoverBorderColor: "{primary.200}",
            focusRing: {
              width: "1px",
              color: "none"
            }
          }
        }
      }
    },
    button: {
      root: {
        sm: {
          paddingY: '0.3rem'
        }
      },
      colorScheme: {
        light: {
          root: {
            primary: {
              background: "{primary.500}"
            }
          }
        }
      }
    },
    menu: {
      item: {
        padding: '0.5rem 0.1rem',
        focusBackground: '{primary.50}',
      },
      list: {
        padding: '0.3rem 0.1rem'
      }
    },
    dialog: {
      root: {
        shadow: "0px 0px 3px 1px rgba(31,31,31,0.5)",
      }
    },
    panelmenu: {
      panel: {
        borderColor: "oklch(92.2% 0 0)"
      },
      item: {
        padding: ".6rem .7rem",
        color: "#313131",
        focusBackground: "#ddf6f3",
        focusColor: "#313131"
      },
    },
    toggleswitch: {
      root: {
        width: '2rem',
        height: '0.5rem'
      },
      handle: {
        size: "1rem"
      }
    },
    tooltip: {
      root: {
        background: 'var(--color-neutral-200)',
        color: 'var(--color-neutral-700)',
        shadow: 'none'
      },
      css: `
        .p-tooltip-text {
          font-size: 10pt;
          font-weight: 600;
        }
      `
    },
    checkbox: {
      root: {
        borderColor: 'var(--color-neutral-300)'
      }
    }
  },
  semantic: {
    primary: {
      50: '#ddf6f3',
      100: '{teal.100}',
      200: '#7fd6cc',
      300: '{teal.300}',
      400: '{teal.400}',
      500: '#00ae9a',
      600: '{teal.600}',
      700: '{teal.700}',
      800: '{teal.800}',
      900: '{teal.900}',
      950: '{teal.950}'
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{primary.50}',
          100: '{primary.100}',
          200: '{primary.200}',
          300: '{primary.300}',
          400: '{primary.400}',
          500: '{primary.500}',
          600: '{primary.600}',
          700: '{primary.700}',
          800: '{primary.800}',
          900: '{primary.900}',
          950: '{primary.950}'
        }
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '{slate.50}',
          100: '{slate.100}',
          200: '{slate.200}',
          300: '{slate.300}',
          400: '{slate.400}',
          500: '{slate.500}',
          600: '{slate.600}',
          700: '{slate.700}',
          800: '{slate.800}',
          900: '{slate.900}',
          950: '{slate.950}'
        }
      }
    }
  }
});
