
"use server"

import { Product } from "@/types";
import { categorizeProduct } from "@/ai/flows/categorize-product";
import { generateProductListingDetails } from "@/ai/flows/generate-product-listing-details";
import { improveListingDescription } from "@/ai/flows/improve-listing-description";
import fs from "fs/promises";
import path from "path";

// Helper function to parse a single line of CSV, handling quoted fields.
function parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuote = false;
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"' && (i === 0 || line[i - 1] !== '\\')) {
            // Toggle quote mode, but only if it's not an escaped quote
            if (line[i+1] === '"' && inQuote) {
                 current += '"';
                 i++; // Skip next quote
            } else {
                inQuote = !inQuote;
            }
        } else if (char === ',' && !inQuote) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result.map(v => v.replace(/^"|"$/g, '').replace(/""/g, '"'));
}


async function parseCsv(csvText: string): Promise<Product[]> {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) return [];

    const headerLine = lines.shift()!;
    // The header from dummy data has more columns, let's use a fixed one that matches the expected structure
    const header = ['id','name','description','mrp','sellingPrice','businessCategory','productCategory','quantity','sku','hsn','features','seoKeywords','imageUrl','imageHint'];

    const products: Product[] = [];

    for (const line of lines) {
        if (!line.trim()) continue;
        const values = parseCsvLine(line);
        const productData: any = {};
        header.forEach((key, index) => {
            const value = values[index] || '';
            const cleanedValue = value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;

            if (key === 'mrp' || key === 'sellingPrice' || key === 'quantity') {
                productData[key] = parseFloat(cleanedValue) || 0;
            } else {
                productData[key] = cleanedValue;
            }
        });
        products.push(productData as Product);
    }
    return products;
}

export async function getProducts(): Promise<Product[]> {
  const getDummyData = async () => {
    console.log("products.csv not found or failed to parse, using dummy data.");
    const dummyCsv = `id,name,description,mrp,sellingPrice,businessCategory,productCategory,quantity,sku,hsn,features,seoKeywords,imageUrl,imageHint
1,"QuantumGlow Mechanical Keyboard","Experience tactile bliss with the QuantumGlow Mechanical Keyboard, featuring customizable RGB backlighting, hot-swappable switches, and a durable aluminum frame. Perfect for gamers and typists.",7999,6499,"Electronics","Computer Accessories",50,"SKU-KB-QG-001","847160","Color: Black, Switches: Blue","gaming keyboard,mechanical keyboard,rgb keyboard","https://picsum.photos/seed/keyboard/400/300","mechanical keyboard"
2,"AeroGlide Wireless Mouse","Ultra-lightweight ergonomic wireless mouse with a 16,000 DPI sensor. Long-lasting battery and lag-free connection for peak performance.",4999,3999,"Electronics","Computer Accessories",120,"SKU-MS-AG-002","847160","Color: White, DPI: 16000","wireless mouse,gaming mouse,ergonomic mouse","https://picsum.photos/seed/mouse/400/300","computer mouse"
3,"EchoVoid Gaming Headset","Immerse yourself in the game with 7.1 surround sound. Crystal-clear microphone and memory foam earcups for ultimate comfort during long sessions.",8999,7499,"Electronics","Audio Devices",8,"SKU-HS-EV-003","851830","Color: Black/Red, Surround: 7.1","gaming headset,surround sound,noise cancelling","https://picsum.photos/seed/headset/400/300","gaming headset"
4,"ClearView Pro Webcam","Full 1080p HD webcam with a wide-angle lens and auto low-light correction. Look your best on every video call.",5500,4800,"Electronics","Cameras & Photography",45,"SKU-WC-CV-004","852580","Resolution: 1080p, Focus: Auto","webcam,1080p webcam,streaming camera","https://picsum.photos/seed/webcam/400/300","webcam"
5,"Horizon Ultra 4K Monitor","A stunning 27-inch 4K UHD monitor with HDR support and a sleek, bezel-less design. Unmatched color accuracy for creative professionals.",35000,29999,"Electronics","Monitors & Displays",15,"SKU-MO-HU-005","852852","Size: 27-inch, Resolution: 4K","4k monitor,computer monitor,hdr display","https://picsum.photos/seed/monitor/400/300","computer monitor"
6,"Elevate Laptop Stand","Ergonomic and adjustable aluminum laptop stand that improves posture and keeps your device cool. Folds flat for portability.",2500,1999,"Office Products","Desk Accessories",200,"SKU-LS-EL-006","761699","Material: Aluminum, Color: Silver","laptop stand,ergonomic stand,macbook stand","https://picsum.photos/seed/laptopstand/400/300","laptop stand"
7,"Nexus 7-in-1 USB-C Hub","Expand your connectivity with this all-in-one USB-C hub. Features HDMI, SD card reader, USB 3.0 ports, and power delivery.",4000,3200,"Electronics","Computer Accessories",9,"SKU-HB-NX-007","847180","Ports: 7, Output: HDMI 4K","usb-c hub,dongle,macbook pro adapter","https://picsum.photos/seed/usbc_hub/400/300","usb hub"
8,"AuraDesk Leather Mat","Premium PU leather desk mat that protects your desk and provides a smooth surface for your mouse. Waterproof and easy to clean.",1500,999,"Home & Kitchen","Office Furniture",150,"SKU-DM-AD-008","420500","Size: Large, Material: PU Leather","desk mat,mouse pad,desk protector","https://picsum.photos/seed/deskmat/400/300","desk mat"
9,"VocalPro USB Microphone","Studio-quality condenser microphone perfect for streaming, podcasting, and recording music. Plug-and-play with a built-in headphone jack for zero-latency monitoring.",9500,8000,"Musical Instruments","Microphones",30,"SKU-MC-VP-009","851810","Type: Condenser, Pattern: Cardioid","usb microphone,podcast mic,streaming mic","https://picsum.photos/seed/mic/400/300","microphone"
10,"Lumina Ring Light Kit","10-inch ring light with 3 color modes and 10 brightness levels. Includes an adjustable tripod stand and phone holder for flawless lighting.",3000,2299,"Electronics","Cameras & Photography",75,"SKU-RL-LM-010","940540","Size: 10-inch, Modes: 3","ring light,selfie light,streaming light","https://picsum.photos/seed/ringlight/400/300","ring light"`;
    return parseCsv(dummyCsv);
  }

  try {
    const filePath = path.join(process.cwd(), 'public', 'products.csv');
    const csvText = await fs.readFile(filePath, 'utf-8');
    return parseCsv(csvText);
  } catch (error) {
    console.error("Error reading or parsing products.csv:", error);
    return getDummyData();
  }
}

