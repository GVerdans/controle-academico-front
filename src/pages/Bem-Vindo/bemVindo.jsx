import { useAuth } from '../../contexts/useAuth';
import BemVindoHeader from '../../components/BemVindoHeader/BemVindoHeader';
import ListCards from '../../components/Cards/ListCards';
import { appRoutes } from '../../routes/routeConfig';

export default function BemVindoPage() {
  const { user } = useAuth();
  const options = appRoutes.filter((route) => route.showCard);

  return (
    <>
      <header>
        <BemVindoHeader user={user} />
      </header>
      <section>
        <ListCards options={options} />
      </section>
    </>
  );
}
