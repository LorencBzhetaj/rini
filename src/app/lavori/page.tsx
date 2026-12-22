import { serviceMetadata } from "@/lib/serviceMetadata";
import ProjectIndex from "@/components/ProjectIndex";

export const metadata = serviceMetadata(
  "Lavori in cartongesso e LED a Busca e Cuneo",
  "Alcuni lavori di M.B Cartongesso: controsoffitti, pareti TV, frame LED e illuminazione lineare in cartongesso. Oltre 10 anni e 200+ progetti a Busca e Cuneo.",
  "lavori",
);

export default function Page() {
  return <ProjectIndex />;
}
