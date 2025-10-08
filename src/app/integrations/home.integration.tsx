"use client";


import HelmetWrapper from "@/components/custom/helmet-wrapper";

import { IntegrationTable } from "@/components/integration/table/integration-table";

const IntegrationScreen: React.FC = () => {

  return (
    <>
      <HelmetWrapper title="Integrations" description="Manage your automation integrations" />
      <IntegrationTable />

    </>
  );
};

export default IntegrationScreen;
