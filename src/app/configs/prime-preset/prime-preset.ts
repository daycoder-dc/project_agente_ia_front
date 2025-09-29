import Material from "@primeuix/themes/material";
import { definePreset } from "@primeuix/themes";

export const customPreset = definePreset(Material, {
  components: {
    inputtext: {
      colorScheme: {
        light: {
          root: {
            hoverBorderColor: "{primary.500}",
            disabledBackground: 'var(--color-neutral-100)',
            disabledColor: 'var(--color-neutral-800)',
            borderRadius: '3rem',
            sm: {
              paddingY: '0.4rem'
            },
            focusRing: {
              width: "1px",
              color: "none"
            },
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
      },
      list: {
        padding: '0.3rem 0.1rem'
      },
      colorScheme: {
        light: {
          item: {
            focusBackground: '{primary.50}',
          }
        }
      }
    },
    dialog: {
      colorScheme: {
        light: {
          root: {
            shadow: "0px 0px 3px 1px rgba(31,31,31,0.5)",
          }
        }
      }
    },
    panelmenu: {
      item: {
        padding: ".6rem .7rem",
      },
      colorScheme: {
        light: {
          panel: {
            borderColor: "oklch(92.2% 0 0)"
          },
          item: {
            color: "#313131",
            focusBackground: "#ddf6f3",
            focusColor: "#313131"
          }
        }
      }
    },
    toggleswitch: {
      colorScheme: {
        light: {
          root: {
            width: '2rem',
            height: '0.5rem',
            background: 'var(--color-neutral-200)'
          },
          handle: {
            size: "1rem"
          }
        }
      }
    },
    tooltip: {
      colorScheme: {
        light: {
          root: {
            background: 'var(--color-neutral-200)',
            color: 'var(--color-neutral-700)',
            shadow: 'none'
          },
        }
      },
      css: `
        .p-tooltip-text {
          font-size: 10pt;
          font-weight: 600;
        }
      `
    },
    checkbox: {
      colorScheme: {
        light: {
          root: {
            borderColor: 'var(--color-neutral-300)',
            disabledBackground: 'var(--color-neutral-300)',
            checkedDisabledBorderColor: 'var(--color-neutral-300)'
          },
        }
      }
    },
    select: {
      colorScheme: {
        light: {
          root: {
            hoverBorderColor: "{primary.500}",
            disabledBackground: "var(--color-neutral-100)",
            disabledColor: "var(--color-neutral-800)",
            borderRadius: "3rem",
            sm: {
              paddingY: "0.4rem"
            },
            focusRing: {
              width: "1px",
              color: "none"
            }
          }
        }
      }
    },
    stepper: {
      colorScheme: {
        light: {
          separator: {
            background: "var(--color-neutral-200)",
            activeBackground: "var(--color-sky-400)"
          }
        }
      }
    },
    panel: {
      colorScheme: {
        light: {
          root: {
            borderColor: "var(--color-primary-200)"
          }
        }
      }
    }
  },
  semantic: {
    primary: {
      50: '#ddf6f3',
      100: 'oklch(95.3% 0.051 180.801)',
      200: '#7fd6cc',
      300: 'oklch(85.5% 0.138 181.071)',
      400: 'oklch(77.7% 0.152 181.912)',
      500: '#00ae9a',
      600: 'oklch(60% 0.118 184.704)',
      700: 'oklch(51.1% 0.096 186.391)',
      800: 'oklch(43.7% 0.078 188.216)',
      900: 'oklch(38.6% 0.063 188.416)',
      950: 'oklch(38.6% 0.063 188.416)'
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
