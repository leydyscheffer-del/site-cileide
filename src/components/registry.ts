import Hero from "./sections/Hero.astro";
import Sobre from "./sections/Sobre.astro";
import Servicos from "./sections/Servicos.astro";
import Faq from "./sections/Faq.astro";
import Contato from "./sections/Contato.astro";
import Formacao from "./sections/Formacao.astro";
import HeroEditorial from "./sections/editorial/HeroEditorial.astro";
import DemandasEditorial from "./sections/editorial/DemandasEditorial.astro";
import ServicosEditorial from "./sections/editorial/ServicosEditorial.astro";
import SobreEditorial from "./sections/editorial/SobreEditorial.astro";
import ModalidadesEditorial from "./sections/editorial/ModalidadesEditorial.astro";
import FaqEditorial from "./sections/editorial/FaqEditorial.astro";
import ContatoEditorial from "./sections/editorial/ContatoEditorial.astro";

// Seções compartilhadas padrão
export const secoesCompartilhadas: Record<string, any> = {
  hero: Hero,
  sobre: Sobre,
  servicos: Servicos,
  faq: Faq,
  contato: Contato,
  formacao: Formacao,
  demandas: DemandasEditorial,
  modalidades: ModalidadesEditorial,
};

// Variantes específicas registradas por coleção
export const variantesColecoes: Record<string, Record<string, any>> = {
  editorial: {
    hero: HeroEditorial,
    demandas: DemandasEditorial,
    servicos: ServicosEditorial,
    sobre: SobreEditorial,
    modalidades: ModalidadesEditorial,
    faq: FaqEditorial,
    contato: ContatoEditorial,
  },
};

/**
 * Resolve o componente Astro apropriado com base na coleção e no tipo de seção.
 * Se a coleção tiver um componente especializado, utiliza-o. Caso contrário, recorre ao compartilhado.
 */
export function obterComponenteSecao(colecao: string, tipo: string): any {
  return variantesColecoes[colecao]?.[tipo] ?? secoesCompartilhadas[tipo] ?? null;
}
