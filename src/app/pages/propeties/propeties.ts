import { computed, Component, signal } from '@angular/core';
import { TranslatePipe } from '../../i18n/translate.pipe';

type PropertyType = 'plot';

interface PropertyListing {
  id: string;
  titleKey: string;
  type: PropertyType;
  typeKey: string;
  statusKey: string;
  price: string;
  location: string;
  addressKey: string;
  area: string;
  areaUnitKey: string;
  landUseKey: string;
  descriptionKey: string;
  image: string;
  imageAltKey: string;
  mapQuery: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-propeties',
  styleUrl: './propeties.css',
  templateUrl: './propeties.html',
})
export class Propeties {
  readonly selectedLocation = signal('all');
  readonly selectedType = signal('all');

  locations: string[] = ['all', 'Masaurhi', 'Paliganj', 'Punpun', 'Patna', 'Gaya', 'Bodh Gaya', 'Nalanda', 'Rajgir', 'Bakhtiyarpur', 'Fatuha', 'Danapur', 'Bihta', 'Arrah', 'Buxar', 'Munger', 'Bhagalpur', 'Katihar', 'Purnia'];

  readonly listings: PropertyListing[] = [
    {
      id: 'masaurhi-residential-plot',
      titleKey: 'landMasaurhi',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingFeatured',
      price: '₹24 L',
      location: 'Masaurhi',
      addressKey: 'landAddressMasaurhi',
      area: '2,400',
      areaUnitKey: 'sqft',
      landUseKey: 'sellResidential',
      descriptionKey: 'landDescriptionMasaurhi',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltMasaurhi',
      mapQuery: 'Masaurhi, Patna, Bihar'
    },
    {
      id: 'paliganj-agricultural-land',
      titleKey: 'landPaliganj',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingNew',
      price: '₹18 L',
      location: 'Paliganj',
      addressKey: 'landAddressPaliganj',
      area: '1',
      areaUnitKey: 'sellUnitAcres',
      landUseKey: 'sellAgriculturalLand',
      descriptionKey: 'landDescriptionPaliganj',
      image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltPaliganj',
      mapQuery: 'Paliganj, Patna, Bihar'
    },
    {
      id: 'punpun-commercial-plot',
      titleKey: 'landPunpun',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingExclusive',
      price: '₹42 L',
      location: 'Punpun',
      addressKey: 'landAddressPunpun',
      area: '3,600',
      areaUnitKey: 'sqft',
      landUseKey: 'sellCommercial',
      descriptionKey: 'landDescriptionPunpun',
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltPunpun',
      mapQuery: 'Punpun, Bihar'
    },
    {
      id: 'bihta-farm-land',
      titleKey: 'landBihta',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingReady',
      price: '₹36 L',
      location: 'Bihta',
      addressKey: 'landAddressBihta',
      area: '0.5',
      areaUnitKey: 'sellUnitAcres',
      landUseKey: 'sellFarmLand',
      descriptionKey: 'landDescriptionBihta',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltBihta',
      mapQuery: 'Bihta, Patna, Bihar'
    },
    {
      id: 'gaya-residential-plot',
      titleKey: 'landGaya',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingFeatured',
      price: '₹28 L',
      location: 'Gaya',
      addressKey: 'landAddressGaya',
      area: '2,700',
      areaUnitKey: 'sqft',
      landUseKey: 'sellResidential',
      descriptionKey: 'landDescriptionGaya',
      image: 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec99?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltGaya',
      mapQuery: 'Gaya, Bihar'
    },
    {
      id: 'rajgir-farm-land',
      titleKey: 'landRajgir',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingNew',
      price: '₹32 L',
      location: 'Rajgir',
      addressKey: 'landAddressRajgir',
      area: '0.75',
      areaUnitKey: 'sellUnitAcres',
      landUseKey: 'sellFarmLand',
      descriptionKey: 'landDescriptionRajgir',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'landAltRajgir',
      mapQuery: 'Rajgir, Nalanda, Bihar'
    }
  ];

  readonly filteredListings = computed(() => this.listings.filter((property) => {
    const matchesLocation = this.selectedLocation() === 'all' || property.location === this.selectedLocation();
    const matchesType = this.selectedType() === 'all' || property.type === this.selectedType();
    return matchesLocation && matchesType;
  }));

  onLocationChange(event: Event): void {
    if (event.target instanceof HTMLSelectElement) {
      this.selectedLocation.set(event.target.value);
    }
  }

  onTypeChange(event: Event): void {
    if (event.target instanceof HTMLSelectElement) {
      this.selectedType.set(event.target.value);
    }
  }

  mapUrl(query: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
}
