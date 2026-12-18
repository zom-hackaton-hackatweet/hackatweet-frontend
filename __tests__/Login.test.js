// Tests de la page de login : ouverture et fermeture des modales SignUp / SignIn.
// On ne teste pas ici les formulaires eux-mêmes (voir SignIn.test.js et SignUp.test.js).
import { screen, fireEvent } from '@testing-library/react';
import Login from '../components/Login';
import { renderWithStore } from '../test-utils';

// SignIn et SignUp utilisent useRouter : il faut un faux router même si on ne s'en sert pas
jest.mock('next/router', () => ({ useRouter: () => ({ push: jest.fn() }) }));

describe('Login', () => {
  // Avant chaque test, on affiche une page Login neuve (aucune modale ouverte)
  beforeEach(() => renderWithStore(<Login />));

  // Au départ, pas de modale : le bouton ✕ (aria-label "Close") n'existe pas.
  // queryBy... renvoie null au lieu de planter quand l'élément est absent.
  it('shows no modal at first', () => {
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  // Le bouton "Sign up" ouvre la modale d'inscription
  it('opens the SignUp modal', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(screen.getByText('Create your Hackatweet account')).toBeInTheDocument();
  });

  // Le bouton "Sign In" ouvre la modale de connexion
  it('opens the SignIn modal', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByText('Connect to Hackatweet')).toBeInTheDocument();
  });

  // Le bouton ✕ ferme la modale
  it('closes the modal with the ✕ button', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByText('Connect to Hackatweet')).not.toBeInTheDocument();
  });

  // La touche Échap ferme la modale (le useEffect avec keydown dans Login.js)
  it('closes the modal with Escape', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByText('Connect to Hackatweet')).not.toBeInTheDocument();
  });

  // Un clic dans la modale ne doit pas la fermer (le stopPropagation dans Login.js)
  it('does not close the modal when clicking inside it', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    fireEvent.click(screen.getByText('Connect to Hackatweet'));
    expect(screen.getByText('Connect to Hackatweet')).toBeInTheDocument();
  });
});
