import { PageTransition } from "@/components/PageTransition";
import Home from "@/pages/Home";

export default function HomePage() {
  return (
    <PageTransition>
      <Home />
    </PageTransition>
  );
}
