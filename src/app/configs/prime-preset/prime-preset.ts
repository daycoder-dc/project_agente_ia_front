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
            hoverBorderColor: "{teal.500}",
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
      }
    }
  },
  semantic: {
    primary: {
      50: '{teal.50}',
      100: '{teal.100}',
      200: '{teal.200}',
      300: '{teal.300}',
      400: '{teal.400}',
      500: '{teal.500}',
      600: '{teal.600}',
      700: '{teal.700}',
      800: '{teal.800}',
      900: '{teal.900}',
      950: '{teal.950}'
    },
    semantic: {
      colorScheme: {
        light: {
          surface: {
            0: '#ffffff',
            50: '{teal.50}',
            100: '{teal.100}',
            200: '{teal.200}',
            300: '{teal.300}',
            400: '{teal.400}',
            500: '{teal.500}',
            600: '{teal.600}',
            700: '{teal.700}',
            800: '{teal.800}',
            900: '{teal.900}',
            950: '{teal.950}'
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
  }
});
