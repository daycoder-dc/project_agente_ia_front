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
    colorScheme: {
      light: {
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
        surface: {
          0: '#ffffff',
          50: '{neutral.50}',
          100: '{neutral.100}',
          200: '{neutral.200}',
          300: '{neutral.300}',
          400: '{neutral.400}',
          500: '{neutral.500}',
          600: '{neutral.600}',
          700: '{neutral.700}',
          800: '{neutral.800}',
          900: '{neutral.900}',
          950: '{neutral.950}'
        }
      }
    }
  }
});
