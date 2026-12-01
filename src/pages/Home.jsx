import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-20 text-center">

      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-normal">
        Bem-vindo à TechStore!
      </h1>

      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        Encontre os melhores produtos de tecnologia em um só lugar.
      </p>

      <Link
        to="/listagem"
        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Ver produtos
      </Link>

    </section>
  )
}

export default Home