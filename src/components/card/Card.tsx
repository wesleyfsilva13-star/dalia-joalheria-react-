import './Card.css'

type CardProps = {
    imagem: string;
    nome: string;
    precoPorKg: number;
};

export default function Card({
    imagem,
    nome,
    precoPorKg,
}: CardProps) {
    const preco = precoPorKg.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    return (
        <article className="produto">
            <img src={imagem} alt={nome} />
            <h3>{nome}</h3>
            <hr />
            <p>{preco}</p>
        </article>
    )


}

