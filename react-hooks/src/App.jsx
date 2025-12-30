// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);
//   const [show, setShow] = useState(true);

//   // Task 9: Theme Switcher
//   const [darkMode, setDarkMode] = useState(false);

//   // Counter form background color
//   const [formColor, setFormColor] = useState("#f0f0f0");

//   // Task 4: Independent text color
//   const [textColor, setTextColor] = useState("black");

//   // Task 6: Character Counter
//   const [text, setText] = useState("");

//   // Task 7: Enable / Disable Button
//   const [isChecked, setIsChecked] = useState(false);

//   // Task 8: Like Button
//   const [likes, setLikes] = useState(0);
//   const [liked, setLiked] = useState(false);

//   let num = 1;

//   const increaseCount = (num) => setCount(count + num);
//   const decreaseCount = (num) => setCount(count - num);

//   const handleLike = () => {
//     if (!liked) {
//       setLikes(likes + 1);
//       setLiked(true);
//     } else {
//       setLikes(likes - 1);
//       setLiked(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         padding: "20px",
//         minHeight: "100vh",
//         backgroundColor: darkMode ? "#121212" : "#ffffff",
//         color: darkMode ? "#ffffff" : "#000000",
//       }}
//     >
//       {/* Theme Toggle */}
//       <button onClick={() => setDarkMode(!darkMode)}>
//         {darkMode ? "Light Mode" : "Dark Mode"}
//       </button>

//       <br /><br />

//       <button onClick={() => setShow(!show)} type="button">
//         {show ? "Hide" : "Show"}
//       </button>
//       <br />

//       {show && (
//         <>
//           {/* Counter */}
//           <div
//             style={{
//               padding: "20px",
//               backgroundColor: formColor,
//               borderRadius: "10px",
//               display: "inline-block",
//               marginTop: "10px",
//             }}
//           >
//             <button onClick={() => increaseCount(num)}>+</button>
//             <span style={{ fontWeight: "bold", margin: "0 10px" }}>
//               {count}
//             </span>
//             <button
//               disabled={count === 0 || count - num < 0}
//               onClick={() => decreaseCount(num)}
//             >
//               -
//             </button>

//             <div style={{ marginTop: "20px" }}>
//               <label>Change Counter Form Color: </label>
//               <input
//                 type="text"
//                 placeholder="red / green / #ff0000"
//                 onChange={(e) => setFormColor(e.target.value)}
//               />
//             </div>
//           </div>

//           {/* Task 4 */}
//           <div style={{ marginTop: "30px" }}>
//             <h2>Change Text Color</h2>
//             <p style={{ color: textColor }}>This text changes color</p>
//             <input
//               type="text"
//               placeholder="red / green / #ff0000"
//               onChange={(e) => setTextColor(e.target.value)}
//             />
//           </div>

//           {/* Task 6 */}
//           <div style={{ marginTop: "30px" }}>
//             <h2>Character Counter</h2>
//             <input
//               type="text"
//               placeholder="Type something..."
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//             />
//             <p>Characters: {text.length}</p>
//           </div>

//           {/* Task 7 */}
//           <div style={{ marginTop: "30px" }}>
//             <h2>Enable / Disable Button</h2>
//             <label>
//               <input
//                 type="checkbox"
//                 checked={isChecked}
//                 onChange={(e) => setIsChecked(e.target.checked)}
//               />
//               Accept Terms
//             </label>
//             <br />
//             <button disabled={!isChecked}>Submit</button>
//           </div>

//           {/* Task 8 */}
//           <div style={{ marginTop: "30px" }}>
//             <h2>Simple Like Button</h2>
//             <button onClick={handleLike}>
//               {liked ? "Liked" : "Like"}
//             </button>
//             <p>Likes: {likes}</p>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import "./App.css";

function App() {
  // 🔹 User array (username & password)
  const users = [
    { username: "admin", password: "admin123" },
    { username: "shruti", password: "shruti123" },
  ];

  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  // Theme
  const [darkMode, setDarkMode] = useState(false);

  // 🔹 Login states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Other tasks
  const [formColor, setFormColor] = useState("#f0f0f0");
  const [textColor, setTextColor] = useState("black");
  const [text, setText] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLogin = () => {
    const userExists = users.find(
      (u) => u.username === username && u.password === password
    );
    if (userExists) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
      }}
    >
      {/* Theme Switcher */}
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <hr />

      {/* 🔹 Login / Logout using user array */}
      {!isLoggedIn ? (
        <div>
          <h3>Login</h3>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <button onClick={handleLogin}>Login</button>
          <p>Please Login</p>
        </div>
      ) : (
        <div>
          <button onClick={handleLogout}>Logout</button>
          <p>Welcome User</p>
        </div>
      )}

      <hr />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show && (
        <>
          {/* Counter */}
          <div
            style={{
              padding: "20px",
              backgroundColor: formColor,
              borderRadius: "10px",
              marginTop: "10px",
            }}
          >
            <button onClick={() => setCount(count + 1)}>+</button>
            <span style={{ margin: "0 10px" }}>{count}</span>
            <button disabled={count === 0} onClick={() => setCount(count - 1)}>
              -
            </button>

            <br />
            <input
              type="text"
              placeholder="Counter background color"
              onChange={(e) => setFormColor(e.target.value)}
            />
          </div>

          {/* Text Color */}
          <div style={{ marginTop: "20px" }}>
            <p style={{ color: textColor }}>This text changes color</p>
            <input
              type="text"
              placeholder="Text color"
              onChange={(e) => setTextColor(e.target.value)}
            />
          </div>

          {/* Character Counter */}
          <div style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Type here"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <p>Characters: {text.length}</p>
          </div>

          {/* Enable / Disable Button */}
          <div style={{ marginTop: "20px" }}>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
            />{" "}
            Accept Terms
            <br />
            <button disabled={!isChecked}>Submit</button>
          </div>

          {/* Like Button */}
          <div style={{ marginTop: "20px" }}>
            <button
              onClick={() => {
                setLiked(!liked);
                setLikes(liked ? likes - 1 : likes + 1);
              }}
            >
              {liked ? "Liked" : "Like"}
            </button>
            <p>Likes: {likes}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
