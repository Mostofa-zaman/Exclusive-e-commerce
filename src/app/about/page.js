import AboutBanner from "@/components/about/aboutBanner/index";
import StatsSection from "@/components/common/StatsSection";
import CoustomerService from "@/components/home/customerService/index";

export default function About() {
  return (
    <div className="min-w-0 overflow-x-clip">
      <AboutBanner />
      <StatsSection />
      <CoustomerService />
    </div>
  );
}
