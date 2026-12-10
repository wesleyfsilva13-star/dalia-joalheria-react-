import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css'; // ⚠️ Se o seu arquivo se chamar Cadastro.css, altere aqui para './Cadastro.css'

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [manterConectado, setManterConectado] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setErro('');

    if (!email.trim() || !senha.trim()) {
      setErro('Preencha o e-mail e a senha para continuar.');
      return;
    }

   
    navigate('/cadastro');
  }

  return (
    <div className="login-page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Cabeçalho Superior Azul Marinho */}
      <header className="top-banner">
        <div className="banner-content">
          <div className="brand">
            <span className="brand-name">Dália</span>
            <span className="brand-sub">J O A L H E R I A S</span>
          </div>
        </div>
      </header>

      {/* Área Principal com o Cartão de Login */}
      <main className="main-container" style={{ flex: 1 }}>
        <div className="login-card">
          <div className="card-header">
            <h2>
              <strong>Acesso</strong> do administrador
            </h2>
            <div className="gold-divider" />
          </div>

          <p className="card-description">
            Entre com seu e-mail e sua senha para abrir o painel.
          </p>

          {erro && (
            <p style={{ color: '#b91c1c', backgroundColor: '#fef2f2', padding: '10px', borderRadius: '6px', fontSize: '0.875rem', marginBottom: '16px' }}>
              {erro}
            </p>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            {/* Campo E-mail */}
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="voce@dalia.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Campo Senha */}
            <div className="form-group">
              <label htmlFor="senha">Senha</label>
              <div className="password-wrapper">
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  id="senha"
                  name="senha"
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                >
                  {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            {/* Opções: Manter conectado / Esqueci a senha */}
            <div className="form-options">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  name="manter_conectado"
                  checked={manterConectado}
                  onChange={(e) => setManterConectado(e.target.checked)}
                />
                <span className="checkmark" />
                Manter conectado
              </label>
              <Link to="/esqueci-senha" className="forgot-link">
                Esqueci a senha
              </Link>
            </div>

            {/* Botão Principal */}
            <button type="submit" className="btn-submit">
              Entrar no painel
            </button>
          </form>

          {/* Link de Rodapé do Cartão */}
          <div className="card-footer">
            <Link to="/" className="back-link">
              Voltar para a loja
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}