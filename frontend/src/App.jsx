import { useState } from 'react'
import './App.css'
import UserList from './UserList'
import AddUserForm from './AddUserForm'
import Notification from './Notification'

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [notification, setNotification] = useState({ message: '', type: '' });

  const handleUserAdded = () => {
    setRefreshKey(oldKey => oldKey + 1);
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
  };

  const closeNotification = () => {
    setNotification({ message: '', type: '' });
  };

  return (
    <div className="App">
      <Notification
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />
      <h1>User Management System</h1>
      <div className="card">
        <AddUserForm
          onUserAdded={handleUserAdded}
          onNotification={showNotification}
        />
      </div>
      <div className="card">
        <UserList refreshTrigger={refreshKey} />
      </div>
    </div>
  )
}

export default App
