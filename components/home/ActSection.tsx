import type { CSSProperties, ReactNode } from "react";
import type { Tone } from "@/content/routes";
import { FILM_HEIGHT_SVH, type Act } from "@/components/three/film/timeline";

type Props = {
  act: Act;
  tone: Tone;
  align?: "left" | "right" | "center";
  // Fundo escuro translúcido atrás do texto, para cenas 3D muito detalhadas atrás dele.
  scrim?: boolean;
  children: ReactNode;
};

const ALIGN = {
  left: "mr-auto",
  right: "ml-auto",
  center: "mx-auto text-center",
} as const;

// Cartão translúcido atrás do texto. No celular o 3D fica atrás do texto (não cabe ao lado),
// então todo ato ganha o cartão abaixo de `sm`.
const SCRIM_ALWAYS = "rounded-3xl bg-night/55 p-6 backdrop-blur-[3px] sm:p-8";
// Sem backdrop-blur no celular: o desfoque é refeito a cada quadro do 3D atrás dele.
// O cartão garante o contraste do texto no celular mesmo durante a troca de fundo entre atos.
const SCRIM_MOBILE_DARK = "max-sm:rounded-3xl max-sm:bg-night/80 max-sm:p-5";
const SCRIM_MOBILE_LIGHT = "max-sm:rounded-3xl max-sm:bg-paper/90 max-sm:p-5";

// No celular o filme é mais curto: com a altura do desktop sobrava quase uma tela inteira sem
// texto entre um ato e outro. O fechamento encolhe menos porque desconta uma tela no fim.
const MOBILE_FACTOR = 0.6;
const MOBILE_FACTOR_LAST = 0.8;

// Um ato do filme: a seção dá o tempo de scroll, o bloco sticky segura o texto na tela.
export default function ActSection({ act, tone, align = "left", scrim = false, children }: Props) {
  const extra = act.id === "abertura" ? 100 : 0;
  const height = (act.end - act.start) * FILM_HEIGHT_SVH + extra;
  const mobileHeight = height * (act.id === "fechamento" ? MOBILE_FACTOR_LAST : MOBILE_FACTOR);
  // A abertura é mais alta que a meia tela que sobra no celular: lá ela rola como uma seção
  // comum (altura do conteúdo, sem grudar), para os botões não ficarem presos abaixo da dobra.
  const opening = act.id === "abertura";
  const style = { "--act-h": `${height}svh`, "--act-h-mobile": `${mobileHeight}svh` } as CSSProperties;

  return (
    <section
      data-act={act.id}
      aria-label={act.label}
      // No celular o texto já começa abaixo do 3D (mesma altura em que gruda): sem o recuo, ele
      // nasce no topo da seção, sob o menu.
      className={`relative h-(--act-h) max-sm:pt-[38svh] ${opening ? "max-sm:h-auto max-sm:pb-[12svh]" : "max-sm:h-(--act-h-mobile)"}`}
      style={style}
    >
      {/* Âncora a 30% da seção: um link para o ato cai onde o texto dele já está visível. */}
      <span id={act.id} aria-hidden className="absolute top-[30%]" />
      <div
        data-act-text
        className={`sticky top-[22svh] mx-auto w-full ${opening ? "max-sm:relative max-sm:top-0" : "max-sm:top-[38svh]"} max-w-7xl px-4 sm:px-6 ${tone === "dark" ? "text-white" : "text-ink"}`}
      >
        <div className={`max-w-xl ${ALIGN[align]} ${scrim ? SCRIM_ALWAYS : tone === "dark" ? SCRIM_MOBILE_DARK : SCRIM_MOBILE_LIGHT}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
