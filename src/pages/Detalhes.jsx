import { useParams, Link } from 'react-router-dom'

function Detalhes() {
  const { id } = useParams()

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">

      <div className="bg-white rounded-xl shadow-md p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Detalhes do Produto
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          Você está visualizando o produto de ID:
        </p>

        <p className="text-3xl font-bold text-blue-600 mb-8">
          {id}
        </p>

        <Link
          to="/listagem"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Voltar para listagem
        </Link>

      </div>

    </section>
  )
}

export default Detalhes