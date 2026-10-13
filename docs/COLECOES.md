# Guia de Coleções e Paletas — Site de Bolso

Este guia orienta como criar e gerenciar coleções visuais, paletas de cores e seções modulares no Site de Bolso.

---

## 1. Como funciona a Arquitetura

O site separa **Conteúdo**, **Identidade Visual** e **Composição**:
- **Conteúdo:** Centralizado em `src/content/cliente.json`.
- **Configuração do Site:** Definida em `src/config/site.json`.
- **Identidade Visual (Paleta e Tipografia):** `src/styles/palettes/` e `src/config/typography.json`.
- **Catálogo de Seções:** `src/components/registry.ts`.
- **Página Principal:** `src/pages/index.astro` (renderiza a lista dinâmica sem imports manuais).

---

## 2. Como Selecionar Coleção e Paleta

No arquivo `src/config/site.json`:
```json
{
  "colecao": "editorial",
  "paleta": "salvia",
  "tipografia": "editorial",
  "secoes": [
    { "id": "inicio", "tipo": "hero" },
    { "id": "sobre", "tipo": "sobre" },
    { "id": "servicos", "tipo": "servicos" },
    { "id": "formacao", "tipo": "formacao" },
    { "id": "faq", "tipo": "faq" },
    { "id": "contato", "tipo": "contato" }
  ]
}
```

---

## 3. Como Criar uma Nova Paleta de Cores

1. Crie um arquivo em `src/styles/palettes/<nome-da-paleta>.css`.
2. Declare exatamente os tokens semânticos obrigatórios no bloco `@theme`:
```css
@theme {
  --color-*: initial;

  --color-primary: #5b7c6f;
  --color-primary-dark: #435d52;
  --color-surface: #fbfaf7;
  --color-surface-alt: #f1efe8;
  --color-ink: #1f2a26;
  --color-ink-soft: #55625c;
  --color-line: #e2dfd5;
  --color-white: #ffffff;
}
```
3. No `src/styles/global.css`, aponte o `@import` para a paleta desejada:
```css
@import "./palettes/<nome-da-paleta>.css";
```
4. Atualize o campo `"paleta": "<nome-da-paleta>"` em `src/config/site.json`.

---

## 4. Como Criar uma Nova Coleção Visual

1. Crie os estilos específicos em `src/styles/collections/<nome-da-colecao>.css`.
2. Se a coleção tiver componentes próprios de seção, crie-os em:
   `src/components/sections/<nome-da-colecao>/`
3. Registre os novos componentes em `src/components/registry.ts` dentro do objeto `variantesColecoes`:
```ts
export const variantesColecoes = {
  editorial: {
    hero: HeroEditorial,
    sobre: SobreEditorial,
    servicos: ServicosEditorial,
  },
  minimalista: {
    hero: HeroMinimalista,
  }
};
```
4. Seções não declaradas na coleção utilizam automaticamente as versões padrão de `secoesCompartilhadas`.

---

## 5. Como Adicionar ou Reordenar Seções

Para mudar a ordem ou ligar/desligar seções, basta alterar o array `secoes` em `src/config/site.json`.
Não é necessário alterar nenhum arquivo `.astro`!