export async function generateFinalListingAction(products: Product[]): Promise<{ listingDetails: string, comboName: string } | { error: string }> {
  if (products.length === 0) {
    return { error: 'Cannot generate listing for an empty combo.' };
  }
   if (products.length < 2) {
    return { error: 'A combo must consist of at least two products.' };
  }

  try {
    const comboName = "Value Combo: " + products.map(p => p.name).slice(0, 2).join(' & ') + (products.length > 2 ? ' and more' : '');
    const combinedDescription = "Create the ultimate setup with this exclusive product bundle! This combo includes: \n\n" + products.map(p => `* ${p.name}: ${p.description}`).join('\n');
    const totalMrp = products.reduce((sum, p) => sum + p.mrp, 0);
    // Apply a 10% discount on the combo
    const totalSellingPrice = Math.round(products.reduce((sum, p) => sum + p.sellingPrice, 0) * 0.9);
    const minQuantity = Math.min(...products.map(p => p.quantity));
    const combinedSku = "COMBO-" + products.map(p => p.sku.replace('SKU-','')).slice(0,3).join('-');
    const combinedFeatures = products.map(p => `${p.name} (${p.features})`).join('; ');
    const combinedSeoKeywords = [...new Set(products.flatMap(p => p.seoKeywords.split(',').map(k => k.trim())))].join(', ');
    const primaryHsn = products[0]?.hsn || '000000';

    const categories = await categorizeProduct({
      productName: comboName,
      productDescription: combinedDescription,
    });
    
    const improvedDescriptionResult = await improveListingDescription({
      productName: comboName,
      productDescription: combinedDescription,
      productFeatures: combinedFeatures,
      targetAudience: "Online shoppers, tech enthusiasts, professionals, gamers, content creators, and deal seekers looking for a great value package.",
      listingLayoutOptions: ['Bullet points', 'Paragraph with feature highlights', 'Benefit-oriented sections'],
      selectedLayout: 'Benefit-oriented sections'
    });

    const finalListing = await generateProductListingDetails({
      productName: comboName,
      description: improvedDescriptionResult.refinedDescription,
      mrp: totalMrp,
      sellingPrice: totalSellingPrice,
      businessCategory: categories.businessCategory,
      productCategory: categories.productCategory,
      quantity: minQuantity,
      customSku: combinedSku,
      hsnCode: primaryHsn,
      features: combinedFeatures,
      seoKeywords: combinedSeoKeywords,
      layoutSuggestions: "Create a compelling narrative that highlights the combined value of the products. Use bullet points for key features of each item and end with a strong call to action."
    });

    return { listingDetails: finalListing.listingDetails, comboName };
  } catch (error) {
    console.error("Error generating final listing:", error);
    return { error: 'Failed to generate listing due to an AI processing error.' };
  }
}
