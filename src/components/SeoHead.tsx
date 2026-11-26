import { useEffect } from 'react';
import { SERVICE_PACKAGES, SHOWROOM_ASSETS } from '../data/cars';
import { Car, DealMode, NavId } from '../types/car';

interface SeoHeadProps {
  activeNav: NavId;
  dealMode: DealMode;
  selectedBrand: string;
  selectedCar: Car | null;
  cars: Car[];
}

const DEFAULT_TITLE = 'K&A_AUTOS – Buy, Rent & Service Cars in Ghana';
const DEFAULT_DESC =
  'Shop or rent certified 2015–2026 Mercedes-Benz, Geo Wagon, BMW, Honda, Hyundai, and SUVs in Ghana Cedis with financing, postpaid accounts, and Aza services at K&A_AUTOS.';
const DEFAULT_IMAGE = SHOWROOM_ASSETS.suv;

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function SeoHead({
  activeNav,
  dealMode,
  selectedBrand,
  selectedCar,
  cars,
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const url = origin + window.location.pathname;
    let title = DEFAULT_TITLE;
    let desc = DEFAULT_DESC;
    let img = DEFAULT_IMAGE;

    if (selectedCar) {
      title = `${selectedCar.fullName} (${selectedCar.priceLabel}) | K&A_AUTOS`;
      desc = `${selectedCar.condition} ${selectedCar.fullName} (${selectedCar.colorName}, ${selectedCar.bodyType}, ${selectedCar.fuel}) available to buy at ${selectedCar.priceLabel} or rent from ${selectedCar.rentLabel} in Accra, Ghana.`;
      img = selectedCar.image;
    } else if (selectedBrand) {
      title = `${selectedBrand} Cars for Sale & Rent | K&A_AUTOS`;
      desc = `Browse verified 2015–2026 ${selectedBrand} vehicles for sale and daily rental in Ghana Cedis (GH₵) with warranty and financing at K&A_AUTOS.`;
    } else if (dealMode === 'rent' || activeNav === 'rent-cars') {
      title = 'Rent Luxury & Modern Cars in Accra | K&A_AUTOS';
      desc =
        'Self-drive and chauffeur car rentals in Ghana from GH₵ 420/day. Choose Mercedes-Benz, Geo Wagon, BMW, Honda, Hyundai, and SUVs at K&A_AUTOS.';
    } else if (dealMode === 'buy' || activeNav === 'buy-cars') {
      title = 'Buy New & Certified Cars in Ghana | K&A_AUTOS';
      desc =
        'Shop 2015–2026 Mercedes-Benz, Geo Wagon, BMW, Honda, Hyundai, and SUVs in Ghana Cedis with 210-point inspection and easy financing at K&A_AUTOS.';
    } else if (activeNav === 'used-cars') {
      title = 'Certified Used Cars (2015–2024) | K&A_AUTOS';
      desc =
        'Inspect and buy affordable certified pre-owned 2015–2024 sedans, wagons, hatchbacks, and SUVs in Ghana Cedis at K&A_AUTOS.';
    } else if (activeNav === 'finance') {
      title = 'Car Finance Calculator (GH₵) | K&A_AUTOS';
      desc =
        'Estimate monthly Ghana Cedis auto finance payments starting from 10% down payment across 24 to 60 months at K&A_AUTOS.';
    }

    const fullImg = img.startsWith('http') ? img : `${origin}${img}`;
    document.title = title;
    setCanonical(url);
    setMetaTag('name', 'description', desc);
    setMetaTag('property', 'og:url', url);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:image', fullImg);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', desc);
    setMetaTag('name', 'twitter:image', fullImg);

    const scriptId = 'ka-dynamic-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const list = selectedCar ? [selectedCar] : cars.slice(0, 15);
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: 'K&A_AUTOS Vehicles for Sale and Rent in Ghana',
          numberOfItems: list.length,
          itemListElement: list.map((car, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Car',
              name: car.fullName,
              color: car.colorName,
              brand: { '@type': 'Brand', name: car.brand },
              model: car.model,
              vehicleModelDate: String(car.year),
              bodyType: car.bodyType,
              fuelType: car.fuel,
              vehicleTransmission: car.transmission,
              image: car.image.startsWith('http') ? car.image : `${origin}${car.image}`,
              itemCondition:
                car.condition === 'New'
                  ? 'https://schema.org/NewCondition'
                  : 'https://schema.org/UsedCondition',
              offers: [
                {
                  '@type': 'Offer',
                  name: `Buy ${car.fullName}`,
                  price: car.priceGhs,
                  priceCurrency: 'GHS',
                  availability: 'https://schema.org/InStock',
                  url,
                },
                {
                  '@type': 'Offer',
                  name: `Rent ${car.fullName} (Daily Rate)`,
                  price: car.rentPerDayGhs,
                  priceCurrency: 'GHS',
                  availability: 'https://schema.org/InStock',
                  url,
                },
              ],
            },
          })),
        },
        {
          '@type': 'OfferCatalog',
          name: 'K&A_AUTOS Workshop, Postpaid & Aza Services',
          itemListElement: SERVICE_PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: pkg.name,
              description: pkg.description,
              provider: { '@type': 'AutoRepair', name: 'K&A_AUTOS Ghana' },
            },
          })),
        },
      ],
    };

    script.textContent = JSON.stringify(jsonLd);
  }, [activeNav, dealMode, selectedBrand, selectedCar, cars]);

  return null;
}
