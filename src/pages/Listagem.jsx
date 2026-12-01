import { Link } from 'react-router-dom'

function Listagem() {
  const produtos = [
    { id: 1, nome: 'Notebook', preco: 'R$ 3.500,00' },
    { id: 2, nome: 'Smartphone', preco: 'R$ 2.000,00' },
    { id: 3, nome: 'Headset', preco: 'R$ 350,00' },
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Nossa Listagem de Produtos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-bold mb-3">
              {produto.nome}
            </h2>

            <p className="text-blue-600 font-semibold mb-5">
              {produto.preco}
            </p>

            <Link
              to={`/item/${produto.id}`}
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Ver detalhes
            </Link>
          </div>
        ))}

      </div>
    </section>
  )
}

export default Listagem