
import Banner from "@/components/home/banner/index";
import FlashSale from "@/components/home/flashSale/index";
import Category from "@/components/home/category/index";
import BestSelling from "@/components/home/bestSelling/index";
import ExploreProduct from "@/components/home/exploreProduct/index";
import Experience from "@/components/home/experience/index";
import NewArrival from "@/components/home/newArrival/index";
import CustomerService from "@/components/home/customerService/index";


export default function Home() {
  return (
  <>
  
    <Banner/>
    <FlashSale/>
    <Category/>   
    <BestSelling/>
    <Experience/>
    <ExploreProduct/>
    <NewArrival/>
    <CustomerService/>
 
   
  </>
  );
}
