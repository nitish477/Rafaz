import DetailPage from "@/src/view/rent/detailPage";
import { Metadata } from "next";
import { api } from "@/src/lib/axios";

type Props = {
  params: { buyId: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const buyId = params.buyId;
  
  try {
    // Try to fetch property by name/slug
    const propertyName = buyId.replace(/_/g, ' ');
    const endpoints = [
      `/properties/get_properties_for_main_site?name=${encodeURIComponent(propertyName)}`,
      `/properties/get_properties_for_main_site?title=${encodeURIComponent(propertyName)}`,
      `/properties/get_properties_for_main_site?project_name=${encodeURIComponent(propertyName)}`,
    ];
    
    for (const endpoint of endpoints) {
      try {
        const res = await api.get(endpoint);
        const property = res?.data?.properties?.[0] || res?.data?.property || res?.data?.[0];
        
        if (property) {
          const title = property.name || property.title || property.project_name || "Luxury Property for Rent";
          const description = property.description || 
            `${title} - ${property.property_type || 'Property'} for rent in ${property.location || 'Dubai'}. ${property.bedrooms ? `${property.bedrooms} bedrooms, ` : ''}${property.bathrooms ? `${property.bathrooms} bathrooms. ` : ''}${property.price ? `Price: AED ${property.price.toLocaleString()}` : 'Price on request'}`;
          const image = property.photos?.[0] || property.images?.[0] || '/images/logo.png';
          
          return {
            title: `${title} | Rent Property in Dubai | Rafaz Properties`,
            description,
            openGraph: {
              title: `${title} | Rafaz Properties`,
              description,
              url: `https://rafazproperties.ae/rent/details/${buyId}`,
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
        continue;
      }
    }
  } catch (error) {
    console.error('Error generating metadata:', error);
  }
  
  return {
    title: "Property Details | Rent Property in Dubai | Rafaz Properties",
    description: "Discover luxury properties for rent in Dubai with Rafaz Properties.",
    openGraph: {
      title: "Property Details | Rafaz Properties",
      description: "Discover luxury properties for rent in Dubai with Rafaz Properties.",
      url: `https://rafazproperties.ae/rent/details/${buyId}`,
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

export default function RentDetails({ params }: Props) {
  const buyId = params.buyId;
  return (
    <div>
      <DetailPage id={buyId} />
    </div>
  );
}
