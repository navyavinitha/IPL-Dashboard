// src/components/LatestMatch/index.js

import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <>
      <h1 className="latest-match-heading">Latest Matches</h1>

      <div className="latest-match-card">
        <div className="latest-match-details-logo-container">
          <div className="latest-match-details-1">
            <p className="latest-match-team-name">{competingTeam}</p>

            <p className="latest-match-date">{date}</p>

            <p className="match-details">{venue}</p>

            <p className="match-details">{result}</p>
          </div>

          <img
            src={competingTeamLogo}
            className="latest-match-team-logo"
            alt={`latest match ${competingTeam}`}
          />
        </div>

        <hr className="separator" />

        <div className="latest-match-details-2">
          <p className="match-details-label">First Innings</p>
          <p className="match-details">{firstInnings}</p>

          <p className="match-details-label">Second Innings</p>
          <p className="match-details">{secondInnings}</p>

          <p className="match-details-label">Man Of The Match</p>
          <p className="match-details">{manOfTheMatch}</p>

          <p className="match-details-label">Umpires</p>
          <p className="match-details">{umpires}</p>
        </div>
      </div>
    </>
  )
}

export default LatestMatch
