import { ThemeProvider } from 'next-themes';
import { Nav } from './Nav';

export default function Header() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Nav />
    </ThemeProvider>
  );
}
