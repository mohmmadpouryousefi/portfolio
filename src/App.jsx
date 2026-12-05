import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";
import "./styles/extras.css";

// The blog and admin pages need the separate API server (see /server).
// They are code-split so they never weigh on the main portfolio page.
const Blog = lazy(() => import("./pages/blog"));
const BlogPost = lazy(() => import("./pages/blogPost"));
const Login = lazy(() => import("./pages/admin/Login"));
const BlogEditor = lazy(() => import("./pages/admin/BlogEditor"));

function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Footer />
      <BackToTop />
    </main>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/admin/login" element={<Login />} />
            <Route
              path="/admin/blog/new"
              element={
                <ProtectedRoute>
                  <BlogEditor />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
