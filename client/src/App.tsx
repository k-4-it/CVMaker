import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import { ErrorBoundary } from "@/components/ui/error-boundary";

import CVBuilder from "@/pages/cv-builder";
import NotFound from "@/pages/not-found";
import Register from "@/pages/register";
import Login from "@/pages/login";
import ForgotPassword from "@/pages/forgot-password";
import ResetPassword from "@/pages/reset-password";
import Payment from "@/pages/payment";
import Profile from "@/pages/profile";
import Footer from "@/components/layout/footer";
import { TopNavigation } from "@/components/top-navigation";

function Router() {
  // Temporarily disable authentication to stop API loops
  const isAuthenticated = false;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/register" component={Register} />
      <Route path="/login" component={Login} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      
      {/* Authenticated routes */}
      {isAuthenticated ? (
        <>
          <Route path="/" component={Home} />
          <Route path="/home" component={Home} />
          <Route path="/profile" component={Profile} />

          <Route path="/cv-builder" component={CVBuilder} />
          <Route path="/payment" component={Payment} />
          <Route component={Home} />
        </>
      ) : (
        <>
          <Route path="/" component={Landing} />
          <Route component={Landing} />
        </>
      )}
    </Switch>
  );
}

function AppContent() {
  const { direction } = useLanguage();
  const { isAuthenticated } = useAuth();
  
  return (
    <div dir={direction} className="min-h-screen flex flex-col">
      <Toaster />
      {/* Show navigation for authenticated users and certain pages */}
      <TopNavigation />
      <div className="flex-1">
        <Router />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <LanguageProvider>
            <AppContent />
          </LanguageProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
