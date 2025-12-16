"use client";
import Image from "next/image";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Heart, Bed, Bath, SquareGanttChart, ChevronRight, Building2, Calendar, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import LeadFormButton from "./LeadFormButton";

// Amenity code to name mapping
const AMENITY_NAMES: Record<string, string> = {
  'PR': 'Pool',
  'PG': 'Parking',
  'SE': 'Security',
  'SP': 'Spa',
  'SY': 'Gym',
  'DN': 'Dining',
  'PP': 'Private Pool',
  'PB': 'Private Beach',
  'LG': 'Lagoon',
  'GR': 'Garden',
  'PL': 'Playground',
  'SC': 'Shopping Center',
  'HT': 'Hotel',
  'SC': 'School',
  'HP': 'Hospital',
};

interface PropertyCardProps {
  photos: string;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  propertyId: string;
  onClick?: () => void;
  showLeadButton?: boolean;
  // Additional details
  sizeMin?: number;
  sizeMax?: number;
  bedroomMin?: number;
  bedroomMax?: number;
  propertyTypes?: string[];
  developer?: string;
  handoverTime?: string;
  amenities?: string[];
  totalUnits?: number;
  totalFloors?: number;
  projectStatus?: string;
}

export function PropertyCard({
  photos,
  title,
  location,
  price,
  bedrooms,
  bathrooms,
  area,
  propertyId,
  onClick,
  showLeadButton = false,
  sizeMin,
  sizeMax,
  bedroomMin,
  bedroomMax,
  propertyTypes,
  developer,
  handoverTime,
  amenities,
  totalUnits,
  totalFloors,
  projectStatus,
}: PropertyCardProps) {
  // Format size range
  const formatSizeRange = () => {
    // Don't show if both are 0
    if (sizeMin === 0 && sizeMax === 0) return null;
    if (sizeMin && sizeMax && sizeMin > 0 && sizeMax > 0 && sizeMin !== sizeMax) {
      return `${sizeMin.toLocaleString()} - ${sizeMax.toLocaleString()} sqft`;
    } else if (sizeMin && sizeMin > 0) {
      return `From ${sizeMin.toLocaleString()} sqft`;
    } else if (sizeMax && sizeMax > 0) {
      return `Up to ${sizeMax.toLocaleString()} sqft`;
    }
    return null;
  };

  // Format bedroom range
  const formatBedroomRange = () => {
    // Don't show if min is 0 or both are 0
    if (bedroomMin === 0 && bedroomMax === 0) return null;
    if (bedroomMin === 0 && bedroomMax !== undefined && bedroomMax > 0) {
      return `Up to ${bedroomMax} BR`;
    }
    if (bedroomMin !== undefined && bedroomMin > 0 && bedroomMax !== undefined && bedroomMax > 0 && bedroomMin !== bedroomMax) {
      return `${bedroomMin} - ${bedroomMax} BR`;
    } else if (bedroomMin !== undefined && bedroomMin > 0) {
      return `From ${bedroomMin} BR`;
    } else if (bedroomMax !== undefined && bedroomMax > 0) {
      return `Up to ${bedroomMax} BR`;
    }
    return null;
  };

  // Format handover date
  const formatHandoverDate = () => {
    if (!handoverTime) return null;
    try {
      const date = new Date(handoverTime);
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return null;
    }
  };

  const sizeRange = formatSizeRange();
  const bedroomRange = formatBedroomRange();
  const handoverDate = formatHandoverDate();

  return (
    <Card 
      className="relative overflow-hidden rounded-lg shadow-sm bg-white p-0 border cursor-pointer hover:shadow-lg transition-shadow duration-300" 
      onClick={onClick}
    >
      <div className="relative w-full h-80">
        <Image
          src={photos}
          alt={title}
          fill
          className="rounded-lg object-cover"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-[#D4B88C] text-white px-3 py-1 rounded-lg text-xs font-light tracking-wider uppercase">
            FOR SALE
          </span>
          <span className="bg-white text-gray-800 px-3 py-1 rounded-lg text-xs font-light tracking-wider uppercase">
            AVAILABLE
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 text-white rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            // Add favorite logic here
          }}
        >
          <Heart className="w-7 h-7 " />
          <span className="sr-only">Add to favorites</span>
        </Button>
      </div>
      <CardContent className="grid gap-2 px-4 py-3">
        <div className="flex items-center justify-between">
          <h3
            className="text-lg font-light text-[#1A202C] tracking-wide line-clamp-1"
            title={title}
          >
            {title}
          </h3>
        </div>

        <p className="text-sm text-primary uppercase font-light tracking-wider">
          {location}
        </p>
        <p className="text-xl font-light text-[#1A202C] tracking-wide">
          {price}
        </p>

        {/* Property Types - Always show if available */}
        {propertyTypes && propertyTypes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {propertyTypes.map((type, index) => (
              <span
                key={index}
                className="bg-[#D4B88C]/20 text-[#8B6914] px-2.5 py-1 rounded-md text-xs font-medium tracking-wide uppercase border border-[#D4B88C]/30"
              >
                {type}
              </span>
            ))}
          </div>
        )}

        {/* Additional Details Section */}
        {(sizeRange || bedroomRange || (totalUnits && totalUnits > 0) || (totalFloors && totalFloors > 0) || amenities?.length) && (
          <div className="space-y-2 mt-3 pt-3 border-t border-gray-100">
            {/* Size and Bedroom Range */}
            {(sizeRange || bedroomRange || (totalFloors && totalFloors > 0) || (totalUnits && totalUnits > 0)) && (
              <div className="flex flex-wrap items-center gap-4 text-gray-700 text-xs font-medium">
                {sizeRange && (
                  <div className="flex items-center gap-1.5">
                    <SquareGanttChart className="w-4 h-4 text-[#D4B88C]" />
                    <span className="font-medium">{sizeRange}</span>
                  </div>
                )}
                {bedroomRange && (
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-[#D4B88C]" />
                    <span className="font-medium">{bedroomRange}</span>
                  </div>
                )}
                {totalFloors && totalFloors > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#D4B88C]" />
                    <span className="font-medium">{totalFloors} Floors</span>
                  </div>
                )}
                {totalUnits && totalUnits > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D4B88C]" />
                    <span className="font-medium">{totalUnits} Units</span>
                  </div>
                )}
              </div>
            )}

            {/* Amenities - Show first 4 */}
            {amenities && amenities.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {amenities.slice(0, 4).map((amenity, index) => {
                  const amenityName = AMENITY_NAMES[amenity] || amenity;
                  return (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium border border-blue-100"
                    >
                      {amenityName}
                    </span>
                  );
                })}
                {amenities.length > 4 && (
                  <span className="text-gray-500 text-xs font-light self-center">
                    +{amenities.length - 4} more
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Standard Details - Completely hidden if all values are 0 or invalid */}
        {(() => {
          const bedroomsNum = Number(bedrooms);
          const bathroomsNum = Number(bathrooms);
          
          // Strict validation - must be a valid number greater than 0
          const hasValidBedrooms = bedrooms != null && !isNaN(bedroomsNum) && bedroomsNum > 0;
          const hasValidBathrooms = bathrooms != null && !isNaN(bathroomsNum) && bathroomsNum > 0;
          const hasValidArea = area && 
            area !== "N/A" && 
            area !== "0" && 
            area !== 0 && 
            String(area).trim() !== "" &&
            !String(area).includes("0 sq") &&
            !String(area).includes("0 sqft") &&
            Number(String(area).replace(/[^0-9.]/g, '')) > 0;
          
          // Return null (render nothing) if no valid values
          if (!hasValidBedrooms && !hasValidBathrooms && !hasValidArea) {
            return null;
          }
          
          // Build array of valid items to render
          const itemsToRender = [];
          if (hasValidBedrooms) {
            itemsToRender.push(
              <div key="bedrooms" className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{bedroomsNum}</span>
              </div>
            );
          }
          if (hasValidBathrooms) {
            itemsToRender.push(
              <div key="bathrooms" className="flex items-center gap-1">
                <Bath className="w-4 h-4" />
                <span>{bathroomsNum}</span>
              </div>
            );
          }
          if (hasValidArea) {
            itemsToRender.push(
              <div key="area" className="flex items-center gap-1">
                <SquareGanttChart className="w-4 h-4" />
                <span>{area}</span>
              </div>
            );
          }
          
          // Only render if we have items
          return itemsToRender.length > 0 ? (
            <div className="flex items-end gap-11 text-gray-600 text-sm mt-2 font-light">
              {itemsToRender}
            </div>
          ) : null;
        })()}

        {/* Developer, Status, and Handover Info */}
        {(developer || handoverDate || projectStatus) && (
          <div className="flex flex-col gap-1.5 text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100">
            {developer && (
              <div className="flex items-center gap-1.5">
                <span className="font-medium text-gray-700">Developer:</span>
                <span className="font-light">{developer}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              {projectStatus && projectStatus !== 'ACTIVE' && (
                <span className={`font-medium px-2 py-0.5 rounded ${
                  'bg-gray-100 text-gray-700'
                }`}>
                  {projectStatus}
                </span>
              )}
              {handoverDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  <span className="font-light">Handover: {handoverDate}</span>
                </div>
              )}
            </div>
          </div>
        )}
        
        {showLeadButton && (
          <div className="mt-3" onClick={(e) => e.stopPropagation()}>
            <LeadFormButton 
              variant="compact" 
              source="Property Card"
              propertyId={propertyId}
              className="w-full h-8 text-xs"
            >
              Enquire Now
            </LeadFormButton>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface BlogCardProps {
  imageSrc: string;
  date: string;
  title: string;
  description: string;
  href: string;
}

export function BlogCard({
  imageSrc,
  date,
  title,
  description,
  href,
}: BlogCardProps) {
  return (
    <motion.div
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-sm overflow-hidden group min-h-[550px] max-h-[550px]"
    >
      <div className="relative h-80 w-full overflow-hidden">
        <div
          className="h-full w-full bg-center bg-cover transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundImage: `url('${imageSrc}')`,
          }}
        />
      </div>
      <div className="px-4 py-6 text-left">
        <p className="text-sm text-gray-500 mb-2 text-left font-extralight">
          {date}
        </p>
        <h3 className="text-lg font-extralight text-gray-800 mb-2 line-clamp-2 tracking-wide">
          {title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3 font-extralight leading-relaxed">
          {description}
        </p>
        <motion.a
          href={href}
          whileHover={{ x: 5 }}
          className="inline-flex items-center font-extralight tracking-wider hover:underline text-[#dbbb90] uppercase"
        >
          READ MORE
          <ChevronRight size={15} />
        </motion.a>
      </div>
    </motion.div>
  );
}
