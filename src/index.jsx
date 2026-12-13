import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router';
import AppState from './app/reducers';
import Main from './app/Main';

createRoot(document.getElementById('root')).render(
  <Provider store={AppState}>
    <Router>
      <Main />
    </Router>
  </Provider>
);
