import SplitRail from '@taylorurl/split-rail';
import Footer from './Footer';
import Header from './Header';
import PreviewNote from './PreviewNote';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-flash focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <PreviewNote />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer>
        <SplitRail />
      </Footer>
    </div>
  );
}
