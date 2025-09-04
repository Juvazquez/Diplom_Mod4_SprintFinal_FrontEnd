import CountriesSouthAmericanList from "./CountriesSouthAmericanList";
import SearchCountryForm from "./SearchCountryForm";
import CountryDisplay from "./CountryDisplay";

function Home() {
  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-gray-900">
      {/* Título principal */}
      <h1 className="text-4xl font-bold mb-4 text-green-800">
        Bienvenido a ViajePlus
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Consultá información en tiempo real de tus países favoritos del mundo.
      </p>

      {/* Tarjetas de info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 w-full max-w-5xl">
        <div className="bg-green-50 p-6 rounded-lg shadow text-center border border-green-100">
          <h2 className="text-xl font-semibold mb-2 text-green-700">
            🌍 Información General
          </h2>
          <p className="text-gray-600 text-sm">
            Obtené datos clave sobre población, capital, idioma y más.
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg shadow text-center border border-green-100">
          <h2 className="text-xl font-semibold mb-2 text-green-700">
            🔎 Buscá Países
          </h2>
          <p className="text-gray-600 text-sm">
            Ingresá el nombre de cualquier país y descubrí sus datos al instante.
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg shadow text-center border border-green-100">
          <h2 className="text-xl font-semibold mb-2 text-green-700">
            ❤️ Favoritos
          </h2>
          <p className="text-gray-600 text-sm">
            Guardá tus países preferidos para acceder rápido a su información.
          </p>
        </div>
      </div>

      {/* Buscador + resultados */}
      <div className="w-full max-w-3xl mb-12">
        <SearchCountryForm />
        <CountryDisplay />
      </div>

      {/* Lista de países */}
      <h2 className="text-2xl font-bold mt-12 mb-4 text-green-800">
        🌎 Países de Sudamérica
      </h2>
      <CountriesSouthAmericanList />
    </section>
  );
}

export default Home;
