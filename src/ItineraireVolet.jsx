const VOYAGEUR = {
  nom: 'Alex Explorer',
  niveau: 'Gold',
  avatar: '🧭',
}

const VOYAGE = {
  titre: 'Paris Découverte',
  duree: '3 jours',
}

const ETAPES = [
  {
    id: 1,
    statut: 'done',
    jour: 'JOUR 1',
    heure: '09:00',
    titre: 'Tour Eiffel',
    lieu: 'Champ-de-Mars, 75007 Paris',
    icone: '✈',
  },
  {
    id: 2,
    statut: 'current',
    jour: 'MAINTENANT',
    heure: '14:30',
    titre: 'Musée du Louvre',
    lieu: 'Rue de Rivoli, 75001 Paris',
    icone: '🏛',
  },
  {
    id: 3,
    statut: 'future',
    jour: 'JOUR 2',
    heure: '10:00',
    titre: 'Notre-Dame de Paris',
    lieu: 'Île de la Cité, 75004 Paris',
    icone: '⛪',
  },
]

function TimelineDot({ statut }) {
  if (statut === 'done') return <div className="it-dot it-dot--done">✓</div>
  if (statut === 'current') return <div className="it-dot it-dot--current"><div className="it-dot-inner" /></div>
  return <div className="it-dot it-dot--future" />
}

function Etape({ etape, isLast, onSelect }) {
  return (
    <div className="it-etape" onClick={() => onSelect(etape)} style={{ cursor: 'pointer' }}>
      <div className="it-timeline-col">
        <TimelineDot statut={etape.statut} />
        {!isLast && <div className="it-line" />}
      </div>
      <div className={`it-card${etape.statut === 'current' ? ' it-card--current' : ''}`}>
        <div className="it-card-top">
          <span className={`it-label${etape.statut === 'current' ? ' it-label--current' : ''}`}>
            {etape.jour} • {etape.heure}
          </span>
          <span className="it-icone">{etape.icone}</span>
        </div>
        <div className={`it-titre${etape.statut === 'current' ? ' it-titre--current' : ''}`}>
          {etape.titre}
        </div>
        <div className={`it-lieu${etape.statut === 'current' ? ' it-lieu--current' : ''}`}>
          {etape.lieu}
        </div>
      </div>
    </div>
  )
}

function ItineraireVolet({ isOpen, setIsOpen, onSelect }) {
  return (
    <>
      <div className={`it-volet${isOpen ? ' open' : ''}`}>
        {/* Header profil */}
        <div className="it-header">
          <div className="it-avatar">{VOYAGEUR.avatar}</div>
          <div className="it-profil">
            <div className="it-nom">{VOYAGEUR.nom}</div>
            <div className="it-niveau">NIVEAU : {VOYAGEUR.niveau.toUpperCase()}</div>
          </div>
        </div>

        {/* Titre du voyage */}
        <div className="it-voyage-header">
          <div className="it-voyage-label">Voyage en cours</div>
          <div className="it-voyage-titre">
            {VOYAGE.titre.toUpperCase()} • {VOYAGE.duree.toUpperCase()}
          </div>
        </div>

        {/* Timeline */}
        <div className="it-liste">
          {ETAPES.map((etape, i) => (
            <Etape
              key={etape.id}
              etape={etape}
              isLast={i === ETAPES.length - 1}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>

      {/* Pull tab toggle */}
      <button
        className={`it-toggle${isOpen ? ' open' : ''}`}
        onClick={() => setIsOpen(o => !o)}
        aria-label={isOpen ? "Fermer l'itinéraire" : "Ouvrir l'itinéraire"}
      >
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.75 6.63462L0 0.884621L0.884621 0L7.51924 6.63462L0.884621 13.2692L0 12.3846L5.75 6.63462V6.63462" fill="#004370" />
        </svg>
      </button>
    </>
  )
}

export default ItineraireVolet
