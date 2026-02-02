import { NextRequest, NextResponse } from 'next/server';
import { sendLeadEmail, LeadFormData } from '@/src/lib/email';

// Helper function to parse budget range to budgetFrom and budgetTo
function parseBudget(budget: string): { budgetFrom: number; budgetTo: number } {
  if (!budget) return { budgetFrom: 0, budgetTo: 0 };

  const budgetMap: { [key: string]: { from: number; to: number } } = {
    'under-500k': { from: 0, to: 500000 },
    '500k-1m': { from: 500000, to: 1000000 },
    '1m-2m': { from: 1000000, to: 2000000 },
    '2m-5m': { from: 2000000, to: 5000000 },
    '5m-10m': { from: 5000000, to: 10000000 },
    'over-10m': { from: 10000000, to: 999999999 }
  };

  return budgetMap[budget]
    ? { budgetFrom: budgetMap[budget].from, budgetTo: budgetMap[budget].to }
    : { budgetFrom: 0, budgetTo: 0 };
}

// Helper function to map property type to Propfusion format
function mapPropertyType(propertyType: string): string[] {
  if (!propertyType) return [];

  const propertyTypeMap: { [key: string]: string } = {
    'apartment': 'Apartment',
    'villa': 'Villa',
    'penthouse': 'Penthouse',
    'townhouse': 'Townhouse',
    'studio': 'Studio',
    'plot': 'Plot',
    'office': 'Office'
  };

  const mappedType = propertyTypeMap[propertyType.toLowerCase()] || propertyType;
  return [mappedType];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    const leadData: LeadFormData = {
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone?.trim(),
      message: body.message?.trim(),
      propertyType: body.propertyType?.trim(),
      budget: body.budget?.trim(),
      location: body.location?.trim(),
      source: body.source || 'Website',
      agentId: body.agentId?.trim(),
      propertyId: body.propertyId?.trim(),
    };

    // Prepare Propfusion API payload
    const { budgetFrom, budgetTo } = parseBudget(body.budget || '');
    const propertyTypeArray = mapPropertyType(body.propertyType || '');

    const propfusionPayload = {
      clientType: body.clientType || "UNDEFINED",
      name: body.name.trim(),
      phone: body.phone?.trim() || "",
      secondryPhone: "",
      email: body.email.trim(),
      nationality: "",
      property_type: propertyTypeArray,
      gender: "",
      roomsFrom: 0,
      roomsTo: 0,
      budgetFrom: budgetFrom,
      budgetTo: budgetTo,
      from_bathroom: 0,
      to_bathroom: 0,
      rent_period: "",
      payMethod: "",
      clientSource: "website",
      clientSubSource: body.source === "Landing Page" ? "landing" : "website",
      status: "ACTIVE"
    };

    // Send to Propfusion API
    let propfusionSuccess = false;
    try {
      const propfusionResponse = await fetch('https://rafazproperties-api.propfusion.io/properties/create_leads_for_website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(propfusionPayload),
      });

      if (propfusionResponse.ok) {
        propfusionSuccess = true;
        console.log('Lead successfully sent to Propfusion CRM');
      } else {
        const errorData = await propfusionResponse.json();
        console.error('Propfusion API error:', errorData);
      }
    } catch (propfusionError) {
      console.error('Error sending to Propfusion API:', propfusionError);
      // Continue even if Propfusion fails - we still want to send email
    }

    // Send email (keep existing functionality)
    const emailSent = await sendLeadEmail(leadData);

    if (emailSent || propfusionSuccess) {
      return NextResponse.json(
        {
          success: true,
          message: 'Lead submitted successfully. We will contact you soon!',
          propfusionSent: propfusionSuccess
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: 'Failed to submit lead. Please try again.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error processing lead submission:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Lead API endpoint is working' },
    { status: 200 }
  );
}