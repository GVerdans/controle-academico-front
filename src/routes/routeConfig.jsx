import Home from '../pages/Home/Home';
import MateriasPage from '../pages/Lista-Materias/MateriasPage';
import BemVindoPage from '../pages/Bem-Vindo/bemVindo';
import CadastrarMateriaPage from '../pages/CriarMateria/CriarMateriaPage';
import CadastrarSeMateria from '../pages/Cadastrar-se-materia/Cadastrar-se-materia';
import ListaMinhasMaterias from '../pages/ListaMInhasMaterias/ListaMinhasMaterias';
import PrivateRoute from './PrivateRoutes';
import PublicRoutes from './PublicRoutes';

export const appRoutes = [
  {
    name: 'Home',
    path: '/',
    showCard: false,
    element: (
      <PublicRoutes>
        <Home />
      </PublicRoutes>
    ),
  },
  {
    name: 'Materias por Período',
    path: '/materias-page',
    showCard: true,
    element: (
      <PrivateRoute>
        <MateriasPage />
      </PrivateRoute>
    ),
  },
  {
    name: 'Bem-Vindo',
    path: '/bem-vindo',
    showCard: false,
    element: (
      <PrivateRoute>
        <BemVindoPage />,
      </PrivateRoute>
    ),
  },
  {
    name: 'Cadastrar Matéria',
    path: '/cadastrar-materia',
    showCard: true,
    element: (
      <PrivateRoute>
        <CadastrarMateriaPage />
      </PrivateRoute>
    ),
  },
  {
    name: 'Matricular-se em uma matéria',
    path: '/matricular-materia',
    showCard: true,
    element: (
      <PrivateRoute>
        <CadastrarSeMateria />
      </PrivateRoute>
    ),
  },
  {
    name: 'Minhas Matérias',
    path: '/minhas-materias',
    showCard: true,
    element: (
      <PrivateRoute>
        <ListaMinhasMaterias />
      </PrivateRoute>
    ),
  },
];
