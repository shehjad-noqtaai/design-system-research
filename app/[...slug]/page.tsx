import { Metadata } from 'next';
import FreeLifetimeMaintenance from '../components/FreeLifetimeMaintenance';
import EasyMaintenanceProcess from '../components/EasyMaintenanceProcess';
import CustomerReviews from '../components/CustomerReviews';
import FAQ from '../components/FAQ';

export const metadata: Metadata = {
  title: "Tires that Last | enTireLife™ Package Included at Belle Tire",
};

export default function CatchAllPage() {
  return (
    <div className="w-full">
      <FreeLifetimeMaintenance />
      <EasyMaintenanceProcess />
      <CustomerReviews />
      <FAQ />
    </div>
  );
}
