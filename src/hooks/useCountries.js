import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  getPaises,
  getPaisPorNombre,
  createPais,
  updatePais,
  deletePais,
} from "../api/apiPais";

const useCountries = () => {
  const [countryData, setCountryData] = useState(null);
  const [countriesData, setCountriesData] = useState([]);
  const [featuredCountriesData, setFeaturedCountriesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("countryFavorites")) || [];
  });
  const [isOpenModalFavorites, setIsOpenModalFavorites] = useState(false);

  // Guardar favoritos en localStorage
  useEffect(() => {
    localStorage.setItem("countryFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Obtener datos de un país
  const getCountry = async (countryName) => {
    setCountryData(null);
    setError(null);
    setLoading(true);
    try {
      const { data } = await getPaisPorNombre(countryName);
      setCountryData(data);
      toast.success(`País encontrado: ${data.nombreComun}`, { autoClose: 3000 });
    } catch (err) {
      setError(err.message);
      toast.error("No se pudo obtener el país");
    } finally {
      setLoading(false);
    }
  };

  // Obtener todos los países
  const getSouthAmericanCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getPaises();
      setCountriesData(data);
    } catch (err) {
      setError("Error al obtener los países de Sudamérica");
      toast.error("No se pudieron cargar los países de Sudamérica");
    } finally {
      setLoading(false);
    }
  };

  // CRUD
  const addCountry = async (payload) => {
    setLoading(true);
    try {
      const { data } = await createPais(payload);
      setCountriesData((prev) => [...prev, data]);
    } catch (error) {
      console.error("Error adding country:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateCountry = async (id, updatedData) => {
    setLoading(true);
    try {
      const { data } = await updatePais(id, updatedData);
      setCountriesData((prev) =>
        prev.map((country) => (country._id === id ? data : country))
      );
    } catch (error) {
      console.error("Error updating country:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCountry = async (id) => {
    setLoading(true);
    try {
      await deletePais(id);
      setCountriesData((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.error("Error deleting country:", error);
    } finally {
      setLoading(false);
    }
  };

  // Favoritos
  const toggleFavorite = (country) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.cca3 === country.cca3);
      const updated = exists
        ? prev.filter((fav) => fav.cca3 !== country.cca3)
        : [...prev, country];

      toast[exists ? "info" : "success"](
        exists
          ? `${country.name.common} eliminado de favoritos`
          : `${country.name.common} agregado a favoritos`
      );

      return updated;
    });
  };

  return {
    countryData,
    countriesData,
    featuredCountriesData,
    loading,
    error,
    getCountry,
    getSouthAmericanCountries,
    addCountry,
    updateCountry,
    deleteCountry,
    favorites,
    toggleFavorite,
    removeAllFromFavorites: () => setFavorites([]),
    removeFromFavorites: (id) =>
      setFavorites((prev) => prev.filter((fav) => fav.cca3 !== id)),
    isOpenModalFavorites,
    handleOpenModalFavorites: () => setIsOpenModalFavorites(true),
    handleCloseFavorites: () => setIsOpenModalFavorites(false),
    isFavorite: (country) => favorites.some((fav) => fav.cca3 === country.cca3),
  };
};

export default useCountries;
