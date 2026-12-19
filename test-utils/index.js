// Outils partagés par les tests (ce dossier n'est pas dans __tests__,
// sinon Jest le prendrait pour un fichier de test).
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import user from '../reducers/user';

// Affiche un composant entouré d'un vrai store Redux, comme dans _app.js.
// On n'utilise pas redux-persist : chaque test repart d'un store neuf.
// Le store est renvoyé pour pouvoir vérifier son contenu après une action.
export function renderWithStore(ui) {
  const store = configureStore({ reducer: { user } });
  return { store, ...render(<Provider store={store}>{ui}</Provider>) };
}

// Remplace fetch par une fausse version qui renvoie `data`,
// comme si le backend avait répondu ce JSON. Le vrai serveur n'est jamais appelé.
export function mockFetchResponse(data) {
  global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve(data) }));
}
