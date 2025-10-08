// Write your code here
import './index.css'

import {Component} from 'react'

class ShowHide extends Component {
  state = {firstName: false, lastName: false}

  onfirstNameToggle = () => {
    this.setState(prevState => ({firstName: !prevState.firstName}))
  }

  onLastNameToggle = () => {
    this.setState(prevState => ({lastName: !prevState.lastName}))
  }

  render() {
    const {firstName, lastName} = this.state

    return (
      <div className="show-hide-main-container">
        <h1 className="main-heading">Show/Hide</h1>
        <div className="cards-main-container">
          <div className="card-container">
            <button
              onClick={this.onfirstNameToggle}
              type="button"
              className="button"
            >
              Show/Hide Firstname
            </button>
            {firstName ? (
              <div className="firstName-hide-container">
                <p>Joe</p>
              </div>
            ) : null}
          </div>
          <div className="card-container">
            <button
              onClick={this.onLastNameToggle}
              type="button"
              className="button"
            >
              Show/Hide Lastname
            </button>
            {lastName ? (
              <div className="lastName-hide-container">
                <p>Jonas</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
