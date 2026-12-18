// Tests du reducer user : on appelle directement le reducer avec une action
// et on regarde l'état qu'il renvoie. Pas besoin d'afficher de composant.
import reducer, { login, logout } from '../reducers/user';

describe('user reducer', () => {
  // État de départ : on envoie une action inconnue, le reducer renvoie son initialState
  const initial = reducer(undefined, { type: '@@INIT' });

  // Au lancement de l'appli, personne n'est connecté
  it('starts logged out', () => {
    expect(initial.value.token).toBeNull();
    expect(initial.value.username).toBeNull();
  });

  // L'action login doit enregistrer les 3 infos reçues du backend
  it('login stores token, username and firstname', () => {
    const state = reducer(initial, login({ token: 'abc', username: 'jdoe', firstname: 'John' }));
    // toMatchObject : vérifie seulement ces clés (hashtagId etc. sont ignorés)
    expect(state.value).toMatchObject({ token: 'abc', username: 'jdoe', firstname: 'John' });
  });

  // L'action logout doit tout remettre à zéro, y compris le hashtag sélectionné
  it('logout clears the user', () => {
    const logged = reducer(initial, login({ token: 'abc', username: 'jdoe', firstname: 'John' }));
    const state = reducer(logged, logout());
    expect(state.value).toMatchObject({ token: null, username: null, firstname: null, hashtagId: '' });
  });
});
