'use client'
import BlogList from "@/Components/BlogList";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <ToastContainer theme="dark"/>
      <Header/>
      <main className="flex-1">
        <BlogList/>
      </main>
      <Footer/>
    </div>
    
  )
}
