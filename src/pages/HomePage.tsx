import React from 'react';
import { ConceptEnterprise } from '../components/concepts/ConceptEnterprise';
import { useSEO } from '../utils/seo';

export const HomePage: React.FC = () => {
  useSEO({
    title: 'ZisanTech Solutions | Enterprise SAP S/4HANA & IT Consulting',
    description: 'Enterprise SAP S/4HANA implementations, RISE with SAP cloud integration, clean-core IT solutions, and hands-on SAP training by ZisanTech Solutions.',
    canonicalPath: '/'
  });
  return <ConceptEnterprise />;
};
