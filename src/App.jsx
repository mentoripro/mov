import { Route, Routes } from "react-router-dom";
import Movie from "./pages/Movie";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/movie/:id" element={<Movie />}></Route>
    </Routes>
  )
}

export default App