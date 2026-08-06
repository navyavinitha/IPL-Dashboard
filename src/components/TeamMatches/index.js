import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const teamBackgroundColors = {
  RCB: 'rcb',
  KKR: 'kkr',
  KXP: 'kxp',
  CSK: 'csk',
  RR: 'rr',
  MI: 'mi',
  SH: 'sh',
  DC: 'dc',
}

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatches: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatchesData()
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getTeamMatchesData = async () => {
    const {match} = this.props
    const {id} = match.params

    const apiUrl = `https://apis.ccbp.in/ipl/${id}`

    const response = await fetch(apiUrl)

    const data = await response.json()

    const updatedLatestMatch = this.getFormattedData(data.latest_match_details)

    const updatedRecentMatches = data.recent_matches.map(eachMatch =>
      this.getFormattedData(eachMatch),
    )

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: updatedLatestMatch,
      recentMatches: updatedRecentMatches,
      isLoading: false,
    })
  }

  renderLoader = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamMatches = () => {
    const {teamBannerUrl, latestMatchDetails, recentMatches} = this.state

    return (
      <div className="team-matches-content">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <LatestMatch latestMatchDetails={latestMatchDetails} />

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    const {match} = this.props
    const {id} = match.params

    const bgClassName = teamBackgroundColors[id]

    return (
      <div className={`team-matches-container ${bgClassName}`}>
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
