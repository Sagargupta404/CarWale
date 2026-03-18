
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";

import Footer from "@/components/Contact/Footer";
import { SessionWrapper } from "@/components/sessionWraper";




export const metadata = {
  title: "Carwale",
  description: "selling and buying cars made easy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
       
      >
        <SessionWrapper>
        <Navbar/>
        
        {children}
       <Footer/>
       </SessionWrapper>
      </body>
    </html>
  );
}
