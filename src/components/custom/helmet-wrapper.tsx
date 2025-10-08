import React from "react";
import { Helmet } from "react-helmet";

interface HelmetWrapperProps {
  title: string;
  description?: string;
}

const HelmetWrapper: React.FC<HelmetWrapperProps> = ({ title, description }) => {
  const siteName = "Sensic"; // your app/site name
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
};

export default HelmetWrapper;
