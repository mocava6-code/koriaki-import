import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { VehicleSelector } from "@/components/VehicleSelector";
import { HomeCatalog } from "@/components/HomeCatalog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MobileBottomNav } from "@/components/MobileBottomNav";

export default function Home() {
  return <><Nav /><main className="flex-1 pb-20 md:pb-0"><Hero /><VehicleSelector /><HomeCatalog /><Contact /></main><Footer /><WhatsAppFab /><MobileBottomNav /></>;
}
