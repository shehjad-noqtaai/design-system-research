import Image from "next/image";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./components/card";
import FreeLifetimeMaintenance from "./components/FreeLifetimeMaintenance";
import CustomerReviews from "./components/CustomerReviews";
import FAQ from "./components/FAQ";
import EasyMaintenanceProcess from "./components/EasyMaintenanceProcess";

export default function Home() {
  return (
    <div className="w-full">
    <FreeLifetimeMaintenance />
    <EasyMaintenanceProcess />
    <CustomerReviews />
    <FAQ />
  </div>
  );
}
