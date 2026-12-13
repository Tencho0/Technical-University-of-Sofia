import { createTheme } from '@mui/material/styles'

// Material UI theme that follows the --ink- design tokens from index.css
export const theme = createTheme({
  palette: {
    primary: { main: '#E07A5F', dark: '#C4603F', contrastText: '#FFFFFF' },
    text: { primary: '#1B2A41', secondary: '#5B6B82' },
    error: { main: '#B4432B' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "'Instrument Sans Variable', system-ui, sans-serif",
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22, minHeight: 44 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: '#FFFFFF' },
        notchedOutline: { borderColor: '#B9CBE0' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 14, padding: 8 },
      },
    },
  },
})
