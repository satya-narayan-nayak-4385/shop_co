import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Shop from "@/components/Shop";
import NewArrivals from "@/components/NewArrivals";
import TopSelling from "@/components/TopSelling";
import Customer from "@/components/Customer";
import Offer from "@/components/Offer";

export default function Home() {
  return (
    <>
      <Header />
      <Shop />
      <NewArrivals />
      <TopSelling />
      <Customer />
      <Offer />
      <Footer />
    </>
  );
}
