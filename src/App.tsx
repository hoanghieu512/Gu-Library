import { lazy, Suspense } from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp, IonRouterOutlet, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { library, search, add, settings } from 'ionicons/icons';

import HomePage from './pages/HomePage';
import FolderPage from './pages/FolderPage';
import SearchPage from './pages/SearchPage';
import AddPage from './pages/AddPage';
import SettingsPage from './pages/SettingsPage';
import PrintPage from './pages/PrintPage';
import { useAndroidBackButton } from './nav/useAndroidBackButton';
import ShareReceiver from './import/ShareReceiver';
import CrashNotice from './components/CrashNotice';
import WhatsNewNotice from './components/WhatsNewNotice';
import { useSeasonTheme } from './season/seasonTheme';

// Lazy: react-pdf (pdf.js) is a heavy bundle + needs DOMMatrix (crashes in jsdom tests).
// Code-split so it's not imported when App is evaluated (keeps smoke test green).
const ViewerPage = lazy(() => import('./pages/ViewerPage'));

/* Ionic core + theming CSS được nạp ở main.tsx TRƯỚC theme/variables.css
   (để token override của ta thắng palette mặc định Ionic). */

setupIonicReact();

function BackButtonHandler() {
  useAndroidBackButton();
  return null;
}

function SeasonThemeHandler() {
  useSeasonTheme();
  return null;
}

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <BackButtonHandler />
        <SeasonThemeHandler />
        <CrashNotice />
        <WhatsNewNotice />
        <ShareReceiver />
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/home" component={HomePage} />
            <Route exact path="/folder/:uri" component={FolderPage} />
            <Route exact path="/viewer/:uri" render={() => (
              <Suspense fallback={<div className="ion-padding">Đang tải viewer…</div>}>
                <ViewerPage />
              </Suspense>
            )} />
            <Route exact path="/search" component={SearchPage} />
            <Route exact path="/add" component={AddPage} />
            <Route exact path="/settings" component={SettingsPage} />
            <Route exact path="/print" component={PrintPage} />
            <Route exact path="/"><Redirect to="/home" /></Route>
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="home" href="/home">
              <IonIcon icon={library} /><IonLabel>Trang chủ</IonLabel>
            </IonTabButton>
            <IonTabButton tab="search" href="/search">
              <IonIcon icon={search} /><IonLabel>Tìm</IonLabel>
            </IonTabButton>
            <IonTabButton tab="add" href="/add">
              <IonIcon icon={add} /><IonLabel>Thêm</IonLabel>
            </IonTabButton>
            <IonTabButton tab="settings" href="/settings">
              <IonIcon icon={settings} /><IonLabel>Cài đặt</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}
