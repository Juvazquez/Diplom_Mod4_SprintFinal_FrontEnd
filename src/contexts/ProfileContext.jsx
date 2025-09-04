import React, { useEffect, useState, createContext, useContext } from "react";
import {
  getProfiles,
  createProfile,
  updateProfile as apiUpdateProfile,
  deleteProfile as apiDeleteProfile,
} from "../api/apiProfile";

const ProfileContext = createContext();

export const useProfileContext = () => useContext(ProfileContext);

export const ProfileProvider = ({ children }) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  // GET perfiles
  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const { data } = await getProfiles();
      const validProfiles = data.filter((p) => p.name && p._id);
      setProfiles(validProfiles);
    } catch (error) {
      console.error("Error fetching profiles:", error);
    } finally {
      setLoading(false);
    }
  };

  // POST crear perfil
  const addProfile = async (profile) => {
    setLoading(true);
    try {
      const { data } = await createProfile(profile);
      setProfiles((prev) => [...prev, data]);
    } catch (error) {
      console.error("Error adding profile:", error);
    } finally {
      setLoading(false);
    }
  };
  // PUT actualizar perfil
  const updateProfile = async (id, updatedProfile) => {
    setLoading(true);
    try {
      const { data } = await apiUpdateProfile(id, updatedProfile);
      setProfiles(
        (prev) => prev.map((profile) => (profile._id === id ? data : profile)) // 👈 cambio
      );
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setLoading(false);
    }
  };

  // DELETE eliminar perfil
  const deleteProfile = async (id) => {
    setLoading(true);
    try {
      await apiDeleteProfile(id);
      setProfiles((prev) => prev.filter((profile) => profile._id !== id)); // 👈 cambio
    } catch (error) {
      console.error("Error deleting profile:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <ProfileContext.Provider
      value={{
        profiles,
        loading,
        fetchProfiles,
        addProfile,
        updateProfile,
        deleteProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};
