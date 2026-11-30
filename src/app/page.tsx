import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { Manifesto } from "@/components/sections/Manifesto";
import { Systems } from "@/components/sections/Systems";
import { Portfolio } from "@/components/sections/Portfolio";
import { Facility } from "@/components/sections/Facility";
import { Standards } from "@/components/sections/Standards";
import { Engineering } from "@/components/sections/Engineering";
import { CircularityFlow } from "@/components/sections/CircularityFlow";
import { Proof } from "@/components/sections/Proof";
import { Certifications } from "@/components/sections/Certifications";
import { Philosophy } from "@/components/sections/Philosophy";
import { Story } from "@/components/sections/Story";
import { Inquire } from "@/components/sections/Inquire";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Ticker />
      <Manifesto />
      <Systems />
      <Portfolio />
      <Facility />
      <Standards />
      <Engineering />
      <CircularityFlow />
      <Proof />
      <Certifications />
      <Philosophy />
      <Story />
      <Inquire />
    </div>
  );
}
