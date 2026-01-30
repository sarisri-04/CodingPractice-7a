// Write your code here
import {useState} from 'react'
import DenominationItem from '../DenominationItem'
import './index.css'

const CashWithdrawal = props => {
  const {denominationsList} = props
  const [balance, setBalance] = useState(2000)

  const onClickWithdraw = value => {
    setBalance(prevBalance => prevBalance - value)
  }

  return (
    <div className="app-container">
      <div className="sub-container">
        <div className="profile-container">
          <button type="button" className="profile-pic">
            s
          </button>
          <h1 className="name">Sarah Will</h1>
        </div>
        <div className="balance-container">
          <p className="heading1">Your Balance</p>
          <div className="rupee-container">
            <p className="rupees">{balance}</p>
            <p className="inRupees">In Rupees</p>
          </div>
        </div>
        <p className="withdraw">Withdraw</p>
        <p className="chooseSum">CHOOSE SUM (IN RUPEES)</p>

        <ul className="denominations-container">
          {denominationsList.map(eachItem => (
            <DenominationItem
              key={eachItem.id}
              denominationDetails={eachItem}
              onClickWithdraw={onClickWithdraw}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CashWithdrawal
