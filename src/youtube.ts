// Serie de YouTube "Cómo ganan dinero realmente", del canal Economía Humor.
// Para añadir un vídeo: copia el código que va después de "watch?v=" (o de "youtu.be/") y añade una entrada a SERIE,
// la más nueva arriba. Ejemplo: https://www.youtube.com/watch?v=AbCdEfGhIjK -> id: 'AbCdEfGhIjK'.
export const CANAL = {
  nombre: 'Economía Humor',
  url: '', // enlace al canal, por ejemplo 'https://www.youtube.com/@...'
};

export interface VideoYoutube {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: string; // AAAA-MM-DD
}

export const SERIE: VideoYoutube[] = [];
