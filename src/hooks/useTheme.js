import React from "react";
function changeTheme(theme, setTheme) {
  const newTheme = theme === "light" ? "dark" : "light";

  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);

  console.log(newTheme);
}

export default changeTheme;
