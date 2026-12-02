/** Livro retornado pela PotterAPI (GET /en/books). */
export interface Livro {
  number: number;
  title: string;
  originalTitle: string;
  releaseDate: string; // data textual, ex.: "Jun 26, 1997"
  description: string;
  pages: number;
  cover: string;       // URL da capa
  index: number;
}
