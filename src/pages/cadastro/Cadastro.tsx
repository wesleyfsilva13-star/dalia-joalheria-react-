import { useState } from 'react';
// import { Link } from 'react-router-dom';
import './Cadastro.css';

export default function CadastroProdutos() {
    const [nome, setNome] = useState('');
    const [categoria, setCategoria] = useState('aneis');
    const [preco, setPreco] = useState('');
    const [estoque, setEstoque] = useState('');
    const [material, setMaterial] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagemUrl, setImagemUrl] = useState('');
    const [destaque, setDestaque] = useState(false);

    const [produtosCadastrados, setProdutosCadastrados] = useState([]);

    function handleSubmit(event) {
        event.preventDefault();

        const novoProduto = {
            id: Date.now(),
            nome,
            categoria,
            preco: parseFloat(preco),
            estoque: parseInt(estoque, 10),
            material,
            descricao,
            imagemUrl,
            destaque,
            ativo: true, // Todo produto começa ativo na loja
        };

        setProdutosCadastrados([novoProduto, ...produtosCadastrados]);

        setNome('');
        setCategoria('aneis');
        setPreco('');
        setEstoque('');
        setMaterial('');
        setDescricao('');
        setImagemUrl('');
        setDestaque(false);

        alert('Joia cadastrada com sucesso!');
    }

    // Alterna o status entre Ativo e Inativo
    function alternarStatus(id) {
        setProdutosCadastrados(
            produtosCadastrados.map((item) =>
                item.id === id ? { ...item, ativo: !item.ativo } : item
            )
        );
    }

    // Remove o produto da lista
    function excluirProduto(id, nomeProduto) {
        const confirmar = window.confirm(`Deseja realmente excluir "${nomeProduto}"?`);
        if (confirmar) {
            setProdutosCadastrados(produtosCadastrados.filter((item) => item.id !== id));
        }
    }

    return (
        <>
            {/* Cabeçalho Superior Azul Marinho */}
            <header className="top-banner">
                <div className="banner-content">
                    <div className="brand">
                        <span className="brand-name">Dália</span>
                        <span className="brand-sub">J O A L H E R I A S</span>
                    </div>
                </div>
            </header>

            {/* Área Principal com o Formulário de Cadastro */}
            <main className="main-container">
                <div className="login-card" style={{ maxWidth: '640px' }}>
                    <div className="card-header">
                        <h2>
                            <strong>Cadastrar</strong> novo produto
                        </h2>
                        <div className="gold-divider" />
                    </div>
                    <p className="card-description">
                        Preencha os detalhes da peça abaixo para publicá-la na loja.
                    </p>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="nome">Nome da joia</label>
                            <input
                                type="text"
                                id="nome"
                                placeholder="Ex: Anel Solitário Ouro 18k"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="categoria">Categoria</label>
                            <select
                                id="categoria"
                                value={categoria}
                                onChange={(e) => setCategoria(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }}
                            >
                                <option value="aneis">Anéis</option>
                                <option value="colares">Colares</option>
                                <option value="brincos">Brincos</option>
                                <option value="pulseiras">Pulseiras</option>
                                <option value="aliancas">Alianças</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="preco">Preço (R$)</label>
                            <input
                                type="number"
                                id="preco"
                                step="0.01"
                                min={0}
                                placeholder="0,00"
                                value={preco}
                                onChange={(e) => setPreco(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="estoque">Quantidade em estoque</label>
                            <input
                                type="number"
                                id="estoque"
                                min={0}
                                placeholder="Ex: 10"
                                value={estoque}
                                onChange={(e) => setEstoque(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="imagemUrl">Link da foto do produto</label>
                            <input
                                type="url"
                                id="imagemUrl"
                                placeholder="https://..."
                                value={imagemUrl}
                                onChange={(e) => setImagemUrl(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="descricao">Descrição detalhada</label>
                            <textarea
                                id="descricao"
                                rows={3}
                                placeholder="Detalhes de peso, pedras, medidas e acabamento..."
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontFamily: 'inherit' }}
                            />
                        </div>

                        <div className="form-options">
                            <label className="checkbox-container">
                                <input
                                    type="checkbox"
                                    checked={destaque}
                                    onChange={(e) => setDestaque(e.target.checked)}
                                />
                                <span className="checkmark" />
                                Exibir na vitrine de destaques da loja
                            </label>
                        </div>

                        <button type="submit" className="btn-submit">
                            Salvar produto no catálogo
                        </button>
                    </form>

                    {/* Lista de produtos cadastrados com ícones de Ativar/Desativar e Lixeira */}
                    {produtosCadastrados.length > 0 && (
                        <div style={{ marginTop: '32px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                            <h3 style={{ marginBottom: '12px', fontSize: '1rem' }}>
                                Cadastrados agora ({produtosCadastrados.length})
                            </h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {produtosCadastrados.map((item) => (
                                    <li
                                        key={item.id}
                                        style={{
                                            padding: '12px 10px',
                                            borderBottom: '1px solid #f0f0f0',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: '12px',
                                            opacity: item.ativo ? 1 : 0.5,
                                            transition: 'opacity 0.2s',
                                        }}
                                    >
                                        {/* Informações do Produto */}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <strong>{item.nome}</strong>
                                                <span
                                                    style={{
                                                        fontSize: '0.75rem',
                                                        padding: '2px 8px',
                                                        borderRadius: '12px',
                                                        backgroundColor: item.ativo ? '#e6f4ea' : '#f1f3f4',
                                                        color: item.ativo ? '#137333' : '#5f6368',
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    {item.ativo ? 'Ativo' : 'Inativo'}
                                                </span>
                                            </div>
                                            <small style={{ color: '#666' }}>
                                                {item.categoria} • {item.estoque} un. • R$ {item.preco.toFixed(2)}
                                            </small>
                                        </div>

                                        {/* Botões de Ação (Ativar/Desativar e Excluir) */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {/* Botão Ativar / Desativar (Ícone de Olho) */}
                                            <button
                                                type="button"
                                                onClick={() => alternarStatus(item.id)}
                                                title={item.ativo ? 'Desativar produto' : 'Ativar produto'}
                                                style={{
                                                    background: 'none',
                                                    border: '1px solid #ddd',
                                                    borderRadius: '6px',
                                                    padding: '6px 8px',
                                                    cursor: 'pointer',
                                                    color: item.ativo ? '#1a365d' : '#888',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                {item.ativo ? (
                                                    /* Ícone Olho Aberto (Ativo) */
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                        <circle cx="12" cy="12" r="3" />
                                                    </svg>
                                                ) : (
                                                    /* Ícone Olho Cortado (Desativado) */
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                                        <line x1="1" y1="1" x2="23" y2="23" />
                                                    </svg>
                                                )}
                                            </button>

                                            {/* Botão Lixeira (Excluir) */}
                                            <button
                                                type="button"
                                                onClick={() => excluirProduto(item.id, item.nome)}
                                                title="Excluir produto"
                                                style={{
                                                    background: 'none',
                                                    border: '1px solid #f5c2c7',
                                                    borderRadius: '6px',
                                                    padding: '6px 8px',
                                                    cursor: 'pointer',
                                                    color: '#dc3545',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                    <line x1="10" y1="11" x2="10" y2="17" />
                                                    <line x1="14" y1="11" x2="14" y2="17" />
                                                </svg>
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Rodapé */}
                    <div className="card-footer">
                        {/* Troque por <Link to="/login"> ou <Link to="/"> quando configurar o router */}
                        <a href="#" className="back-link">
                            Sair do painel administrativo
                        </a>
                    </div>
                </div>
            </main>
        </>
    );
}