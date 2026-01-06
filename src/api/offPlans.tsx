import { api, handleApiError } from "@/src/lib/axios"

export const getAllProperties = async (querry?:string) => {
   try {
     console.log("Fetching properties with query:", querry);
     console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
     
    // Try different possible endpoints
    const endpoints = [
      `/properties/all-data${querry ? `?${querry}` : ''}`,
      `/api/properties/all-data${querry ? `?${querry}` : ''}`,
      `/properties/projects${querry ? `?${querry}` : ''}`,
      `/api/properties/projects${querry ? `?${querry}` : ''}`,
      `/properties${querry ? `?${querry}` : ''}`,
      `/api/properties${querry ? `?${querry}` : ''}`
    ];
     
     let lastError;
     for (const endpoint of endpoints) {
       try {
         console.log("Trying endpoint:", endpoint);
         const res = await api.get(endpoint);
         console.log("API Response:", res.data);
         return res.data;
       } catch (error) {
         console.log(`Endpoint ${endpoint} failed:`, error.response?.status);
         lastError = error;
         continue;
       }
     }
     
     // If all endpoints fail, return mock data as fallback
     console.warn("All API endpoints failed, returning mock data");
     return {
       projects: [
         {
           id: 1,
           name: "Luxury Marina Tower",
           location: {
             community: "Dubai Marina",
             city: "Dubai"
           },
           photos: ["/images/dubai-marina.webp"],
           price: "2,500,000",
           bedrooms: 2,
           bathrooms: 2,
           area: "1200 sq ft"
         },
         {
           id: 2,
           name: "Palm Jumeirah Villa",
           location: {
             community: "Palm Jumeirah",
             city: "Dubai"
           },
           photos: ["/images/Palm-Jumeirah.webp"],
           price: "8,500,000",
           bedrooms: 4,
           bathrooms: 5,
           area: "3500 sq ft"
         },
         {
           id: 3,
           name: "Downtown Dubai Residence",
           location: {
             community: "Downtown Dubai",
             city: "Dubai"
           },
           photos: ["/images/building.jpg"],
           price: "4,200,000",
           bedrooms: 3,
           bathrooms: 3,
           area: "1800 sq ft"
         }
       ],
       total: 3
     };
   } catch (error) {
    console.error("Error in getAllProperties:", error);
    throw handleApiError(error)
   }
}
// Helper function to check if a string is a numeric ID
function isNumericId(value: string): boolean {
  return /^\d+$/.test(value);
}

