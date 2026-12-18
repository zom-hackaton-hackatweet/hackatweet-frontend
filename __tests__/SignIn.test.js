// Tests du formulaire de connexion (SignIn).
// On simule ce que fait l'utilisateur (taper, cliquer) puis on vérifie
// ce qui s'affiche, ce qui est envoyé au backend et ce qui est rangé dans Redux.
import { screen, fireEvent, waitFor } from '@testing-library/react';
import SignIn from '../components/SignIn';
import { renderWithStore, mockFetchResponse } from '../test-utils';

// Faux router Next : on ne change pas vraiment de page,
// on vérifie seulement que router.push('/home') a été appelé.
// (le nom doit commencer par "mock" pour être utilisable dans jest.mock)
const mockPush = jest.fn();
jest.mock('next/router', () => ({ useRouter: () => ({ push: mockPush }) }));

// Remplit les champs comme le ferait l'utilisateur
const fill = (username, password) => {
  fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: username } });
  fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: password } });
};
// Clique sur le bouton "Sign in" (ce qui déclenche le onSubmit du formulaire)
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

describe('SignIn', () => {
  let closeModal;
  // Avant chaque test : une nouvelle fausse fonction closeModal
  // et on remet à zéro le compteur d'appels de router.push
  beforeEach(() => {
    closeModal = jest.fn();
    mockPush.mockClear();
  });

  // Champs vides : message d'erreur, et surtout aucune requête envoyée au backend
  it('shows an error and does not call the backend when fields are empty', () => {
    global.fetch = jest.fn();
    renderWithStore(<SignIn closeModal={closeModal} />);
    submit();
    expect(screen.getByText('Please fill in all fields')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  // Cas normal : le backend répond result: true
  it('logs the user in and redirects to /home on success', async () => {
    mockFetchResponse({ result: true, token: 'abc', firstname: 'John' });
    const { store } = renderWithStore(<SignIn closeModal={closeModal} />);
    fill('jdoe', 'secret');
    submit();

    // fetch est asynchrone : waitFor attend que la redirection ait lieu
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/home'));
    // La bonne route a été appelée, en POST, avec username et password
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/users/signin'),
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ username: 'jdoe', password: 'secret' }) }),
    );
    // L'utilisateur est bien enregistré dans Redux
    expect(store.getState().user.value).toMatchObject({ token: 'abc', username: 'jdoe', firstname: 'John' });
    // La modale a été fermée
    expect(closeModal).toHaveBeenCalled();
  });

  // Mauvais identifiants : le message du backend s'affiche, on reste déconnecté et sur la page
  it('displays the backend error when credentials are wrong', async () => {
    mockFetchResponse({ result: false, error: 'User not found or wrong password' });
    const { store } = renderWithStore(<SignIn closeModal={closeModal} />);
    fill('jdoe', 'bad');
    submit();

    // findByText attend que le texte apparaisse (contrairement à getByText)
    expect(await screen.findByText('User not found or wrong password')).toBeInTheDocument();
    expect(store.getState().user.value.token).toBeNull();
    expect(mockPush).not.toHaveBeenCalled();
  });

  // Backend éteint ou réseau coupé : fetch échoue, on passe dans le .catch()
  it('displays "Server unreachable" when fetch fails', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('network')));
    renderWithStore(<SignIn closeModal={closeModal} />);
    fill('jdoe', 'secret');
    submit();
    expect(await screen.findByText('Server unreachable')).toBeInTheDocument();
  });
});
