
export interface AlphabetLetter {
    symbol: string;
    name: string;
    pronunciation: string;
    example?: string;
    example_translation?: string;
    speak_text?: string;
  }
  
  export interface AlphabetData {
    language_code: string;
    language_name: string;
    title?: string;
    script_name?: string;
    letters: AlphabetLetter[];
  }
  
  export interface AlphabetLanguagesResponse {
    languages: string[];
  }
  