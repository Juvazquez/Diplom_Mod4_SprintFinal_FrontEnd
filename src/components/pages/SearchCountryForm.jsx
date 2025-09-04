import { useState, useEffect } from "react";
import { useCountriesContext } from "../../contexts/CountriesContext";
import { Search } from "lucide-react";

function SearchCountryForm() {
  const [country, setCountry] = useState("");
  const { getCountry } = useCountriesContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country.trim()) {
      alert("Por favor, ingrese un país válido.");
      return;
    }
    getCountry(country);
  };

  useEffect(() => {
    getCountry("Argentina");
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center my-6"
    >
      <div className="relative w-full max-w-xl">
        {/* Input */}
        <input
          type="text"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Buscar país..."
          className="w-full p-3 pr-28 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
        />

        {/* Botón verde */}
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-5 rounded-full shadow-md flex items-center gap-2 transition"
        >
          <Search className="w-5 h-5" />
          Buscar
        </button>
      </div>
    </form>
  );
}

export default SearchCountryForm;
