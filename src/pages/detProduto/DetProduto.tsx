import './Detproduto.css'
import colarsoldourado from '../../assets/img/produtos_colecao/colarsoldourado.png'


export default function Detproduto() {
    return (
        <main>
            <section className="secao_produto">
                <div className="container_produto header_container">
                    <div className="produto_imagem">
                        <img src={colarsoldourado} alt="produtos" />
                    </div>
                    <div className="txt_produtos">
                        <span className="categorias">Colares</span>
                        <h1>Colar Sol Dourado</h1>
                        <p>
                            Uma joia que representa a energia, a luz e a beleza do sol. O Colar
                            Sol Dourado possui uma corrente delicada com pequenos detalhes
                            esféricos e um pingente em formato de sol com acabamento dourado e
                            design sofisticado. Uma peça marcante e elegante, perfeita para
                            complementar diferentes estilos e iluminar qualquer ocasião.
                        </p>
                        <div className="encomendas">
                            <button>Encomende agora</button>
                            <span>R$ 200,00</span>
                        </div>
                    </div>
                </div>
                <div className="sessoes">
                    <nav className="voltar_sessao">
                        <a href="../home/index.html">Início &gt; </a>
                        <a href="../coleçao-dourado/index.html">Dourado Clássico &gt; </a>
                        <a href="#" className="link_atual">
                            Colar Sol Dourado
                        </a>
                    </nav>
                </div>
            </section>
        </main>

    )
}