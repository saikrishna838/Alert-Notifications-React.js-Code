// Write your code here
// Notification/index.js
import './index.css'
import {GrFormClose} from 'react-icons/gr'

const Notification = props => {
  const {children} = props

  return (
    <div className="notification-container">
      <div className="notification-content">{children}</div>
      <button className="notification-close-btn" type="button">
        <GrFormClose />
      </button>
    </div>
  )
}

export default Notification

