import { Hero } from "@/components/sections/Hero";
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
import { CallToAction } from "@/components/sections/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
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
      <CallToAction />
    </>
  );
}
