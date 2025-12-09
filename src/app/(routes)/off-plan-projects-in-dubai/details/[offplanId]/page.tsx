import DetailPage from "@/src/view/offPlans/detailPage";
import { Metadata } from "next";
import { getPropertyById } from "@/src/api/offPlans";

type Props = {
  params: { offplanId: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offplanId = params.offplanId;
  
  try {
    const res = await getPropertyById(offplanId);
    const property = res?.projects?.[0];
    
    if (property) {
      const title = property.name || property.title || property.project_name || "Off-Plan Project in Dubai";
      const description = property.description || 
        `${title} - Premium off-plan project in ${property.location || 'Dubai'}. ${property.bedrooms ? `${property.bedrooms} bedrooms, ` : ''}${property.bathrooms ? `${property.bathrooms} bathrooms. ` : ''}${property.price ? `Starting from: AED ${property.price.toLocaleString()}` : 'Price on request'}`;
      const image = property.photos?.[0] || property.images?.[0] || '/images/logo.png';
      
      return {
        title: `${title} | Off-Plan Projects in Dubai | Rafaz Properties`,
        description,
        openGraph: {
          title: `${title} | Rafaz Properties`,
          description,
          url: `https://rafazproperties.ae/off-plan-projects-in-dubai/details/${offplanId}`,
          siteName: 'Rafaz Properties',
          images: [
            {
              url: image.startsWith('http') ? image : `https://rafazproperties.ae${image}`,
              width: 1200,
              height: 630,
              alt: title,
            },
          ],
          type: 'website',
        },
        twitter: {
          card: 'summary_large_image',
          title: `${title} | Rafaz Properties`,
          description,
          images: [image.startsWith('http') ? image : `https://rafazproperties.ae${image}`],
        },
      };
    }
  } catch (error) {
    console.error('Error generating metadata:', error);
  }
  
  return {
    title: "Off-Plan Project Details | Rafaz Properties",
    description: "Discover premium off-plan projects in Dubai with Rafaz Properties.",
    openGraph: {
      title: "Off-Plan Project Details | Rafaz Properties",
      description: "Discover premium off-plan projects in Dubai with Rafaz Properties.",
      url: `https://rafazproperties.ae/off-plan-projects-in-dubai/details/${offplanId}`,
      siteName: 'Rafaz Properties',
      images: [
        {
          url: 'https://rafazproperties.ae/images/logo.png',
          width: 1200,
          height: 630,
          alt: 'Rafaz Properties - Dubai Luxury Real Estate',
        },
      ],
    },
  };
}

export default function OffPlaneDetails({ params }: Props) {
  const offplanId = params.offplanId;
  return (
    <div>
      <DetailPage id={offplanId} />
    </div>
  );
}
