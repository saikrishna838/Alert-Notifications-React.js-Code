// Write your code here
// AlertNotifications/index.js
import './index.css'
import Notification from '../Notification'

import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'

const AlertNotifications = () => (
  <div className="alerts-container">
    <h1 className="alerts-heading">Alert Notifications</h1>

    <Notification>
      <AiFillCheckCircle className="success-icon" />
      <div>
        <h1 className="notification-heading">Success</h1>
        <p className="notification-description">
          You can access all the files in the folder
        </p>
      </div>
    </Notification>

    <Notification>
      <RiErrorWarningFill className="error-icon" />
      <div>
        <h1 className="notification-heading">Error</h1>
        <p className="notification-description">
          Sorry, you are not authorized to have access to delete the file
        </p>
      </div>
    </Notification>

    <Notification>
      <MdWarning className="warning-icon" />
      <div>
        <h1 className="notification-heading">Warning</h1>
        <p className="notification-description">
          Viewers of this file can see comments and suggestions
        </p>
      </div>
    </Notification>

    <Notification>
      <MdInfo className="info-icon" />
      <div>
        <h1 className="notification-heading">Info</h1>
        <p className="notification-description">
          Anyone on the internet can view these files
        </p>
      </div>
    </Notification>
  </div>
)

export default AlertNotifications