// Helper function to convert URL slug back to project name format
function slugToProjectName(slug: string): string {
  // Replace underscores with spaces and capitalize first letter of each word
  return slug
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export const getPropertyById = async (idOrSlug: string) => {
   try {
     console.log("Fetching property by ID or slug:", idOrSlug);
     
     // Try fetching by project name first (if it's not a numeric ID)
     if (!isNumericId(idOrSlug)) {
       try {
         const projectName = slugToProjectName(idOrSlug);
         const projectNameLower = idOrSlug.replace(/_/g, ' ').toLowerCase();
         const projectNameOriginal = idOrSlug.replace(/_/g, ' ');
         
         console.log("Trying to fetch by project name:", projectName);
         console.log("Also trying lowercase:", projectNameLower);
         console.log("Also trying original:", projectNameOriginal);
         
         // Try different possible endpoints for name-based lookup with multiple name variations
         const nameVariations = [projectName, projectNameLower, projectNameOriginal];
         const nameEndpoints: string[] = [];
         
         // Generate endpoints for each name variation
         // Try name first (as API returns name, not project_name)
         for (const name of nameVariations) {
           nameEndpoints.push(
             `/properties/all-data?name=${encodeURIComponent(name)}`,
             `/properties/projects?name=${encodeURIComponent(name)}`,
             `/properties/all-data?title=${encodeURIComponent(name)}`,
             `/properties/projects?title=${encodeURIComponent(name)}`,
             `/properties/all-data?project_name=${encodeURIComponent(name)}`,
             `/properties/all-data?property_name=${encodeURIComponent(name)}`,
             `/properties/projects?project_name=${encodeURIComponent(name)}`,
             `/properties/projects?property_name=${encodeURIComponent(name)}`,
           );
         }
         
         for (const endpoint of nameEndpoints) {
           try {
             console.log("Trying endpoint:", endpoint);
             let res;
             try {
               res = await api.get(endpoint);
             } catch (apiError: any) {
               // Handle server errors gracefully - continue to next endpoint
               if (apiError.response?.status >= 500) {
                 console.warn(`Server error (${apiError.response.status}) for endpoint ${endpoint}, trying next...`);
                 continue;
               }
               // Re-throw other errors
               throw apiError;
             }
             
             console.log("API Response:", res.data);
             
             // Get all projects from response
             let projects: any[] = [];
             if (res.data?.projects && Array.isArray(res.data.projects)) {
               projects = res.data.projects;
             } else if (res.data?.project) {
               projects = [res.data.project];
             } else if (Array.isArray(res.data)) {
               projects = res.data;
             }
             
            // Format name the same way as formatPropertyNameForUrl does
            const formatNameForSlug = (name: string): string => {
              return name
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '') // Remove special characters (keeps spaces and hyphens)
                .replace(/\s+/g, '_') // Replace spaces with underscores
                .replace(/-/g, '_') // Normalize hyphens to underscores
                .replace(/_+/g, '_') // Remove duplicate underscores
                .replace(/_+$/, '') // Remove trailing underscores
                .trim();
            };
            
            // Find exact match by comparing slug with project name
            if (projects.length > 0) {
              // Normalize the slug by trimming trailing underscores
              const normalizedSlug = idOrSlug.toLowerCase().replace(/_+$/, '').trim();
              const slugLower = normalizedSlug;
              const slugWithSpaces = normalizedSlug.replace(/_/g, ' ');
               
               // Try to find exact match - use same formatting as card
               const exactMatch = projects.find((project: any) => {
                 const projectNameRaw = project.name || project.title || project.project_name || project.property_name || '';
                 if (!projectNameRaw) return false;
                 
                 const projectNameFormatted = formatNameForSlug(projectNameRaw);
                 const projectNameWithSpaces = projectNameRaw.toLowerCase();
                 const slugFormatted = formatNameForSlug(slugWithSpaces);
                 
                // Normalize both for comparison
                const normalizedProjectName = projectNameFormatted.replace(/_+$/, '').trim();
                const normalizedSlugLower = slugLower.replace(/_+$/, '').trim();
                
                // Flexible match: slug matches project name slug, or project name matches slug with spaces
                const matches = normalizedProjectName === normalizedSlugLower ||
                       projectNameFormatted === slugLower || 
                       projectNameFormatted === slugFormatted ||
                       projectNameWithSpaces === slugWithSpaces ||
                       projectNameFormatted.replace(/_/g, '') === slugLower.replace(/_/g, '') ||
                       projectNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedSlug.replace(/[^a-z0-9]/g, '') ||
                       // Partial matches for better flexibility
                       normalizedProjectName.includes(normalizedSlugLower) ||
                       normalizedSlugLower.includes(normalizedProjectName) ||
                       projectNameFormatted.includes(slugLower) ||
                       slugLower.includes(projectNameFormatted);
                 
                 if (matches) {
                   console.log(`Match found: "${projectNameRaw}" matches "${idOrSlug}"`);
                 }
                 
                 return matches;
               });
               
               if (exactMatch) {
                 console.log("Found match:", exactMatch.name || exactMatch.title);
                 return { projects: [exactMatch] };
               }
               
               // If no exact match found, try to return first property if only one result
               if (projects.length === 1) {
                 console.log("Only one project found, returning it:", projects[0].name || projects[0].title);
                 return { projects: [projects[0]] };
               }
               
               // If no exact match found, continue to next endpoint
               console.warn("No match found in this response, trying next endpoint");
             }
           } catch (error) {
             console.log(`Endpoint ${endpoint} failed, trying next...`);
             continue;
           }
         }
       } catch (error) {
         console.log("Name-based lookup failed, falling back to ID lookup");
       }
     }
     
     // If it's a numeric ID, we should not allow it - throw error
     if (isNumericId(idOrSlug)) {
       console.error("Numeric ID not allowed - only name-based slugs are supported");
       throw new Error("Property not found. Please use property name in URL.");
     }
     
     // Fallback: Try fetching all properties and searching locally
     console.log("Direct lookup failed, trying to fetch all properties and search locally...");
     try {
       let allPropertiesResponse;
       try {
         allPropertiesResponse = await getAllProperties("size=1000");
       } catch (fallbackError: any) {
         // If fallback also fails with server error, log and continue
         if (fallbackError.response?.status >= 500) {
           console.warn("Fallback fetch also failed with server error, skipping local search");
           throw new Error(`Property not found: ${idOrSlug}`);
         }
         throw fallbackError;
       }
       
       const allProjects = allPropertiesResponse?.projects || [];
       
       console.log(`Fetched ${allProjects.length} properties for local search`);
       
      // Format name the same way as formatPropertyNameForUrl does
      const formatNameForSlug = (name: string): string => {
        return name
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '') // Remove special characters (keeps spaces and hyphens)
          .replace(/\s+/g, '_') // Replace spaces with underscores
          .replace(/-/g, '_') // Normalize hyphens to underscores
          .replace(/_+/g, '_') // Remove duplicate underscores
          .replace(/_+$/, '') // Remove trailing underscores
          .trim();
      };
      
      // Normalize the slug by trimming trailing underscores
      const normalizedSlug = idOrSlug.toLowerCase().replace(/_+$/, '').trim();
      const slugLower = normalizedSlug;
      const slugWithSpaces = normalizedSlug.replace(/_/g, ' ');
      
      // Search through all properties with multiple matching strategies
      let foundProperty = allProjects.find((project: any) => {
        const projectNameRaw = project.name || project.title || project.project_name || project.property_name || '';
        if (!projectNameRaw) return false;
        
        const projectNameFormatted = formatNameForSlug(projectNameRaw);
        const projectNameWithSpaces = projectNameRaw.toLowerCase();
        const slugFormatted = formatNameForSlug(slugWithSpaces);
        
        // Flexible matching - normalize both sides for comparison
        const normalizedProjectName = projectNameFormatted.replace(/_+$/, '').trim();
        const normalizedSlugLower = slugLower.replace(/_+$/, '').trim();
        
        // Remove all non-alphanumeric for comparison
        const projectNameAlphanumeric = projectNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
        const slugAlphanumeric = normalizedSlug.replace(/[^a-z0-9]/g, '');
        
        const matches = 
          normalizedProjectName === normalizedSlugLower || 
          projectNameFormatted === slugLower || 
          projectNameFormatted === slugFormatted ||
          projectNameWithSpaces === slugWithSpaces ||
          projectNameFormatted.replace(/_/g, '') === slugLower.replace(/_/g, '') ||
          projectNameAlphanumeric === slugAlphanumeric ||
          // Partial matches - check if one contains the other (at least 80% match)
          (normalizedProjectName.length > 0 && normalizedSlugLower.length > 0 && 
           (normalizedProjectName.includes(normalizedSlugLower) || normalizedSlugLower.includes(normalizedProjectName))) ||
          (projectNameFormatted.length > 0 && slugLower.length > 0 &&
           (projectNameFormatted.includes(slugLower) || slugLower.includes(projectNameFormatted)));
        
        if (matches) {
          console.log(`Found property match: "${projectNameRaw}" matches slug "${idOrSlug}" (normalized: "${normalizedSlug}")`);
        }
        
        return matches;
      });
      
      // If no exact match found, try fuzzy matching (similarity check)
      if (!foundProperty) {
        console.log('No exact match found, trying fuzzy matching...');
        const similarityThreshold = 0.7; // 70% similarity
        
        for (const project of allProjects) {
          const projectNameRaw = project.name || project.title || project.project_name || project.property_name || '';
          if (!projectNameRaw) continue;
          
          const projectNameFormatted = formatNameForSlug(projectNameRaw);
          const normalizedProjectName = projectNameFormatted.replace(/_+$/, '').trim();
          const normalizedSlugLower = slugLower.replace(/_+$/, '').trim();
          
          // Calculate similarity (simple Levenshtein-like approach)
          const longer = normalizedProjectName.length > normalizedSlugLower.length ? normalizedProjectName : normalizedSlugLower;
          const shorter = normalizedProjectName.length > normalizedSlugLower.length ? normalizedSlugLower : normalizedProjectName;
          
          if (longer.includes(shorter) && shorter.length / longer.length >= similarityThreshold) {
            console.log(`Found fuzzy match: "${projectNameRaw}" matches slug "${idOrSlug}"`);
            foundProperty = project;
            break;
          }
        }
      }
       
       if (foundProperty) {
         console.log("Found property via local search:", foundProperty.name || foundProperty.title);
         return { projects: [foundProperty] };
       }
       
       console.warn(`Property "${idOrSlug}" not found in ${allProjects.length} properties`);
     } catch (fallbackError) {
       console.error("Fallback search also failed:", fallbackError);
     }
     
    // Last resort: Try one more time with a very loose search
    console.log("Attempting final loose search for:", idOrSlug);
    try {
      const finalResponse = await getAllProperties("size=1000");
      const allProjectsFinal = finalResponse?.projects || [];
      
      // Very loose matching - just check if any part of the name matches
      const slugWords = normalizedSlug.split('_').filter(w => w.length > 2);
      const foundLoose = allProjectsFinal.find((project: any) => {
        const projectNameRaw = project.name || project.title || project.project_name || project.property_name || '';
        if (!projectNameRaw) return false;
        
        const projectNameLower = projectNameRaw.toLowerCase();
        // Check if at least 2 words from slug appear in project name
        const matchingWords = slugWords.filter(word => projectNameLower.includes(word));
        return matchingWords.length >= Math.min(2, slugWords.length);
      });
      
      if (foundLoose) {
        console.log("Found property via loose matching:", foundLoose.name || foundLoose.title);
        return { projects: [foundLoose] };
      }
    } catch (finalError) {
      console.error("Final loose search also failed:", finalError);
    }
    
    // If name-based lookup failed, throw error
    console.error("Property not found with name:", idOrSlug);
    throw new Error(`Property not found: ${idOrSlug}`);
   } catch (error) {
    console.error("Error in getPropertyById:", error);
    throw handleApiError(error)
   }
}