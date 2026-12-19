// Tests du formulaire d'inscription (SignUp).
// Même principe que SignIn.test.js : on simule l'utilisateur et un faux backend.
import { screen, fireEvent, waitFor } from '@testing-library/react';
import SignUp from '../components/SignUp';
import { renderWithStore, mockFetchResponse } from '../test-utils';

// Faux router Next : on vérifie seulement que router.push('/home') a été appelé
const mockPush = jest.fn();
jest.mock('next/router', () => ({ useRouter: () => ({ push: mockPush }) }));

// Remplit les 3 champs du formulaire
const fill = (firstname, username, password) => {
  fireEvent.change(screen.getByPlaceholderText('Firstname'), { target: { value: firstname } });
  fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: username } });
  fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: password } });
};
// Clique sur le bouton "Sign up"
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

describe('SignUp', () => {
  let closeModal;
  beforeEach(() => {
    closeModal = jest.fn();
    mockPush.mockClear();
  });

  // Le .trim() du composant doit refuser un prénom qui ne contient que des espaces
  it('refuses a firstname made only of spaces', () => {
    global.fetch = jest.fn();
    renderWithStore(<SignUp closeModal={closeModal} />);
    fill('   ', 'jdoe', 'secret');
    submit();
    expect(screen.getByText('Please fill in all fields')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  // Cas normal : compte créé, utilisateur connecté et redirigé
  it('creates the account, logs in and redirects to /home', async () => {
    mockFetchResponse({ result: true, token: 'abc', firstname: 'John' });
    const { store } = renderWithStore(<SignUp closeModal={closeModal} />);
    fill('John', 'jdoe', 'secret');
    submit();

    // On attend la redirection (fetch est asynchrone)
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/home'));
    // La bonne route a reçu les 3 champs en POST
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/users/signup'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ firstname: 'John', username: 'jdoe', password: 'secret' }),
      }),
    );
    // L'utilisateur est enregistré dans Redux et la modale est fermée
    expect(store.getState().user.value).toMatchObject({ token: 'abc', username: 'jdoe', firstname: 'John' });
    expect(closeModal).toHaveBeenCalled();
  });

  // Username déjà pris : le message du backend s'affiche et on n'est pas redirigé
  it('displays the backend error when the user already exists', async () => {
    mockFetchResponse({ result: false, error: 'User already exists' });
    renderWithStore(<SignUp closeModal={closeModal} />);
    fill('John', 'jdoe', 'secret');
    submit();
    expect(await screen.findByText('User already exists')).toBeInTheDocument();
    expect(mockPush).not.toHaveBeenCalled();
  });
});
