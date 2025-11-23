import React, { useState } from 'react';
import HomeScreen from './components/screens/HomeScreen';
import CatalogScreen from './components/screens/CatalogScreen';
import DetailScreen from './components/screens/DetailScreen';
import QuoteScreen from './components/screens/QuoteScreen';
import { ScreenName, RouteParams, NavigationProps } from './types';

// Simple stack-based navigation state wrapper
const App: React.FC = () => {
  const [history, setHistory] = useState<{ screen: ScreenName; params: RouteParams }[]>([
    { screen: 'Home', params: {} }
  ]);

  const currentRoute = history[history.length - 1];

  const navigation: NavigationProps = {
    navigate: (screen: ScreenName, params: RouteParams = {}) => {
      setHistory((prev) => [...prev, { screen, params }]);
    },
    goBack: () => {
      setHistory((prev) => {
        if (prev.length <= 1) return prev;
        return prev.slice(0, -1);
      });
    }
  };

  const renderScreen = () => {
    const commonProps = {
      navigation,
      route: { params: currentRoute.params }
    };

    switch (currentRoute.screen) {
      case 'Home':
        return <HomeScreen {...commonProps} />;
      case 'Catalog':
        return <CatalogScreen {...commonProps} />;
      case 'Detail':
        return <DetailScreen {...commonProps} />;
      case 'Quote':
        return <QuoteScreen {...commonProps} />;
      default:
        return <HomeScreen {...commonProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="w-full max-w-md h-screen bg-slate-50 shadow-2xl overflow-hidden relative">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;