/* ==========================================================================
   SafarSaathi External Booking & Google Maps Redirect Helper
   Generates clean, real-world external links for Airbnb, Hotels, Google Maps,
   Kids Parks, IndiGo, ixigo, redBus, IRCTC, Ola/Uber & Savaari cabs.
   Every link opens in a new tab (noopener noreferrer) so users never lose
   their live SafarSaathi trip plan.
   ========================================================================== */

window.SafarSaathiLinks = (() => {
  'use strict';

  function enc(str) {
    return encodeURIComponent(String(str || '').trim());
  }

  function cityQuery(dest) {
    return `${dest.name}, ${dest.region.split(',')[0]}`;
  }

  function getStayLinks(stay, dest) {
    const city = cityQuery(dest);
    const shortCity = dest.name.split(' ')[0];
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${enc(`${stay.name} ${stay.area} ${dest.name}`)}`;
    const kidsParkUrl = `https://www.google.com/maps/search/?api=1&query=${enc(`kids park playground near ${stay.area} ${dest.name}`)}`;

    const links = [];

    if (stay.tier === 'airbnb') {
      links.push({
        label: 'Airbnb',
        url: `https://www.airbnb.co.in/s/${enc(city)}/homes?adults=2`,
        brand: 'airbnb',
        title: `Search Airbnb homes in ${dest.name}`
      });
    } else {
      links.push({
        label: 'Booking.com',
        url: `https://www.booking.com/searchresults.html?ss=${enc(`${stay.area} ${shortCity}`)}`,
        brand: 'booking',
        title: `Check live room prices for ${stay.name} on Booking.com`
      });
      links.push({
        label: 'MakeMyTrip',
        url: `https://www.makemytrip.com/hotels/hotel-listing/?city=${enc(shortCity)}`,
        brand: 'mmt',
        title: `Compare hotels in ${dest.name} on MakeMyTrip`
      });
    }

    links.push({
      label: '📍 Google Maps',
      url: mapsUrl,
      brand: 'maps',
      title: `Open ${stay.name} location on Google Maps`
    });

    if (stay.kidsFriendly) {
      links.push({
        label: '🛝 Kids Park Map',
        url: kidsParkUrl,
        brand: 'park',
        title: `Find nearest kids parks & playgrounds near ${stay.area}`
      });
    }

    return links;
  }

  function getTransportLinks(tr, dest) {
    const shortCity = dest.name.split(' ')[0];

    if (tr.mode === 'flight') {
      return [
        {
          label: 'IndiGo Flights',
          url: 'https://www.goindigo.in/',
          brand: 'indigo',
          title: `Book flights to ${dest.name} on IndiGo`
        },
        {
          label: 'ixigo Flights',
          url: 'https://www.ixigo.com/flights',
          brand: 'ixigo',
          title: `Compare lowest fares to ${dest.name} on ixigo`
        }
      ];
    }

    if (tr.mode === 'train') {
      return [
        {
          label: 'ixigo Trains',
          url: 'https://www.ixigo.com/trains',
          brand: 'ixigo',
          title: `Check trains & seat availability to ${dest.name} on ixigo`
        },
        {
          label: 'IRCTC Official',
          url: 'https://www.irctc.co.in/nget/train-search',
          brand: 'irctc',
          title: 'Book official Indian Railways tickets on IRCTC'
        }
      ];
    }

    if (tr.mode === 'bus') {
      return [
        {
          label: 'redBus',
          url: `https://www.redbus.in/bus-tickets/${enc(shortCity.toLowerCase())}`,
          brand: 'redbus',
          title: `Book Volvo & AC buses to ${dest.name} on redBus`
        },
        {
          label: 'ixigo Bus',
          url: 'https://www.ixigo.com/buses',
          brand: 'ixigo',
          title: `Compare bus prices to ${dest.name} on ixigo`
        }
      ];
    }

    if (tr.mode === 'accessible_van') {
      return [
        {
          label: 'Savaari Cab',
          url: 'https://www.savaari.com/',
          brand: 'savaari',
          title: `Book chauffeur-driven outstation van to ${dest.name} on Savaari`
        },
        {
          label: '📍 Accessible Van Map',
          url: `https://www.google.com/maps/search/?api=1&query=${enc(`wheelchair accessible cab rental ${dest.name}`)}`,
          brand: 'maps',
          title: `Find wheelchair-accessible vehicle rentals near ${dest.name} on Google Maps`
        }
      ];
    }

    // Private cab / SUV
    return [
      {
        label: 'Savaari Cab',
        url: 'https://www.savaari.com/',
        brand: 'savaari',
        title: `Check outstation cab fares for ${dest.name} on Savaari`
      },
      {
        label: 'Uber',
        url: 'https://m.uber.com/',
        brand: 'uber',
        title: 'Estimate & book local rides on Uber'
      },
      {
        label: 'Ola',
        url: 'https://www.olacabs.com/',
        brand: 'ola',
        title: 'Book local & outstation cabs on Ola'
      },
      {
        label: '📍 Route Map',
        url: `https://www.google.com/maps/search/?api=1&query=${enc(`${dest.name} ${dest.region}`)}`,
        brand: 'maps',
        title: `Open ${dest.name} route & distance on Google Maps`
      }
    ];
  }

  function getPlaceLinks(place, dest) {
    const q = `${place.name} ${dest.name}`;
    return [
      {
        label: '📍 Open in Google Maps',
        url: `https://www.google.com/maps/search/?api=1&query=${enc(q)}`,
        brand: 'maps',
        title: `View ${place.name} directions, photos & reviews on Google Maps`
      }
    ];
  }

  function getExperienceLinks(exp, dest) {
    const queryMap = {
      kids: `kids play arena park in ${dest.name}`,
      dinner: `romantic candlelight rooftop dinner restaurant in ${dest.name}`,
      senior: `${exp.name} ${dest.name}`,
      accessible: `wheelchair accessible attractions in ${dest.name}`,
      random: `${exp.name} ${dest.name}`
    };
    const q = queryMap[exp.category] || `${exp.name} ${dest.name}`;
    const btnLabel = exp.category === 'kids'
      ? '📍 Kids Park / Arena Map'
      : exp.category === 'dinner'
      ? '📍 Dinner Spots Map'
      : '📍 Find on Maps';

    return [
      {
        label: btnLabel,
        url: `https://www.google.com/maps/search/?api=1&query=${enc(q)}`,
        brand: exp.category === 'kids' ? 'park' : 'maps',
        title: `Search ${exp.name} options on Google Maps`
      }
    ];
  }

  function renderLinksHtml(links) {
    if (!links || !links.length) return '';
    return `
      <div class="ext-links-row" aria-label="External booking and map links">
        ${links.map((l) => `
          <a href="${l.url}"
             target="_blank"
             rel="noopener noreferrer"
             class="ext-link-btn ext-${l.brand}"
             title="${l.title}"
             data-ext-toast="Opening ${l.label.replace(/^[^A-Za-z0-9]+/, '').trim()} in a new tab...">
            <span>${l.label}</span>
            <span class="ext-arrow" aria-hidden="true">↗</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  function getDestinationLinks(dest) {
    const wikiMap = {
      jaipur: 'https://en.wikipedia.org/wiki/Jaipur',
      udaipur: 'https://en.wikipedia.org/wiki/Udaipur',
      goa: 'https://en.wikipedia.org/wiki/South_Goa_district',
      kerala: 'https://en.wikipedia.org/wiki/Kerala_backwaters',
      pondicherry: 'https://en.wikipedia.org/wiki/Puducherry',
      vietnam: 'https://en.wikipedia.org/wiki/Da_Nang',
      munnar: 'https://en.wikipedia.org/wiki/Munnar'
    };
    const wikiUrl = wikiMap[dest.id] || `https://en.wikipedia.org/wiki/${enc(dest.name)}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${enc(`${dest.name}, ${dest.region}`)}`;
    return {
      wikiUrl,
      mapsUrl,
      links: [
        {
          label: 'Wikipedia',
          url: wikiUrl,
          brand: 'wiki',
          title: `Read about ${dest.name} on Wikipedia`
        },
        {
          label: '📍 Google Maps',
          url: mapsUrl,
          brand: 'maps',
          title: `Explore ${dest.name} on Google Maps`
        }
      ]
    };
  }

  return {
    getStayLinks,
    getTransportLinks,
    getPlaceLinks,
    getExperienceLinks,
    getDestinationLinks,
    renderLinksHtml
  };
})();
