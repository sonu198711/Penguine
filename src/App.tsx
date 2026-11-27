import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AuthorsPage } from './pages/AuthorsPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { BooksPage } from './pages/BooksPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { SearchPage } from './pages/SearchPage';
import { RouterProvider, useRouter } from './utils/router';

function AppRoutes() {
  const { pathname } = useRouter();
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    return <HomePage />;
  }

  if (normalized === '/books') {
    return <BooksPage />;
  }

  if (normalized.startsWith('/books/')) {
    const slug = normalized.replace('/books/', '');
    return <BookDetailsPage slug={slug} />;
  }

  if (normalized === '/authors') {
    return <AuthorsPage />;
  }

  if (normalized.startsWith('/authors/')) {
    const slug = normalized.replace('/authors/', '');
    return <AuthorsPage authorSlug={slug} />;
  }

  if (normalized === '/search') {
    return <SearchPage />;
  }

  if (normalized === '/about') {
    return <InfoPage page="about" />;
  }

  if (normalized === '/contact') {
    return <InfoPage page="contact" />;
  }

  if (normalized === '/privacy') {
    return <InfoPage page="privacy" />;
  }

  if (normalized === '/terms') {
    return <InfoPage page="terms" />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#141413]">
        <Header />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
