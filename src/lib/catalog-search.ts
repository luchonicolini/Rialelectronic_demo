import Fuse, { type Expression, type IFuseOptions } from "fuse.js";
import type { Product } from "@/data/mock-catalog";

interface IndexedProduct {
  product: Product;
  name: string;
  brand: string;
  category: string;
  subtitleSpecs: string;
  specs: string;
  keywords: string;
}

const CATEGORY_SYNONYMS: Record<string, string> = {
  celulares: "celular telefono smartphone movil",
  notebooks: "notebook laptop computadora portatil pc",
  consolas: "consola videojuegos gaming",
  tablets: "tablet pad",
  "smart-tv": "tv tele televisor pantalla smarttv",
  audio: "parlante altavoz auriculares sonido bluetooth",
};

const MODEL_ALIASES: Array<[RegExp, string]> = [
  [/\biphone\b/i, "ifon aifon"],
  [/\b(?:playstation|ps5)\b/i, "play plei playstation ps5"],
  [/\bmacbook\b/i, "macbuk mac"],
  [/\bairpods\b/i, "airpod auriculares"],
  [/\bswitch\b/i, "swich nintendo"],
  [/\bdualsense\b/i, "joystick control mando"],
];

const SEARCH_FIELD_NAMES = [
  "name",
  "brand",
  "category",
  "subtitleSpecs",
  "keywords",
  "specs",
] as const;

const FUSE_OPTIONS: IFuseOptions<IndexedProduct> = {
  includeScore: true,
  ignoreLocation: true,
  useExtendedSearch: true,
  threshold: 0.3,
  minMatchCharLength: 2,
  keys: [
    { name: "name", weight: 0.42 },
    { name: "brand", weight: 0.22 },
    { name: "keywords", weight: 0.16 },
    { name: "category", weight: 0.1 },
    { name: "subtitleSpecs", weight: 0.06 },
    { name: "specs", weight: 0.04 },
  ],
};

/**
 * Normaliza texto para búsqueda: remueve tildes, pasa a minúsculas
 * y unifica unidades de almacenamiento (ej. "512 GB" -> "512gb").
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(\d+)\s+(gb|tb)\b/g, "$1$2")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildKeywords(product: Product): string {
  const parts: string[] = [];
  const categorySynonyms = CATEGORY_SYNONYMS[product.categorySlug];
  if (categorySynonyms) {
    parts.push(categorySynonyms);
  }

  const rawText = `${product.name} ${product.brand} ${product.subtitleSpecs ?? ""}`;
  for (const [pattern, aliases] of MODEL_ALIASES) {
    if (pattern.test(rawText)) {
      parts.push(aliases);
    }
  }

  return normalizeSearchText(parts.join(" "));
}

function toIndexedProduct(product: Product): IndexedProduct {
  return {
    product,
    name: normalizeSearchText(product.name),
    brand: normalizeSearchText(product.brand),
    category: normalizeSearchText(product.category),
    subtitleSpecs: normalizeSearchText(product.subtitleSpecs ?? ""),
    specs: normalizeSearchText((product.specs ?? []).join(" ")),
    keywords: buildKeywords(product),
  };
}

/**
 * Formatea un token para búsqueda extendida de Fuse.js:
 * - Tokens cortos (<= 3 chars, ej. "ps5", "jbl", "17", "5") usan coincidencia
 *   exacta de subcadena ('token) para evitar falsos positivos.
 * - Tokens de 4+ caracteres usan búsqueda fuzzy con tolerancia a errores.
 */
function toFuseToken(token: string): string {
  return token.length <= 3 ? `'${token}` : token;
}

export interface CatalogSearcher {
  search: (query: string) => Product[];
}

/**
 * Crea un buscador fuzzy con Fuse.js desacoplado de la fuente de datos
 * (funciona igual con catálogo mock o con resultados traídos de Supabase).
 */
export function createCatalogSearcher(
  products: readonly Product[]
): CatalogSearcher {
  const indexed = products.map(toIndexedProduct);
  const fuse = new Fuse(indexed, FUSE_OPTIONS);

  return {
    search(rawQuery: string): Product[] {
      const normalizedQuery = normalizeSearchText(rawQuery);
      if (!normalizedQuery) {
        return [...products];
      }

      const tokens = normalizedQuery.split(" ").filter(Boolean);

      if (tokens.length === 1) {
        return fuse
          .search(toFuseToken(tokens[0]))
          .map((result) => result.item.product);
      }

      // En búsquedas de varias palabras, cada término debe coincidir
      // en al menos un campo (con tolerancia a errores en palabras de 4+ letras).
      const expression: Expression = {
        $and: tokens.map((token) => ({
          $or: SEARCH_FIELD_NAMES.map((field) => ({
            [field]: toFuseToken(token),
          })),
        })),
      };

      const tokenResults = fuse.search(expression);
      if (tokenResults.length > 0) {
        return tokenResults.map((result) => result.item.product);
      }

      // Fallback a búsqueda completa si el usuario escribió una frase muy distorsionada
      return fuse.search(normalizedQuery).map((result) => result.item.product);
    },
  };
}
