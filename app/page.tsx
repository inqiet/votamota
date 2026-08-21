import PartyExplorer from './party-explorer';

const sources = {
  cannabisWho: 'https://www.who.int/teams/mental-health-and-substance-use/alcohol-drugs-and-addictive-behaviours/drugs-psychoactive/cannabis',
  alcoholWho: 'https://www.who.int/news-room/fact-sheets/detail/alcohol',
  tobaccoWho: 'https://www.who.int/news-room/fact-sheets/detail/tobacco',
  convention: 'https://www.un.org/en/conferences/drug/newyork1961',
  history: 'https://unodc.org/documents/data-and-analysis/Studies/100_Years_of_Drug_Control.pdf',
  canada: 'https://www.canada.ca/en/health-canada/services/publications/drugs-medication/legislative-review-cannabis-act-final-report-expert-panel.html',
  taxes: 'https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/departmental-performance-reports/2024-25-departmental-results-report/2024-25-financial-statements/cra-fs-administered-activities.html',
  uruguay: 'https://www.impo.com.uy/bases/leyes/19172-2013/1',
  medical: 'https://www.who.int/news/item/04-12-2020-un-commission-on-narcotic-drugs-reclassifies-cannabis-to-recognize-its-therapeutic-uses',
};

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Votamota, volver al inicio">vota<span>mota</span></a>
        <nav aria-label="Navegación principal">
          <a href="#hechos">Los hechos</a>
          <a href="#cambia">Qué cambiaría</a>
          <a href="#historia">Cómo llegamos aquí</a>
          <a href="#partidos">Quién lo propone</a>
        </nav>
        <a className="header-cta" href="#partidos">Encuentra tu voto</a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Una ley concreta. Un voto con motivo.</p>
          <h1>No hace falta creer en la política.<span>Basta con querer cambiar una ley.</span></h1>
          <p className="hero-lede">Si te moverías para que el cannabis se regule como una sustancia adulta, aquí tienes los datos y los partidos que se atreven a decirlo.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#partidos">Ver quién se moja</a>
            <a className="button button-secondary" href="#hechos">Primero, los datos</a>
          </div>
        </div>
        <div className="ballot-wrap" aria-label="Papeleta simbólica por la regulación del cannabis">
          <div className="ballot">
            <div className="ballot-topline"><span>Papeleta ciudadana</span><span>VM · 01</span></div>
            <p className="ballot-question">¿Regular el cannabis para uso adulto?</p>
            <div className="ballot-choice"><span className="checkbox">×</span><strong>Sí, con reglas.</strong></div>
            <ul><li>Solo para mayores de edad</li><li>Calidad y potencia controladas</li><li>Impuestos y prevención</li></ul>
            <div className="stamp" aria-hidden="true">un motivo<br />para votar</div>
          </div>
        </div>
      </section>

      <aside className="manifesto-strip" aria-label="Idea principal"><span>Prohibir no es regular</span><span aria-hidden="true">◆</span><span>Solo deja las reglas al mercado ilegal</span></aside>

      <section className="section-shell" id="hechos">
        <div className="section-heading">
          <p className="eyebrow">El doble rasero</p>
          <h2>Legal no significa inocuo. Ilegal tampoco significa más peligroso.</h2>
          <p>La pregunta sensata no es si una sustancia tiene riesgos. Es quién pone las reglas, controla la calidad e informa a quien decide consumirla.</p>
        </div>
        <div className="risk-grid">
          <article className="risk-card risk-cannabis">
            <p className="risk-number">Muy baja</p><h3>Probabilidad de muerte por intoxicación solo con cannabis</h3>
            <p>Eso no lo vuelve inocuo: altera coordinación y atención, puede generar dependencia y agravar problemas de salud mental en personas vulnerables.</p>
            <ExternalLink href={sources.cannabisWho}>Fuente: OMS</ExternalLink>
          </article>
          <article className="risk-card risk-alcohol">
            <p className="risk-number">2,6 M</p><h3>Muertes atribuibles al alcohol en 2019</h3>
            <p>Es tóxico, psicoactivo, puede causar dependencia y está relacionado causalmente con más de 200 enfermedades, lesiones y trastornos.</p>
            <ExternalLink href={sources.alcoholWho}>Fuente: OMS</ExternalLink>
          </article>
          <article className="risk-card risk-tobacco">
            <p className="risk-number">+7 M</p><h3>Muertes anuales por tabaco</h3>
            <p>Todas sus formas son dañinas. Aun así, la respuesta pública consiste en regular, informar, gravar y restringir, no en entregar el mercado a redes ilegales.</p>
            <ExternalLink href={sources.tobaccoWho}>Fuente: OMS</ExternalLink>
          </article>
        </div>
        <p className="comparison-note"><strong>Importante:</strong> estas cifras no son una clasificación simple de “qué droga es peor”. Miden daños distintos y deben leerse con contexto. El cannabis también conlleva riesgos, sobre todo en menores, embarazo, conducción y consumo frecuente.</p>
      </section>

      <section className="control-section">
        <div className="section-shell compact-shell">
          <p className="eyebrow light-eyebrow">La diferencia real</p>
          <h2>Cuando regulas, puedes decidir las reglas.</h2>
          <div className="control-table" role="table" aria-label="Comparativa de controles públicos">
            <div className="control-row control-head" role="row"><span>Control público</span><span>Cannabis ilegal</span><span>Mercado regulado</span></div>
            {[
              ['Edad mínima', 'No', 'Sí'], ['Potencia y composición', 'No', 'Sí'], ['Etiquetado de riesgos', 'No', 'Sí'], ['Trazabilidad del producto', 'No', 'Sí'], ['Impuestos finalistas', 'No', 'Sí'], ['Sanciones por venta a menores', 'Irregulares', 'Claras'],
            ].map(([label, illegal, regulated]) => <div className="control-row" role="row" key={label}><strong>{label}</strong><span className="negative">{illegal}</span><span className="positive">{regulated}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section-shell change-section" id="cambia">
        <div className="section-heading">
          <p className="eyebrow">Qué cambiaría</p>
          <h2>Regular no es promocionar. Es dejar de fingir que el mercado no existe.</h2>
          <p>Canadá define su ley como una herramienta de salud y seguridad públicas: acceso adulto restringido, producto controlado, menos carga penal y menos actividad ilícita.</p>
        </div>
        <div className="change-grid">
          <article><span>Salud pública</span><h3>Producto analizado, dosis visibles y advertencias reales.</h3><p>Un envase regulado puede informar sobre THC, CBD, lote, origen y riesgos. Una bolsa del mercado ilegal no.</p></article>
          <article><span>Menores</span><h3>Más difícil vender a un menor cuando perder la licencia importa.</h3><p>La regulación permite controles de edad, restricciones de publicidad y sanciones específicas.</p></article>
          <article><span>Justicia</span><h3>Menos tiempo persiguiendo a quien consume; más contra delitos con víctimas.</h3><p>La posesión deja de ser una puerta de entrada innecesaria al sistema penal.</p></article>
          <article className="tax-card"><span>Fiscalidad</span><h3>294 millones CAD</h3><p>Ingresos federales de Canadá por impuestos especiales al cannabis en el ejercicio 2024–25. Recaudar no elimina costes, pero permite financiarlos de forma transparente.</p><ExternalLink href={sources.taxes}>Cuentas oficiales</ExternalLink></article>
        </div>
        <div className="evidence-link"><ExternalLink href={sources.canada}>Leer la revisión oficial de la ley canadiense</ExternalLink></div>
      </section>

      <section className="medical-section">
        <div className="section-shell compact-shell">
          <p className="eyebrow">Uso médico, sin vender humo</p>
          <div className="medical-grid">
            <div><h2>Hay evidencia. También hay límites.</h2><p>En 2020 la Comisión de Estupefacientes de la ONU reclasificó el cannabis para reconocer su valor médico. Eso no convierte cualquier producto ni cualquier uso en tratamiento.</p><ExternalLink href={sources.medical}>Decisión y explicación de la OMS</ExternalLink></div>
            <div className="medical-list">
              <article><strong>Lo que sí sabemos</strong><p>Algunos cannabinoides tienen utilidad terapéutica demostrada en indicaciones concretas, como ciertas epilepsias, náuseas asociadas a tratamientos y espasticidad.</p></article>
              <article><strong>Lo que no debemos prometer</strong><p>No cura todo, no sustituye consejo médico y fumar no es una vía terapéutica segura. Producto, dosis, interacción y diagnóstico importan.</p></article>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell history-section" id="historia">
        <div className="section-heading">
          <p className="eyebrow">Cómo llegamos aquí</p>
          <h2>La prohibición no cayó del cielo. Se construyó por capas.</h2>
          <p>No existe una única conspiración que explique cien años de política de drogas. Sí existen decisiones políticas, tratados, pánicos morales e inercias que se reforzaron entre sí.</p>
        </div>
        <div className="timeline">
          {[
            ['1925', 'Control internacional', 'Egipto presiona para incluir el comercio de cannabis en la Convención de Ginebra. El debate mezcla salud pública, moral y política colonial.'],
            ['1937', 'El precedente estadounidense', 'La Marihuana Tax Act crea una prohibición de facto mediante impuestos y registro federal.'],
            ['1961', 'La norma se hace global', 'La Convención Única de la ONU limita posesión, producción y comercio a fines médicos y científicos.'],
            ['2013', 'Uruguay rompe el molde', 'Aprueba el primer mercado nacional regulado para uso adulto, con salud pública y reducción de daños como fines legales.'],
            ['2018', 'Canadá regula', 'Crea un marco nacional con licencias, producto controlado, límites de edad y restricciones de promoción.'],
            ['2020', 'La ONU corrige parte del rumbo', 'Retira el cannabis de la categoría internacional más restrictiva y reconoce su valor terapéutico.'],
          ].map(([year, title, text]) => <article key={year}><span>{year}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
        <div className="history-sources"><ExternalLink href={sources.history}>Historia del control internacional — UNODC</ExternalLink><ExternalLink href={sources.convention}>Convención de 1961 — ONU</ExternalLink><ExternalLink href={sources.uruguay}>Ley 19.172 — Uruguay</ExternalLink></div>
      </section>

      <section className="interests-section">
        <div className="section-shell compact-shell">
          <p className="eyebrow light-eyebrow">Quién gana con el statu quo</p>
          <h2>Hoy la prohibición protege una cosa con absoluta eficacia: el margen del mercado ilegal.</h2>
          <div className="interest-grid">
            <article><span>01</span><h3>El mercado clandestino</h3><p>No pide documento, no etiqueta potencia, no paga impuestos y no responde por contaminantes.</p></article>
            <article><span>02</span><h3>La comodidad política</h3><p>Mantener la norma evita explicar una regulación compleja. Decir “no” cabe en un titular; gobernar un mercado exige trabajo.</p></article>
            <article><span>03</span><h3>La inercia institucional</h3><p>Tratados, leyes penales, presupuestos y organismos creados durante décadas hacen que cambiar cueste más que continuar.</p></article>
          </div>
          <p className="caution">Esto no prueba una trama coordinada ni que toda persona contraria a legalizar actúe por interés. Describe incentivos observables del sistema actual.</p>
        </div>
      </section>

      <section className="section-shell parties-section" id="partidos">
        <div className="section-heading">
          <p className="eyebrow">Quién lo propone</p>
          <h2>Partidos que han puesto la regulación por escrito.</h2>
          <p>Directorio de países soberanos con español como lengua oficial. Solo incluimos partidos con programa, iniciativa parlamentaria o posición pública documentada. Fecha de revisión: agosto de 2026.</p>
        </div>
        <div className="method-banner"><strong>10 formaciones verificadas en 7 países.</strong><span>En los demás mostramos “sin evidencia” en vez de inventar una posición. Una propuesta antigua no garantiza que siga siendo prioridad: abre siempre la fuente.</span></div>
        <PartyExplorer />
      </section>

      <section className="sources-section" id="fuentes">
        <div className="section-shell compact-shell">
          <div className="section-heading sources-heading"><p className="eyebrow">Método y fuentes</p><h2>Una web activista también debe poder corregirse.</h2><p>Priorizamos organismos públicos, textos legales, parlamentos y programas oficiales. Cuando la evidencia partidaria es antigua, lo indicamos. No equiparamos automáticamente despenalización, uso medicinal y legalización integral.</p></div>
          <div className="source-links">
            <ExternalLink href={sources.cannabisWho}>Cannabis y salud — OMS</ExternalLink>
            <ExternalLink href={sources.alcoholWho}>Alcohol — OMS</ExternalLink>
            <ExternalLink href={sources.tobaccoWho}>Tabaco — OMS</ExternalLink>
            <ExternalLink href={sources.canada}>Revisión regulatoria — Canadá</ExternalLink>
            <ExternalLink href={sources.uruguay}>Ley de regulación — Uruguay</ExternalLink>
            <ExternalLink href={sources.convention}>Convención Única — ONU</ExternalLink>
          </div>
          <p className="disclaimer">Información general, no consejo médico ni electoral. Las leyes y los programas cambian; comprueba la candidatura y el programa vigente antes de votar.</p>
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow light-eyebrow">Una sola pregunta puede sacarte de casa</p>
        <h2>Si esto te importa, que se note en la papeleta.</h2>
        <a className="button button-light" href="#partidos">Busca tu país</a>
      </section>

      <footer><a className="brand" href="#inicio">vota<span>mota</span></a><p>Datos para decidir. Reglas para convivir.</p><a href="#fuentes">Fuentes y método</a></footer>
    </main>
  );
}
