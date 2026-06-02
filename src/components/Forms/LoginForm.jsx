import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService } from '../../services/authService';
import { CriarUsuarioService } from '../../services/authService';
import { useAuth } from '../../contexts/useAuth';
import { toast } from 'react-toastify';

export default function LoginForm() {
  const navigate = useNavigate();
  // Login
  const [user, setUser] = useState('');
  const [pswd, setPswd] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  // Register
  const [name, setName] = useState('');
  const [usernameReg, setUsernameReg] = useState('');
  const [passwordReg, setPasswordReg] = useState('');
  const [loadingReg, setLoadingReg] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();

    try {
      if (!name || !usernameReg || !passwordReg) {
        toast.info('Preencha todos os campos !');
        return;
      }
      setLoadingReg(true);
      await toast.promise(CriarUsuarioService(name, usernameReg, passwordReg), {
        pending: 'Criando Usuário ...',
        success: 'Usuário Criado !',
        error: 'Erro ao criar usuário !',
      });
      setLoadingReg(false);
    } catch (err) {
      console.log(err);
      setLoadingReg(false);
    }
    setUsernameReg('');
    setPasswordReg('');
    setName('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      await toast.promise(loginService(user, pswd), {
        pending: 'Entrando ...',
        success: 'Logado com Sucesso !',
        error: 'Credencias Inválidas',
      });

      login(user);
      navigate('/bem-vindo');
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center ">
      <div className="w-200 m-5 text-white border border-emerald-500">
        <div className="text-center font-bold py-5">
          <p>Bem vindo ao Sistema de Controle Academico !</p>
          <p>Controle suas notas de forma eficiente e prática !</p>
        </div>
      </div>

      <div className="flex w-300 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Login */}
        <div className="w-1/2 p-10 flex flex-col justify-center bg-gray-50">
          <h1 className="text-2xl font-bold mb-6 text-indigo-600">Entrar</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Usuário"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <input
              type="password"
              placeholder="Senha"
              value={pswd}
              onChange={(e) => setPswd(e.target.value)}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <button
              type="submit"
              disabled={loading}
              className={`bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition ${loading ? 'cursor-not-allowed' : 'cursor-pointer'}
              `}>
              {loading ? 'Entrando ...' : 'Entrar'}
            </button>
          </form>

          {/* Divider */}
          <div className="w-1px bg-gray-200"></div>
        </div>

        {/* Registro */}
        <div className="w-1/2 p-10 flex flex-col justify-center bg-gray-50">
          <h1 className="text-2xl font-bold mb-6 text-indigo-600">
            Criar Conta
          </h1>

          <form className="flex flex-col gap-4" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Nome"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Usuário"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={usernameReg}
              onChange={(e) => setUsernameReg(e.target.value)}
            />

            <input
              type="password"
              placeholder="Senha"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={passwordReg}
              onChange={(e) => setPasswordReg(e.target.value)}
            />

            <button
              type="submit"
              disabled={loadingReg}
              className={`bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition ${loadingReg ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
              {loadingReg ? 'Criando Usuário ...' : 'Criar Usuário'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
