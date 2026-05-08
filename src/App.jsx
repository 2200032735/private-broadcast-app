import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [page, setPage] = useState("home");
  const [adminTab, setAdminTab] = useState("dashboard");
  const [userTab, setUserTab] = useState("inbox");

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );
  const [messages, setMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );
  const [groups, setGroups] = useState(
    JSON.parse(localStorage.getItem("groups")) || []
  );

  const [currentUser, setCurrentUser] = useState(null);
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const [adminMsg, setAdminMsg] = useState("");
  const [sendType, setSendType] = useState("all");
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");

  const [groupName, setGroupName] = useState("");
  const [groupMembers, setGroupMembers] = useState([]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups));
  }, [groups]);

  const signup = () => {
    if (!signupData.name || !signupData.email || !signupData.password) {
      alert("Please fill all fields");
      return;
    }

    if (users.find((user) => user.email === signupData.email)) {
      alert("User already exists");
      return;
    }

    setUsers([...users, signupData]);
    alert("Signup Successful");
    setSignupData({ name: "", email: "", password: "" });
    setPage("userLogin");
  };

  const login = () => {
    const found = users.find(
      (user) => user.email === loginData.email && user.password === loginData.password
    );

    if (!found) {
      alert("Invalid User Credentials");
      return;
    }

    setCurrentUser(found);
    setUserTab("inbox");
    setLoginData({ email: "", password: "" });
    setPage("userDashboard");
  };

  const adminLogin = () => {
    if (loginData.email === "navapetshashankreddy@gmail.com" && loginData.password === "shashank1") {
      setAdminTab("dashboard");
      setLoginData({ email: "", password: "" });
      setPage("adminDashboard");
      return;
    }

    alert("Wrong Admin Credentials");
  };

  const createGroup = () => {
    if (!groupName.trim()) {
      alert("Enter group name");
      return;
    }

    if (groupMembers.length === 0) {
      alert("Select at least one user");
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName,
      members: groupMembers,
    };

    setGroups([...groups, newGroup]);
    setGroupName("");
    setGroupMembers([]);
    alert("Group Created Successfully");
  };

  const toggleGroupMember = (email) => {
    if (groupMembers.includes(email)) {
      setGroupMembers(groupMembers.filter((member) => member !== email));
    } else {
      setGroupMembers([...groupMembers, email]);
    }
  };

  const toggleSelectedUser = (email) => {
    if (selectedUsers.includes(email)) {
      setSelectedUsers(selectedUsers.filter((user) => user !== email));
    } else {
      setSelectedUsers([...selectedUsers, email]);
    }
  };

  const sendMessage = () => {
    if (adminMsg.trim() === "") {
      alert("Please enter message");
      return;
    }

    if (sendType === "user" && !selectedUser) {
      alert("Please select user");
      return;
    }

    if (sendType === "multiple" && selectedUsers.length === 0) {
      alert("Please select users");
      return;
    }

    if (sendType === "group" && !selectedGroup) {
      alert("Please select group");
      return;
    }

    const newMessage = {
      id: Date.now(),
      text: adminMsg,
      sender: "Shashank",
      time: new Date().toLocaleString(),
      type: sendType,
      targetUser:
        sendType === "user"
          ? selectedUser
          : sendType === "multiple"
          ? selectedUsers
          : "",
      targetGroup: sendType === "group" ? selectedGroup : "",
    };

    setMessages([...messages, newMessage]);
    setAdminMsg("");
    setSelectedUser("");
    setSelectedUsers([]);
    setSelectedGroup("");

    const audio = new Audio("/notification.mp3");
    audio.play().catch(() => {});

    alert("Message Sent");
  };

  const clearMessages = () => {
    setMessages([]);
    alert("Messages Cleared");
  };

  const userMessages = messages.filter((msg) => {
    if (!currentUser) return false;

    if (msg.type === "all") return true;

    if (msg.type === "user") {
      return msg.targetUser === currentUser.email;
    }

    if (msg.type === "multiple") {
      return Array.isArray(msg.targetUser) && msg.targetUser.includes(currentUser.email);
    }

    if (msg.type === "group") {
      const group = groups.find((g) => g.name === msg.targetGroup);
      return group?.members.includes(currentUser.email);
    }

    return false;
  });

  const userGroups = groups.filter((group) =>
    currentUser ? group.members.includes(currentUser.email) : false
  );

  return (
    <div className="container">
      <div className="header">
        <div className="logo">PB</div>
        <h1 className="title">Private Broadcast</h1>
      </div>

      {page === "home" && (
        <div className="card">
          <h2>Welcome</h2>
          <p style={{ marginBottom: "20px", color: "lightgray" }}>
            Secure private communication system
          </p>

          <button className="btn" onClick={() => setPage("adminLogin")}>
            Admin Login
          </button>

          <button className="btn" onClick={() => setPage("userLogin")}>
            User Login
          </button>

          <button className="btn" onClick={() => setPage("signup")}>
            User Signup
          </button>
        </div>
      )}

      {page === "signup" && (
        <div className="card">
          <h2>User Signup</h2>

          <input
            className="input"
            placeholder="Full Name"
            value={signupData.name}
            onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
          />

          <input
            className="input"
            placeholder="Email"
            value={signupData.email}
            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
          />

          <input
            type="password"
            className="input"
            placeholder="Password"
            value={signupData.password}
            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
          />

          <button className="btn" onClick={signup}>
            Signup
          </button>

          <button className="btn" onClick={() => setPage("home")}>
            Back
          </button>
        </div>
      )}

      {page === "userLogin" && (
        <div className="card">
          <h2>User Login</h2>

          <input
            className="input"
            placeholder="Email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          />

          <input
            type="password"
            className="input"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          />

          <button className="btn" onClick={login}>
            Login
          </button>

          <button className="btn" onClick={() => setPage("signup")}>
            Create Account
          </button>

          <button className="btn" onClick={() => setPage("home")}>
            Back
          </button>
        </div>
      )}

      {page === "adminLogin" && (
        <div className="card">
          <h2>Admin Login</h2>

          <input
            className="input"
            placeholder="Admin Email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          />

          <input
            type="password"
            className="input"
            placeholder="Admin Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          />

          <button className="btn" onClick={adminLogin}>
            Login
          </button>

          <p style={{ marginTop: "15px", color: "lightgray", fontSize: "14px" }}>
            admin@gmail.com / admin123
          </p>

          <button className="btn" onClick={() => setPage("home")}>
            Back
          </button>
        </div>
      )}

      {page === "adminDashboard" && (
        <div className="dashboardLayout">
          <div className="sidebar">
            <h2>Admin Panel</h2>

            <div className="menuItem" onClick={() => setAdminTab("dashboard")}>
              Dashboard
            </div>

            <div className="menuItem" onClick={() => setAdminTab("users")}>
              Users
            </div>

            <div className="menuItem" onClick={() => setAdminTab("groups")}>
              Groups
            </div>

            <div className="menuItem" onClick={() => setAdminTab("broadcast")}>
              Broadcast
            </div>

            <div className="menuItem" onClick={() => setPage("home")}>
              Logout
            </div>
          </div>

          <div className="mainContent">
            {adminTab === "dashboard" && (
              <>
                <div className="banner">
                  <h1>Welcome Shashank</h1>
                  <p>Manage users, groups and send private broadcasts</p>
                </div>

                <div className="topCards">
                  <div className="statCard">
                    <h2>{users.length}</h2>
                    <p>Total Users</p>
                  </div>

                  <div className="statCard">
                    <h2>{groups.length}</h2>
                    <p>Total Groups</p>
                  </div>

                  <div className="statCard">
                    <h2>{messages.length}</h2>
                    <p>Total Messages</p>
                  </div>

                  <div className="statCard">
                    <h2>
                      <span className="online"></span>LIVE
                    </h2>
                    <p>Server Status</p>
                  </div>
                </div>
              </>
            )}

            {adminTab === "users" && (
              <div className="messageBox">
                <h2>Registered Users</h2>

                {users.length === 0 ? (
                  <p style={{ marginTop: "15px", color: "lightgray" }}>
                    No Users Yet
                  </p>
                ) : (
                  users.map((user, index) => (
                    <div className="message" key={index}>
                      <h4>{user.name}</h4>
                      <p>{user.email}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {adminTab === "groups" && (
              <div className="messageBox">
                <h2>Create Group</h2>

                <input
                  className="input"
                  placeholder="Enter Group Name"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                />

                <h3 style={{ marginTop: "20px" }}>Select Members</h3>

                {users.length === 0 ? (
                  <p style={{ marginTop: "15px", color: "lightgray" }}>
                    No users available. Create users first.
                  </p>
                ) : (
                  users.map((user, index) => (
                    <label className="message" key={index} style={{ display: "block" }}>
                      <input
                        type="checkbox"
                        checked={groupMembers.includes(user.email)}
                        onChange={() => toggleGroupMember(user.email)}
                        style={{ marginRight: "10px" }}
                      />
                      {user.name} - {user.email}
                    </label>
                  ))
                )}

                <button className="btn" onClick={createGroup}>
                  Create Group
                </button>

                <div className="messageBox" style={{ marginTop: "20px" }}>
                  <h2>Existing Groups</h2>

                  {groups.length === 0 ? (
                    <p style={{ marginTop: "15px", color: "lightgray" }}>
                      No Groups Yet
                    </p>
                  ) : (
                    groups.map((group) => (
                      <div className="message" key={group.id}>
                        <h4>⭐ {group.name}</h4>
                        <p>{group.members.length} Members</p>
                        <small>{group.members.join(", ")}</small>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {adminTab === "broadcast" && (
              <div className="messageBox">
                <h2>Send Message</h2>

                <select
                  className="input"
                  value={sendType}
                  onChange={(e) => setSendType(e.target.value)}
                >
                  <option value="all">Send to All Users</option>
                  <option value="user">Send to Individual User</option>
                  <option value="multiple">Send to Multiple Users</option>
                  <option value="group">Send to Group</option>
                </select>

                {sendType === "user" && (
                  <select
                    className="input"
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                  >
                    <option value="">Select User</option>
                    {users.map((user, index) => (
                      <option key={index} value={user.email}>
                        {user.name} - {user.email}
                      </option>
                    ))}
                  </select>
                )}

                {sendType === "multiple" && (
                  <div className="messageBox" style={{ marginTop: "20px" }}>
                    <h3>Select Multiple Users</h3>

                    {users.length === 0 ? (
                      <p style={{ marginTop: "15px", color: "lightgray" }}>
                        No users available
                      </p>
                    ) : (
                      users.map((user, index) => (
                        <label
                          className="message"
                          key={index}
                          style={{ display: "block", marginBottom: "10px" }}
                        >
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.email)}
                            onChange={() => toggleSelectedUser(user.email)}
                            style={{ marginRight: "10px" }}
                          />
                          {user.name} - {user.email}
                        </label>
                      ))
                    )}
                  </div>
                )}

                {sendType === "group" && (
                  <select
                    className="input"
                    value={selectedGroup}
                    onChange={(e) => setSelectedGroup(e.target.value)}
                  >
                    <option value="">Select Group</option>
                    {groups.map((group) => (
                      <option key={group.id} value={group.name}>
                        {group.name}
                      </option>
                    ))}
                  </select>
                )}

                <textarea
                  className="input"
                  placeholder="Type Message..."
                  value={adminMsg}
                  onChange={(e) => setAdminMsg(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  rows="4"
                />

                <button className="btn" onClick={sendMessage}>
                  Send Message
                </button>

                <button className="btn" style={{ background: "red" }} onClick={clearMessages}>
                  Clear Messages
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {page === "userDashboard" && (
        <div className="dashboardLayout">
          <div className="sidebar">
            <h2>User Panel</h2>

            <div className="menuItem" onClick={() => setUserTab("inbox")}>
              Inbox ({userMessages.length})
            </div>

            <div className="menuItem" onClick={() => setUserTab("notifications")}>
              Notifications
            </div>

            <div className="menuItem" onClick={() => setPage("home")}>
              Logout
            </div>
          </div>

          <div className="mainContent">
            <div className="banner">
              <h1>Hello {currentUser?.name}</h1>
              <p>View secure messages from Shashank only</p>
            </div>

            {userGroups.length > 0 && (
              <div className="messageBox" style={{ marginBottom: "20px" }}>
                <h2>Your Groups</h2>
                {userGroups.map((group) => (
                  <div className="message" key={group.id}>
                    <h4>⭐ {group.name}</h4>
                    <p>You are a member of this group</p>
                  </div>
                ))}
              </div>
            )}

            {userTab === "inbox" && (
              <div className="messageBox">
                <h2>My Messages</h2>

                {userMessages.length === 0 ? (
                  <p style={{ marginTop: "20px", color: "lightgray" }}>
                    No Messages Yet
                  </p>
                ) : (
                  userMessages.map((msg) => (
                    <div className="message" key={msg.id}>
                      <div className="profileCircle">
                        {msg.sender.charAt(0)}
                      </div>

                      <h4>{msg.sender}</h4>
                      <p>{msg.text}</p>

                      <small>
                        {msg.time} |{" "}
                        {msg.type === "all"
                          ? "All Users"
                          : msg.type === "user"
                          ? "Private Message"
                          : msg.type === "multiple"
                          ? "Selected Members"
                          : `Group: ${msg.targetGroup}`}
                      </small>
                    </div>
                  ))
                )}
              </div>
            )}

            {userTab === "notifications" && (
              <div className="messageBox">
                <h2>Notifications</h2>

                {userMessages.length === 0 ? (
                  <p style={{ marginTop: "20px", color: "lightgray" }}>
                    No notifications yet
                  </p>
                ) : (
                  userMessages.map((msg) => (
                    <div className="message" key={msg.id}>
                      <h4>
                        {msg.type === "group"
                          ? `⭐ New group message: ${msg.targetGroup}`
                          : msg.type === "user"
                          ? "🔒 New private message"
                          : msg.type === "multiple"
                          ? "👥 New selected members message"
                          : "📢 New broadcast message"}
                      </h4>

                      <p>{msg.text}</p>
                      <small>{msg.time}</small>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="footer">Secure Private Broadcast System © 2026</div>
    </div>
  );
}

export default App;