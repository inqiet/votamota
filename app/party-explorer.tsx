'use client';

import { useMemo, useState } from 'react';

type Party = {
  name: string;
  position: string;
  evidence: string;
  year: string;
  source: string;
};

type Country = {
  name: string;
  code: string;
  region: 'Europa' | 'Norteamérica' | 'Centroamérica' | 'Caribe' | 'Sudamérica' | 'África';
  parties: Party[];
};

const countries: Country[] = [
  { name: 'Argentina', code: 'AR', region: 'Sudamérica', parties: [{ name: 'Frente de Izquierda y de Trabajadores — Unidad', position: 'Legalización integral', evidence: 'Proyecto para legalizar uso, cultivo y derivados en todo el país.', year: '2022 / legisladores activos', source: 'https://diputados.gov.ar/diputados/ndelcano/proyecto.html?exp=5697-D-2022' }] },
  { name: 'Bolivia', code: 'BO', region: 'Sudamérica', parties: [] },
  { name: 'Chile', code: 'CL', region: 'Sudamérica', parties: [
    { name: 'Frente Amplio', position: 'Cultivo y uso adulto', evidence: 'Diputados del partido impulsan un proyecto para regular cultivo y uso personal adulto.', year: '2025', source: 'https://www.camara.cl/legislacion/proyectosdeley/autores.aspx?prmBOLETIN=17492-11&prmID=18130' },
    { name: 'Partido Liberal de Chile', position: 'Cultivo y uso adulto', evidence: 'Firmante del mismo proyecto de regulación para personas adultas.', year: '2025', source: 'https://www.camara.cl/legislacion/proyectosdeley/autores.aspx?prmBOLETIN=17492-11&prmID=18130' },
  ] },
  { name: 'Colombia', code: 'CO', region: 'Sudamérica', parties: [{ name: 'Partido Liberal Colombiano', position: 'Mercado adulto regulado', evidence: 'Ponentes liberales impulsan producción, distribución y venta bajo control estatal.', year: '2025–2026', source: 'https://poderlegislativo.camara.gov.co/2026/05/14/avanza-reglamentacion-del-cannabis-de-uso-adulto-en-colombia/' }] },
  { name: 'Costa Rica', code: 'CR', region: 'Centroamérica', parties: [{ name: 'Partido Acción Ciudadana', position: 'Uso recreativo regulado', evidence: 'Presentó un proyecto para regular producción, consumo y venta de cannabis adulto.', year: '2021–2022', source: 'https://www.asamblea.go.cr/sd/referencia_cedil/Inv_03_22DatosCovid/Proyectos/22482.pdf' }] },
  { name: 'Cuba', code: 'CU', region: 'Caribe', parties: [] },
  { name: 'Ecuador', code: 'EC', region: 'Sudamérica', parties: [] },
  { name: 'El Salvador', code: 'SV', region: 'Centroamérica', parties: [] },
  { name: 'España', code: 'ES', region: 'Europa', parties: [
    { name: 'Movimiento Sumar', position: 'Regulación integral', evidence: 'Su programa plantea despenalizar producción y consumo propio, regular asociaciones y legalizar el uso medicinal.', year: '2023', source: 'https://movimientosumar.es/wp-content/uploads/2023/07/Un-Programa-para-ti.pdf' },
    { name: 'Podemos', position: 'Despenalización y regulación', evidence: 'Propone despenalizar cultivo y tenencia, regular clubes y controlar producción, distribución y consumo.', year: 'Programa vigente consultado', source: 'https://podemos.info/bloque/garantias-democraticas-ciudadania/' },
    { name: 'Esquerra Republicana', position: 'Regulación integral', evidence: 'Registró una ley para regular cultivo, transporte, consumo, comercialización y uso terapéutico.', year: '2021', source: 'https://www.esquerra.cat/esquerra-llei-cannabis-congres/' },
  ] },
  { name: 'Guatemala', code: 'GT', region: 'Centroamérica', parties: [] },
  { name: 'Guinea Ecuatorial', code: 'GQ', region: 'África', parties: [] },
  { name: 'Honduras', code: 'HN', region: 'Centroamérica', parties: [] },
  { name: 'México', code: 'MX', region: 'Norteamérica', parties: [{ name: 'Movimiento Ciudadano', position: 'Regulación integral', evidence: 'Defiende despenalizar cultivo, transporte y consumo, con mercado legal y límites antimonopolio.', year: '2019–2026', source: 'https://movimientociudadano.mx/boletines/decalogo-regulacion-de-la-marihuana' }] },
  { name: 'Nicaragua', code: 'NI', region: 'Centroamérica', parties: [] },
  { name: 'Panamá', code: 'PA', region: 'Centroamérica', parties: [] },
  { name: 'Paraguay', code: 'PY', region: 'Sudamérica', parties: [] },
  { name: 'Perú', code: 'PE', region: 'Sudamérica', parties: [] },
  { name: 'República Dominicana', code: 'DO', region: 'Caribe', parties: [] },
  { name: 'Uruguay', code: 'UY', region: 'Sudamérica', parties: [{ name: 'Frente Amplio', position: 'Regulación estatal vigente', evidence: 'Aprobó la Ley 19.172, que regula toda la cadena y prioriza salud pública y reducción de daños.', year: 'Desde 2013', source: 'https://www.impo.com.uy/bases/leyes/19172-2013/1' }] },
  { name: 'Venezuela', code: 'VE', region: 'Sudamérica', parties: [] },
];

type Filter = 'all' | 'with' | 'without';

export default function PartyExplorer() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('es');
    return countries.filter((country) => {
      const matchesFilter = filter === 'all' || (filter === 'with' ? country.parties.length > 0 : country.parties.length === 0);
      const matchesQuery = !normalized || country.name.toLocaleLowerCase('es').includes(normalized) || country.parties.some((party) => party.name.toLocaleLowerCase('es').includes(normalized));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="party-explorer">
      <div className="explorer-controls">
        <div className="filter-group" aria-label="Filtrar países">
          {([
            ['all', 'Todos los países'],
            ['with', 'Con propuesta'],
            ['without', 'Sin evidencia'],
          ] as const).map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
          ))}
        </div>
        <label className="search-field">
          <span>Buscar país o partido</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. México" />
        </label>
      </div>

      <div className="country-list" aria-live="polite">
        {visible.map((country) => (
          <article className={`country-row ${country.parties.length ? 'has-parties' : ''}`} key={country.code}>
            <div className="country-name">
              <span>{country.code}</span>
              <h3>{country.name}</h3>
              <p>{country.region}</p>
            </div>
            {country.parties.length ? (
              <div className="party-list">
                {country.parties.map((party) => (
                  <div className="party-entry" key={party.name}>
                    <div>
                      <p className="party-position">{party.position}</p>
                      <h4>{party.name}</h4>
                      <p>{party.evidence}</p>
                    </div>
                    <div className="party-source">
                      <span>{party.year}</span>
                      <a href={party.source} target="_blank" rel="noreferrer">Ver evidencia ↗</a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-evidence">
                <strong>Sin propuesta nacional activa verificada</strong>
                <p>No afirmamos que nadie la defienda: significa que no localizamos una posición partidaria reciente, nacional y documentada.</p>
              </div>
            )}
          </article>
        ))}
        {!visible.length && <p className="empty-result">No hay coincidencias. Prueba con otro país o partido.</p>}
      </div>
    </div>
  );
}
