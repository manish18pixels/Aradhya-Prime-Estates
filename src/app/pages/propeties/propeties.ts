import { computed, Component, signal } from '@angular/core';
import { TranslatePipe } from '../../i18n/translate.pipe';

type PropertyType = 'villa' | 'apartment' | 'plot';

interface PropertyListing {
  id: string;
  titleKey: string;
  type: PropertyType;
  typeKey: string;
  statusKey: string;
  price: string;
  location: string;
  addressKey: string;
  beds: number;
  baths: number;
  area: string;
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

  locations: string[] = ['All', 'Masaurhi', 'Paliganj', 'Punpun', 'Patna', 'Gaya', 'Bodh Gaya', 'Nalanda', 'Rajgir', 'Bakhtiyarpur', 'Fatuha', 'Danapur', 'Bihta', 'Arrah', 'Buxar', 'Munger', 'Bhagalpur', 'Katihar', 'Purnia']; 

  readonly listings: PropertyListing[] = [
    {
      id: 'aurelia-estate',
      titleKey: 'propertyAurelia',
      type: 'villa',
      typeKey: 'typeVilla',
      statusKey: 'listingFeatured',
      price: '₹3.85 Cr',
      location: 'Masaurhi',
      addressKey: 'addressAurelia',
      beds: 4,
      baths: 4,
      area: '3,850',
      descriptionKey: 'descriptionAurelia',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altAurelia',
      mapQuery: 'Masaurhi, Patna, Bihar'
    },
    {
      id: 'aria-residency',
      titleKey: 'propertyAria',
      type: 'apartment',
      typeKey: 'typeApartment',
      statusKey: 'listingNew',
      price: '₹1.42 Cr',
      location: 'Paliganj',
      addressKey: 'addressAria',
      beds: 3,
      baths: 3,
      area: '2,180',
      descriptionKey: 'descriptionAria',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altAria',
      mapQuery: 'Vaishali Nagar, Paliganj, Bihar'
    },
    {
      id: 'palm-grove',
      titleKey: 'propertyPalm',
      type: 'villa',
      typeKey: 'typeVilla',
      statusKey: 'listingExclusive',
      price: '₹2.65 Cr',
      location: 'Punpun',
      addressKey: 'addressPalm',
      beds: 4,
      baths: 4,
      area: '3,200',
      descriptionKey: 'descriptionPalm',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altPalm',
      mapQuery: 'Punpun, Bihar'
    },
    {
      id: 'meadow-view',
      titleKey: 'propertyMeadow',
      type: 'plot',
      typeKey: 'typePlot',
      statusKey: 'listingReady',
      price: '₹78 L',
      location: 'Jaipur',
      addressKey: 'addressMeadow',
      beds: 0,
      baths: 0,
      area: '2,400',
      descriptionKey: 'descriptionMeadow',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altMeadow',
      mapQuery: 'Sanganer, Jaipur, Rajasthan'
    },
    {
      id: 'horizon-residences',
      titleKey: 'propertyHorizon',
      type: 'apartment',
      typeKey: 'typeApartment',
      statusKey: 'listingFeatured',
      price: '₹1.18 Cr',
      location: 'Gurugram',
      addressKey: 'addressHorizon',
      beds: 3,
      baths: 2,
      area: '1,760',
      descriptionKey: 'descriptionHorizon',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altHorizon',
      mapQuery: 'Golf Course Extension Road, Gurugram, Haryana'
    },
    {
      id: 'garden-court',
      titleKey: 'propertyGarden',
      type: 'villa',
      typeKey: 'typeVilla',
      statusKey: 'listingNew',
      price: '₹2.2 Cr',
      location: 'Delhi NCR',
      addressKey: 'addressGarden',
      beds: 4,
      baths: 3,
      area: '2,900',
      descriptionKey: 'descriptionGarden',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85',
      imageAltKey: 'altGarden',
      mapQuery: 'Delhi NCR, India'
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
