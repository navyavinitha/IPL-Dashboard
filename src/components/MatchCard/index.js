// src/components/MatchCard/index.js
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props

  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails

  const statusClassName = matchStatus === 'Won' ? 'won' : 'lost'

  return (
    <li className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-team-logo"
      />

      <p>{competingTeam}</p>

      <p>{result}</p>

      <p className={statusClassName}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
