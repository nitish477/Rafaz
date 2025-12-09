import DetailPage from "@/src/view/buy/detailPage";
import { Metadata } from "next";
import { getAllBuyPropertiesById } from "@/src/api/buy";

type Props = {
  params: { buyId: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const buyId = params.buyId;
  
  try {
    const res = await getAllBuyPropertiesById(buyId);
    const property = res?.properties?.[0];
    
    if (property) {
      const title = property.name || property.title || property.project_name || "Luxury Property for Sale";
      const description = property.description || 
        `${title} - ${property.property_type || 'Property'} for sale in ${property.location || 'Dubai'}. ${property.bedrooms ? `${property.bedrooms} bedrooms, ` : ''}${property.bathrooms ? `${property.bathrooms} bathrooms. ` : ''}${property.price ? `Price: AED ${property.price.toLocaleString()}` : 'Price on request'}`;
      const image = property.photos?.[0] || property.images?.[0] || '/images/logo.png';
      
      return {
        title: `${title} | Buy Property in Dubai | Rafaz Properties`,
        description,
        openGraph: {
          title: `${title} | Rafaz Properties`,
          description,
          url: `https://rafazproperties.ae/buy/details/${buyId}`,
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
    title: "Property Details | Buy Property in Dubai | Rafaz Properties",
    description: "Discover luxury properties for sale in Dubai with Rafaz Properties.",
    openGraph: {
      title: "Property Details | Rafaz Properties",
      description: "Discover luxury properties for sale in Dubai with Rafaz Properties.",
      url: `https://rafazproperties.ae/buy/details/${buyId}`,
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

export default function BuyDetails({ params }: Props) {
  const buyId = params.buyId;
  return (
    <div>
      <DetailPage id={buyId} />
    </div>
  );
}
