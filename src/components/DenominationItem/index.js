// Write your code here
import './index.css'

const DenominationItem = props => {
  const {denominationDetails, onClickWithdraw} = props
  const {value} = denominationDetails

  const onClickButton = () => {
    onClickWithdraw(value)
  }

  return (
    <li>
      <button type="button" className="button" onClick={onClickButton}>
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
