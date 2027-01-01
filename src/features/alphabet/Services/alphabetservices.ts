
import type {
    AlphabetData,
    AlphabetLanguagesResponse,
  } from "../types/alphabettypes";
  
  // Change this URL if you are testing on a physical tablet.
  // Use your computer's local IP address instead of 127.0.0.1.
  const API_BASE_URL = "http://127.0.0.1:8000";
  
  /**
   * Fetch all language codes that have alphabet data.
   */
  export const getAvailableAlphabets = async (): Promise<string[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/univ-alphabet/`);
  
      if (!response.ok) {
        throw new Error(
          `Unable to fetch available alphabets. Status: ${response.status}`
        );
      }
  
      const data: AlphabetLanguagesResponse = await response.json();
  
      return data.languages;
    } catch (error) {
      console.error("Get available alphabets error:", error);
      throw error;
    }
  };
  
  /**
   * Fetch alphabet data for the selected language.
   * Examples: en, ko, ja
   */
  export const getAlphabet = async (
    languageCode: string
  ): Promise<AlphabetData> => {
    const code = languageCode.trim().toLowerCase();
  
    if (!code) {
      throw new Error("Language code is required.");
    }
  
    try {
      const response = await fetch(
        `${API_BASE_URL}/univ-alphabet/${encodeURIComponent(code)}`
      );
  
      if (response.status === 404) {
        throw new Error(
          `Alphabet data for "${code}" is not available yet.`
        );
      }
  
      if (!response.ok) {
        throw new Error(
          `Failed to fetch alphabet. Status: ${response.status}`
        );
      }
  
      const data: AlphabetData = await response.json();
  
      if (!Array.isArray(data.letters)) {
        throw new Error("Invalid alphabet data received from server.");
      }
  
      return data;
    } catch (error) {
      console.error("Get alphabet error:", error);
      throw error;
    }
  };
  