import { useState } from 'react'

const ZODIAC_SIGNS = [
  'Bélier',
  'Taureau',
  'Gémeaux',
  'Cancer',
  'Lion',
  'Vierge',
  'Balance',
  'Scorpion',
  'Sagittaire',
  'Capricorne',
  'Verseau',
  'Poissons',
]

const PREDICTIONS: Record<string, string> = {
  'Bélier':
    "Mars te gouverne et ton feu intérieur brûle pour un candidat aussi impulsif que toi. Les astres révèlent que tu voteras pour celui qui promet de tout casser… et de reconstruire après (peut-être). 🐏",
  'Taureau':
    "Vénus t'a soufflé à l'oreille : tu voteras pour le candidat qui promet une hausse du budget gastronomique national. La stabilité économique, oui, mais surtout du bon fromage. 🐂",
  'Gémeaux':
    "Tu changeras d'avis 17 fois avant d'entrer dans l'isoloir. Finalement, les étoiles te guideront vers le candidat qui a le meilleur profil sur les réseaux sociaux. L'indécision, c'est aussi un choix. 👯",
  'Cancer':
    "La Lune pleure avec toi. Tu voteras pour le candidat qui a parlé de sa maman dans son discours. Les émotions sont ta boussole et les astres approuvent pleinement. 🦀",
  'Lion':
    "Le Soleil te couronne, noble Lion ! Tu voteras pour le candidat le plus photogénique, celui qui a la meilleure coiffure et qui sait manier le micro avec panache. La grandeur avant tout ! 🦁",
  'Vierge':
    "Tu as analysé 847 pages de programme électoral avec un tableau Excel à 23 onglets. Les astres confirment : tu voteras pour le seul candidat dont les chiffres sont cohérents. Ou blanc. Probablement blanc. 📊",
  'Balance':
    "Ah, la Balance… tu as pesé le pour et le contre pendant six mois. Jupiter a finalement tranché : tu voteras pour le candidat du juste milieu. Ou peut-être l'autre. L'équilibre est une illusion. ⚖️",
  'Scorpion':
    "Tu connais tous les secrets inavouables de chaque candidat. Pluton te guide vers celui qui cache le moins bien ses squelettes dans le placard. Le pouvoir dans l'ombre, c'est ton élément. 🦂",
  'Sagittaire':
    "Jupiter t'envoie voter pour le candidat qui promet d'ouvrir les frontières pour que tu puisses enfin partir en aventure avec les deniers publics. La liberté avant les urnes ! 🏹",
  'Capricorne':
    "Saturne, ton maître sévère, t'oblige à voter pour le candidat le plus ennuyeux du lot, celui qui parle de rigueur budgétaire depuis 1987. C'est triste, mais les astres ne mentent pas. 🐐",
  'Verseau':
    "Uranus t'a révélé une vérité cosmique : tu voteras pour le candidat extraterrestre, celui dont personne ne comprend vraiment le programme mais qui parle de révolution. L'originalité d'abord. 🪐",
  'Poissons':
    "Neptune t'a emmené dans un rêve merveilleux où tous les candidats sont bons. À ton réveil, tu voteras pour celui dont le prénom te rappelle vaguement quelqu'un de sympa. Ou tu resteras dormir. 🐟",
}

export default function AstroVote() {
  const [selectedSign, setSelectedSign] = useState('')
  const [prediction, setPrediction] = useState('')
  const [isRevealing, setIsRevealing] = useState(false)

  const handleReveal = () => {
    if (!selectedSign) return
    setIsRevealing(true)
    setPrediction('')
    setTimeout(() => {
      setPrediction(PREDICTIONS[selectedSign])
      setIsRevealing(false)
    }, 800)
  }

  return (
    <div className="astrovote-wrapper">
      <div className="astrovote-card">
        <div className="astrovote-header">
          <span className="astrovote-emoji">🔮</span>
          <h1 className="astrovote-title">AstroVote</h1>
          <p className="astrovote-subtitle">Ton destin électoral est écrit dans les étoiles</p>
        </div>

        <div className="astrovote-form">
          <label className="astrovote-label" htmlFor="zodiac-select">
            Choisis ton signe du zodiaque
          </label>
          <select
            id="zodiac-select"
            className="astrovote-select"
            value={selectedSign}
            onChange={(e) => {
              setSelectedSign(e.target.value)
              setPrediction('')
            }}
          >
            <option value="">✨ Sélectionne ton signe...</option>
            {ZODIAC_SIGNS.map((sign) => (
              <option key={sign} value={sign}>
                {sign}
              </option>
            ))}
          </select>

          <button
            className="astrovote-button"
            onClick={handleReveal}
            disabled={!selectedSign || isRevealing}
          >
            {isRevealing ? '✨ Consultation des astres...' : 'Découvre ton destin 🔮'}
          </button>
        </div>

        {(prediction || isRevealing) && (
          <div className="astrovote-result">
            {isRevealing ? (
              <div className="astrovote-loading">
                <span>🔮</span>
                <span>🌟</span>
                <span>✨</span>
              </div>
            ) : (
              <>
                <p className="astrovote-result-sign">
                  Les astres parlent pour <strong>{selectedSign}</strong>
                </p>
                <p className="astrovote-result-text">{prediction}</p>
              </>
            )}
          </div>
        )}

        <p className="astrovote-disclaimer">
          * Les prédictions astrales sont purement humoristiques et n'engagent que les étoiles.
        </p>
      </div>
    </div>
  )
}
