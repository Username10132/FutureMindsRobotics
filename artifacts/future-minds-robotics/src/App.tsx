import { type ReactNode, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { aboutPath, contactPath, sponsorsPath, teams } from '@/data/teams';
import AboutPage from '@/pages/about';
import ContactPage from '@/pages/contact';
import Home from '@/pages/home';
import NotFound from '@/pages/not-found';
import SponsorsPage from '@/pages/sponsors';
import TeamPage from '@/pages/team-page';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location]);
  return null;
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        {teams.map((team) => (
          <Route key={team.href} path={team.href}>
            <TeamPage team={team} />
          </Route>
        ))}
        <Route path={aboutPath} component={AboutPage} />
        <Route path={sponsorsPath} component={SponsorsPage} />
        <Route path={contactPath} component={ContactPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
