import { Region } from "@/types/weather";

export const uzbekistanRegions: Region[] = [
  // ─────────────────────────────────────────────────
  // 1. TOSHKENT SHAHRI
  // ─────────────────────────────────────────────────
  {
    name: "Tashkent City",
    nameUz: "Toshkent shahri",
    capital: { name: "Tashkent", nameUz: "Toshkent", lat: 41.2995, lon: 69.2401 },
    districts: [
      { name: "Bektemir", nameUz: "Bektemir tumani", towns: [
        { name: "Bektemir", nameUz: "Bektemir", lat: 41.2658, lon: 69.3571 },
        { name: "Salor", nameUz: "Salor", lat: 41.2550, lon: 69.3700 },
        { name: "Chukursuv", nameUz: "Chuqursuv", lat: 41.2750, lon: 69.3450 },
      ]},
      { name: "Chilanzar", nameUz: "Chilonzor tumani", towns: [
        { name: "Chilanzar", nameUz: "Chilonzor", lat: 41.2844, lon: 69.2023 },
        { name: "Novza", nameUz: "Novza", lat: 41.2950, lon: 69.1900 },
        { name: "Qorasaroy", nameUz: "Qorasaroy", lat: 41.2750, lon: 69.2100 },
      ]},
      { name: "Hamza", nameUz: "Hamza tumani", towns: [
        { name: "Hamza", nameUz: "Hamza", lat: 41.3100, lon: 69.2750 },
        { name: "Sobir Rahimov", nameUz: "Sobir Rahimov", lat: 41.3200, lon: 69.2650 },
      ]},
      { name: "Mirabad", nameUz: "Mirobod tumani", towns: [
        { name: "Mirabad", nameUz: "Mirobod", lat: 41.3005, lon: 69.2628 },
        { name: "Tinchlik", nameUz: "Tinchlik", lat: 41.2950, lon: 69.2750 },
      ]},
      { name: "Mirzo Ulugbek", nameUz: "Mirzo Ulug'bek tumani", towns: [
        { name: "Mirzo Ulugbek", nameUz: "Mirzo Ulug'bek", lat: 41.3167, lon: 69.3667 },
        { name: "Dustlik", nameUz: "Do'stlik", lat: 41.3300, lon: 69.3800 },
        { name: "Kamolon", nameUz: "Kamolon", lat: 41.3050, lon: 69.3500 },
      ]},
      { name: "Olmazor", nameUz: "Olmazor tumani", towns: [
        { name: "Olmazor", nameUz: "Olmazor", lat: 41.3358, lon: 69.2189 },
        { name: "Buyuk Ipak Yoli", nameUz: "Buyuk Ipak Yo'li", lat: 41.3250, lon: 69.2300 },
      ]},
      { name: "Sergeli", nameUz: "Sergeli tumani", towns: [
        { name: "Sergeli", nameUz: "Sergeli", lat: 41.2281, lon: 69.2331 },
        { name: "Qoyliq", nameUz: "Qoyliq", lat: 41.2100, lon: 69.2000 },
        { name: "Kuyluk", nameUz: "Kuylik", lat: 41.2450, lon: 69.2700 },
      ]},
      { name: "Shaykhantakhur", nameUz: "Shayxontohur tumani", towns: [
        { name: "Shaykhantakhur", nameUz: "Shayxontohur", lat: 41.3202, lon: 69.2591 },
        { name: "Eski Shahar", nameUz: "Eski shahar", lat: 41.3150, lon: 69.2500 },
      ]},
      { name: "Uchtepa", nameUz: "Uchtepa tumani", towns: [
        { name: "Uchtepa", nameUz: "Uchtepa", lat: 41.3028, lon: 69.1899 },
        { name: "Qorasaroy", nameUz: "Qorasaroy", lat: 41.3100, lon: 69.1750 },
      ]},
      { name: "Yakkasaray", nameUz: "Yakkasaroy tumani", towns: [
        { name: "Yakkasaray", nameUz: "Yakkasaroy", lat: 41.2886, lon: 69.2492 },
        { name: "Odil Yorov", nameUz: "Odil Yorov", lat: 41.2800, lon: 69.2600 },
      ]},
      { name: "Yashnabad", nameUz: "Yashnobod tumani", towns: [
        { name: "Yashnabad", nameUz: "Yashnobod", lat: 41.2803, lon: 69.2958 },
        { name: "Yangi Hayot", nameUz: "Yangi Hayot", lat: 41.2700, lon: 69.3100 },
        { name: "Urda", nameUz: "O'rda", lat: 41.2900, lon: 69.3000 },
      ]},
      { name: "Yunusobod", nameUz: "Yunusobod tumani", towns: [
        { name: "Yunusobod", nameUz: "Yunusobod", lat: 41.3361, lon: 69.3032 },
        { name: "Kukcha", nameUz: "Ko'kcha", lat: 41.3250, lon: 69.2900 },
        { name: "Zangiotа", nameUz: "Zangiota", lat: 41.3450, lon: 69.3200 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 2. TOSHKENT VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Tashkent Region",
    nameUz: "Toshkent viloyati",
    capital: { name: "Nurafshon", nameUz: "Nurafshon", lat: 41.5597, lon: 69.1956 },
    districts: [
      { name: "Angren", nameUz: "Angren tumani", towns: [
        { name: "Angren", nameUz: "Angren", lat: 41.0169, lon: 70.1437 },
        { name: "Ohangaron", nameUz: "Ohangaron", lat: 40.9119, lon: 69.6499 },
        { name: "Oltin Zavodlar", nameUz: "Oltin zavodlar", lat: 41.0000, lon: 70.1000 },
        { name: "Akhangaran", nameUz: "Ohangaron tumani", lat: 40.9500, lon: 69.7000 },
      ]},
      { name: "Bekabad", nameUz: "Bekobod tumani", towns: [
        { name: "Bekabad", nameUz: "Bekobod", lat: 40.2217, lon: 69.2614 },
        { name: "Begovat", nameUz: "Begovat", lat: 40.2350, lon: 69.2800 },
        { name: "Tursunzoda", nameUz: "Tursunzoda", lat: 40.2100, lon: 69.2400 },
      ]},
      { name: "Bostanliq", nameUz: "Bo'stonliq tumani", towns: [
        { name: "Gazalkent", nameUz: "G'azalkent", lat: 41.5500, lon: 70.0833 },
        { name: "Charvak", nameUz: "Charvak", lat: 41.6200, lon: 70.0100 },
        { name: "Brichmulla", nameUz: "Brichmulla", lat: 41.6833, lon: 70.1500 },
        { name: "Chorvoq", nameUz: "Chorvoq", lat: 41.6100, lon: 70.0400 },
        { name: "Iskandar", nameUz: "Iskandar", lat: 41.5800, lon: 70.0600 },
      ]},
      { name: "Buka", nameUz: "Bo'ka tumani", towns: [
        { name: "Buka", nameUz: "Bo'ka", lat: 41.1000, lon: 69.1667 },
        { name: "Tuytepa", nameUz: "Tuytepa", lat: 41.0667, lon: 69.2500 },
        { name: "Qoratosh", nameUz: "Qoratosh", lat: 41.0833, lon: 69.1333 },
      ]},
      { name: "Chinoz", nameUz: "Chinoz tumani", towns: [
        { name: "Chinoz", nameUz: "Chinoz", lat: 40.9333, lon: 68.7667 },
        { name: "Yangiyo'l", nameUz: "Yangiyo'l", lat: 41.1083, lon: 69.0497 },
        { name: "Qovoqtepa", nameUz: "Qovoqtepa", lat: 40.9500, lon: 68.8000 },
      ]},
      { name: "Chirchiq", nameUz: "Chirchiq tumani", towns: [
        { name: "Chirchiq", nameUz: "Chirchiq", lat: 41.4681, lon: 69.5798 },
        { name: "Toytepa", nameUz: "Toytepa", lat: 41.4000, lon: 69.4833 },
        { name: "Xo'jakent", nameUz: "Xo'jakent", lat: 41.5167, lon: 69.7000 },
        { name: "Qibray", nameUz: "Qibray", lat: 41.3953, lon: 69.3850 },
      ]},
      { name: "Kibray", nameUz: "Qibray tumani", towns: [
        { name: "Kibray", nameUz: "Qibray", lat: 41.3953, lon: 69.3850 },
        { name: "Keles", nameUz: "Keles", lat: 41.4000, lon: 69.2167 },
        { name: "Tashkent Shahar", nameUz: "Yangiobod", lat: 41.3800, lon: 69.4200 },
      ]},
      { name: "Kuyi Chirchiq", nameUz: "Quyi Chirchiq tumani", towns: [
        { name: "Salqinobod", nameUz: "Salqinobod", lat: 40.9333, lon: 69.1000 },
        { name: "Tuytepa", nameUz: "Tuytepa", lat: 40.9667, lon: 69.0500 },
        { name: "Oqqo'rg'on", nameUz: "Oqqo'rg'on", lat: 40.9000, lon: 69.0833 },
      ]},
      { name: "Olmaliq", nameUz: "Olmaliq tumani", towns: [
        { name: "Olmaliq", nameUz: "Olmaliq", lat: 40.8483, lon: 69.5991 },
        { name: "Urtachirchiq", nameUz: "O'rtachirchiq", lat: 41.1667, lon: 69.7000 },
        { name: "Sho'rtepa", nameUz: "Sho'rtepa", lat: 40.8800, lon: 69.5500 },
      ]},
      { name: "Ortachirchiq", nameUz: "O'rtachirchiq tumani", towns: [
        { name: "Ortachirchiq", nameUz: "O'rtachirchiq", lat: 41.3167, lon: 69.6000 },
        { name: "Pskent", nameUz: "Piskent", lat: 41.0500, lon: 68.9833 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.2167, lon: 69.5833 },
      ]},
      { name: "Parkent", nameUz: "Parkent tumani", towns: [
        { name: "Parkent", nameUz: "Parkent", lat: 41.2833, lon: 69.6667 },
        { name: "Yangiyo'l", nameUz: "Yangiyo'l", lat: 41.2500, lon: 69.6333 },
        { name: "Oqtosh", nameUz: "Oqtosh", lat: 41.3000, lon: 69.7000 },
      ]},
      { name: "Piskent", nameUz: "Piskent tumani", towns: [
        { name: "Piskent", nameUz: "Piskent", lat: 41.0500, lon: 68.9833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.0333, lon: 68.9500 },
        { name: "Fotimaobod", nameUz: "Fotimaobod", lat: 41.0667, lon: 69.0000 },
      ]},
      { name: "Toshkent (rural)", nameUz: "Toshkent tumani", towns: [
        { name: "Nurafshon", nameUz: "Nurafshon", lat: 41.5597, lon: 69.1956 },
        { name: "Yangiyo'l", nameUz: "Yangiyo'l", lat: 41.1083, lon: 69.0497 },
        { name: "Qorasaroy", nameUz: "Qorasaroy", lat: 41.1500, lon: 69.0833 },
      ]},
      { name: "Uyghur", nameUz: "Uyg'ur tumani", towns: [
        { name: "Uyghur", nameUz: "Uyg'ur", lat: 41.5000, lon: 69.5333 },
        { name: "Oqoltin", nameUz: "Oqoltin", lat: 41.4833, lon: 69.5667 },
      ]},
      { name: "Yuqori Chirchiq", nameUz: "Yuqori Chirchiq tumani", towns: [
        { name: "Gazalkent", nameUz: "G'azalkent", lat: 41.5500, lon: 70.0833 },
        { name: "Chorvoq GES", nameUz: "Chorvoq GES", lat: 41.6000, lon: 70.0000 },
        { name: "Xumson", nameUz: "Xumson", lat: 41.5833, lon: 70.2000 },
      ]},
      { name: "Zangiota", nameUz: "Zangiota tumani", towns: [
        { name: "Zangiota", nameUz: "Zangiota", lat: 41.2197, lon: 69.1461 },
        { name: "Sergeli", nameUz: "Sergeli", lat: 41.2281, lon: 69.2331 },
        { name: "Qorasaroy", nameUz: "Qorasaroy", lat: 41.2000, lon: 69.1667 },
        { name: "Qorovulbozor", nameUz: "Qorovulbozor", lat: 41.2400, lon: 69.1300 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 3. ANDIJON VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Andijan Region",
    nameUz: "Andijon viloyati",
    capital: { name: "Andijan", nameUz: "Andijon", lat: 40.7829, lon: 72.3442 },
    districts: [
      { name: "Andijan City", nameUz: "Andijon shahar", towns: [
        { name: "Andijan", nameUz: "Andijon", lat: 40.7829, lon: 72.3442 },
        { name: "Khamza", nameUz: "Hamza", lat: 40.7900, lon: 72.3200 },
        { name: "Yangiqo'rg'on", nameUz: "Yangiqo'rg'on", lat: 40.7700, lon: 72.3600 },
      ]},
      { name: "Asaka", nameUz: "Asaka tumani", towns: [
        { name: "Asaka", nameUz: "Asaka", lat: 40.6408, lon: 72.2313 },
        { name: "Shayx", nameUz: "Shayx", lat: 40.6200, lon: 72.2500 },
        { name: "Ortabog'", nameUz: "Ortabog'", lat: 40.6600, lon: 72.2100 },
        { name: "Qorasuv", nameUz: "Qorasuv", lat: 40.6800, lon: 72.1900 },
      ]},
      { name: "Baliqchi", nameUz: "Baliqchi tumani", towns: [
        { name: "Baliqchi", nameUz: "Baliqchi", lat: 40.8833, lon: 72.5000 },
        { name: "Sultonobod", nameUz: "Sultonobod", lat: 40.9000, lon: 72.4667 },
        { name: "Mingtepa", nameUz: "Mingtepa", lat: 40.8667, lon: 72.5333 },
        { name: "Jangiobod", nameUz: "Jangiobod", lat: 40.9167, lon: 72.5167 },
      ]},
      { name: "Boston", nameUz: "Bo'ston tumani", towns: [
        { name: "Boston", nameUz: "Bo'ston", lat: 40.9500, lon: 72.0833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.9333, lon: 72.1000 },
        { name: "Yangibog'", nameUz: "Yangibog'", lat: 40.9667, lon: 72.0667 },
      ]},
      { name: "Buloqboshi", nameUz: "Buloqboshi tumani", towns: [
        { name: "Buloqboshi", nameUz: "Buloqboshi", lat: 40.7500, lon: 72.5500 },
        { name: "Guliston", nameUz: "Guliston", lat: 40.7667, lon: 72.5333 },
        { name: "Nishontepa", nameUz: "Nishontepa", lat: 40.7333, lon: 72.5667 },
      ]},
      { name: "Izboskan", nameUz: "Izboskan tumani", towns: [
        { name: "Izboskan", nameUz: "Izboskan", lat: 40.6583, lon: 72.3617 },
        { name: "Ulmas", nameUz: "Ulmas", lat: 40.6333, lon: 72.4000 },
        { name: "Payshamba", nameUz: "Payshamba", lat: 40.6750, lon: 72.3300 },
        { name: "Dehqonobod", nameUz: "Dehqonobod", lat: 40.6450, lon: 72.3900 },
      ]},
      { name: "Jalolquduq", nameUz: "Jalolquduq tumani", towns: [
        { name: "Jalolquduq", nameUz: "Jalolquduq", lat: 40.9333, lon: 72.4833 },
        { name: "Qo'shobod", nameUz: "Qo'shobod", lat: 40.9500, lon: 72.5000 },
        { name: "Nishontepa", nameUz: "Nishontepa", lat: 40.9167, lon: 72.5167 },
      ]},
      { name: "Khanabad", nameUz: "Xonobod tumani", towns: [
        { name: "Khanabad", nameUz: "Xonobod", lat: 40.8019, lon: 72.3650 },
        { name: "Ko'targon", nameUz: "Ko'targon", lat: 40.8200, lon: 72.3800 },
      ]},
      { name: "Marhamat", nameUz: "Marhamat tumani", towns: [
        { name: "Marhamat", nameUz: "Marhamat", lat: 40.6167, lon: 72.3167 },
        { name: "Dehqonobod", nameUz: "Dehqonobod", lat: 40.6000, lon: 72.3333 },
        { name: "Yangi Turmush", nameUz: "Yangi Turmush", lat: 40.6333, lon: 72.3000 },
      ]},
      { name: "Oltinkol", nameUz: "Oltinkol tumani", towns: [
        { name: "Oltinkol", nameUz: "Oltinkol", lat: 40.8000, lon: 72.2500 },
        { name: "Yangiyo'l", nameUz: "Yangiyo'l", lat: 40.8167, lon: 72.2333 },
        { name: "Qorachiqum", nameUz: "Qorachiqum", lat: 40.7833, lon: 72.2667 },
      ]},
      { name: "Pakhtaabad", nameUz: "Paxtaobod tumani", towns: [
        { name: "Pakhtaabad", nameUz: "Paxtaobod", lat: 40.9300, lon: 72.4167 },
        { name: "Yangi Nishon", nameUz: "Yangi Nishon", lat: 40.9167, lon: 72.4333 },
        { name: "Qibla", nameUz: "Qibla", lat: 40.9467, lon: 72.4000 },
      ]},
      { name: "Qurgontepa", nameUz: "Qo'rg'ontepa tumani", towns: [
        { name: "Qurgontepa", nameUz: "Qo'rg'ontepa", lat: 40.7167, lon: 72.4667 },
        { name: "G'oyibova", nameUz: "G'oyibova", lat: 40.7000, lon: 72.4833 },
        { name: "Chinobod", nameUz: "Chinobod", lat: 40.7333, lon: 72.4500 },
      ]},
      { name: "Shahrixon", nameUz: "Shahrixon tumani", towns: [
        { name: "Shahrixon", nameUz: "Shahrixon", lat: 40.7167, lon: 72.0500 },
        { name: "Boz", nameUz: "Boz", lat: 40.7000, lon: 72.1333 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.7333, lon: 72.0333 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 40.6833, lon: 72.0667 },
      ]},
      { name: "Ulugnar", nameUz: "Ulug'nor tumani", towns: [
        { name: "Ulugnar", nameUz: "Ulug'nor", lat: 40.8833, lon: 72.2833 },
        { name: "Xojaobod", nameUz: "Xo'jaobod", lat: 40.9667, lon: 72.6000 },
        { name: "Paxtachi", nameUz: "Paxtachi", lat: 40.9000, lon: 72.3000 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 4. BUXORO VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Bukhara Region",
    nameUz: "Buxoro viloyati",
    capital: { name: "Bukhara", nameUz: "Buxoro", lat: 39.7748, lon: 64.4278 },
    districts: [
      { name: "Bukhara City", nameUz: "Buxoro shahar", towns: [
        { name: "Bukhara", nameUz: "Buxoro", lat: 39.7748, lon: 64.4278 },
        { name: "Kogon", nameUz: "Kogon", lat: 39.7239, lon: 64.5564 },
        { name: "Qorakul", nameUz: "Qorakul", lat: 39.7600, lon: 64.4100 },
      ]},
      { name: "Gijduvon", nameUz: "G'ijduvon tumani", towns: [
        { name: "Gijduvon", nameUz: "G'ijduvon", lat: 40.0997, lon: 64.6853 },
        { name: "Xasaniya", nameUz: "Xasaniya", lat: 40.0500, lon: 64.7000 },
        { name: "Galaosiyo", nameUz: "Galaosiyo", lat: 40.1333, lon: 64.7333 },
        { name: "Qorasaroy", nameUz: "Qorasaroy", lat: 40.0667, lon: 64.6500 },
      ]},
      { name: "Jandor", nameUz: "Jondor tumani", towns: [
        { name: "Jandor", nameUz: "Jondor", lat: 39.9167, lon: 63.8500 },
        { name: "Qorakul", nameUz: "Qorakul", lat: 39.5500, lon: 63.8500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.8833, lon: 63.8833 },
      ]},
      { name: "Kogon", nameUz: "Kogon tumani", towns: [
        { name: "Kogon", nameUz: "Kogon", lat: 39.7239, lon: 64.5564 },
        { name: "Qorovulbozor", nameUz: "Qorovulbozor", lat: 39.4833, lon: 63.8667 },
        { name: "Toshrabot", nameUz: "Toshrabot", lat: 39.7400, lon: 64.5800 },
      ]},
      { name: "Olot", nameUz: "Olot tumani", towns: [
        { name: "Olot", nameUz: "Olot", lat: 39.0167, lon: 63.8833 },
        { name: "Qizilqum", nameUz: "Qizilqum", lat: 39.0500, lon: 63.9167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.9833, lon: 63.8500 },
      ]},
      { name: "Peshku", nameUz: "Peshku tumani", towns: [
        { name: "Peshku", nameUz: "Peshku", lat: 40.2167, lon: 64.0167 },
        { name: "Toshkent", nameUz: "Toshkent", lat: 40.2500, lon: 64.0500 },
        { name: "Bogiston", nameUz: "Bog'iston", lat: 40.1833, lon: 64.0333 },
      ]},
      { name: "Qarakol", nameUz: "Qorakol tumani", towns: [
        { name: "Qarakol", nameUz: "Qorakol", lat: 39.5500, lon: 63.8500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.5833, lon: 63.8833 },
        { name: "Jondor", nameUz: "Jondor", lat: 39.5167, lon: 63.8167 },
      ]},
      { name: "Qarovulbozor", nameUz: "Qorovulbozor tumani", towns: [
        { name: "Qarovulbozor", nameUz: "Qorovulbozor", lat: 39.4833, lon: 63.8667 },
        { name: "Amudaryo", nameUz: "Amudaryo", lat: 39.4500, lon: 63.9000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.5167, lon: 63.8333 },
      ]},
      { name: "Romitan", nameUz: "Romitan tumani", towns: [
        { name: "Romitan", nameUz: "Romitan", lat: 39.9275, lon: 64.3800 },
        { name: "Vobkent", nameUz: "Vobkent", lat: 40.0333, lon: 64.5167 },
        { name: "Pirmast", nameUz: "Pirmast", lat: 39.9000, lon: 64.3500 },
        { name: "Olimkent", nameUz: "Olimkent", lat: 39.9500, lon: 64.4000 },
      ]},
      { name: "Shofirkon", nameUz: "Shofirkon tumani", towns: [
        { name: "Shofirkon", nameUz: "Shofirkon", lat: 40.1167, lon: 64.5000 },
        { name: "Toshrabot", nameUz: "Toshrabot", lat: 40.1500, lon: 64.5333 },
        { name: "Boyorvon", nameUz: "Boyorvon", lat: 40.0833, lon: 64.4833 },
        { name: "Qorovulbozor", nameUz: "Qorovulbozor", lat: 40.1333, lon: 64.4667 },
      ]},
      { name: "Vobkent", nameUz: "Vobkent tumani", towns: [
        { name: "Vobkent", nameUz: "Vobkent", lat: 40.0333, lon: 64.5167 },
        { name: "Qarshi", nameUz: "Qarshi", lat: 40.0667, lon: 64.5500 },
        { name: "Yangibog'", nameUz: "Yangibog'", lat: 40.0000, lon: 64.5000 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 5. FARG'ONA VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Fergana Region",
    nameUz: "Farg'ona viloyati",
    capital: { name: "Fergana", nameUz: "Farg'ona", lat: 40.3842, lon: 71.7843 },
    districts: [
      { name: "Fergana City", nameUz: "Farg'ona shahar", towns: [
        { name: "Fergana", nameUz: "Farg'ona", lat: 40.3842, lon: 71.7843 },
        { name: "New Margilan", nameUz: "Yangi Marg'ilon", lat: 40.4200, lon: 71.7500 },
        { name: "Quvasoy", nameUz: "Quvasoy", lat: 40.3000, lon: 71.9667 },
      ]},
      { name: "Margilan City", nameUz: "Marg'ilon shahar", towns: [
        { name: "Margilan", nameUz: "Marg'ilon", lat: 40.4714, lon: 71.7272 },
        { name: "Eski Marg'ilon", nameUz: "Eski Marg'ilon", lat: 40.4900, lon: 71.7000 },
      ]},
      { name: "Kokand City", nameUz: "Qo'qon shahar", towns: [
        { name: "Kokand", nameUz: "Qo'qon", lat: 40.5286, lon: 70.9422 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.5100, lon: 70.9600 },
      ]},
      { name: "Bagdod", nameUz: "Bag'dod tumani", towns: [
        { name: "Bagdod", nameUz: "Bag'dod", lat: 40.5333, lon: 71.7667 },
        { name: "Uchtepa", nameUz: "Uchtepa", lat: 40.5500, lon: 71.7500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.5167, lon: 71.7833 },
      ]},
      { name: "Beshariq", nameUz: "Beshariq tumani", towns: [
        { name: "Beshariq", nameUz: "Beshariq", lat: 40.4333, lon: 70.6167 },
        { name: "Soqtepa", nameUz: "Soqtepa", lat: 40.4500, lon: 70.6500 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 40.4167, lon: 70.5833 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.4667, lon: 70.5500 },
      ]},
      { name: "Buvayda", nameUz: "Buvayda tumani", towns: [
        { name: "Buvayda", nameUz: "Buvayda", lat: 40.2167, lon: 71.6833 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.2000, lon: 71.7000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.2333, lon: 71.6667 },
      ]},
      { name: "Dangara", nameUz: "Dang'ara tumani", towns: [
        { name: "Dangara", nameUz: "Dang'ara", lat: 40.6333, lon: 71.3500 },
        { name: "Qorasuv", nameUz: "Qorasuv", lat: 40.6500, lon: 71.3833 },
        { name: "Tinchlik", nameUz: "Tinchlik", lat: 40.6167, lon: 71.3333 },
      ]},
      { name: "Fergana (rural)", nameUz: "Farg'ona tumani", towns: [
        { name: "Quva", nameUz: "Quva", lat: 40.5167, lon: 71.7667 },
        { name: "Toshloq", nameUz: "Toshloq", lat: 40.4667, lon: 70.7667 },
        { name: "Oltiariq", nameUz: "Oltiariq", lat: 40.5000, lon: 71.6333 },
      ]},
      { name: "Furqat", nameUz: "Furqat tumani", towns: [
        { name: "Furqat", nameUz: "Furqat", lat: 40.3333, lon: 71.6667 },
        { name: "Quva", nameUz: "Quva", lat: 40.5167, lon: 71.7667 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 40.3500, lon: 71.6500 },
        { name: "Samarqand", nameUz: "Samarqand qishlog'i", lat: 40.3167, lon: 71.6333 },
      ]},
      { name: "Kushtepa", nameUz: "Qo'shtepa tumani", towns: [
        { name: "Kushtepa", nameUz: "Qo'shtepa", lat: 40.3833, lon: 71.5333 },
        { name: "Soxtarosh", nameUz: "Soxtarosh", lat: 40.3667, lon: 71.5500 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.4000, lon: 71.5167 },
      ]},
      { name: "Oltiariq", nameUz: "Oltiariq tumani", towns: [
        { name: "Oltiariq", nameUz: "Oltiariq", lat: 40.5000, lon: 71.6333 },
        { name: "Bag'ishamol", nameUz: "Bag'ishamol", lat: 40.5167, lon: 71.6500 },
        { name: "Toshbuloq", nameUz: "Toshbuloq", lat: 40.4833, lon: 71.6167 },
      ]},
      { name: "Oqtepa", nameUz: "Oqtepa tumani", towns: [
        { name: "Oqtepa", nameUz: "Oqtepa", lat: 40.3833, lon: 71.4667 },
        { name: "Uzgarish", nameUz: "Uzgarish", lat: 40.3667, lon: 71.4500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.4000, lon: 71.4833 },
      ]},
      { name: "Rishton", nameUz: "Rishton tumani", towns: [
        { name: "Rishton", nameUz: "Rishton", lat: 40.3553, lon: 71.2875 },
        { name: "Qorasuv", nameUz: "Qorasuv", lat: 40.3333, lon: 71.3000 },
        { name: "Soqtepa", nameUz: "Soqtepa", lat: 40.3750, lon: 71.3167 },
        { name: "Hamza", nameUz: "Hamza", lat: 40.3667, lon: 71.2667 },
      ]},
      { name: "Toshloq", nameUz: "Toshloq tumani", towns: [
        { name: "Toshloq", nameUz: "Toshloq", lat: 40.4667, lon: 70.7667 },
        { name: "Hamza", nameUz: "Hamza", lat: 40.4500, lon: 70.7833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.4833, lon: 70.7500 },
      ]},
      { name: "Uchkoprik", nameUz: "Uchko'prik tumani", towns: [
        { name: "Uchkoprik", nameUz: "Uchko'prik", lat: 40.2333, lon: 71.2833 },
        { name: "Tinchlik", nameUz: "Tinchlik", lat: 40.2500, lon: 71.3000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.2167, lon: 71.2667 },
      ]},
      { name: "Uzbekistan", nameUz: "O'zbekiston tumani", towns: [
        { name: "Uzbekistan", nameUz: "O'zbekiston", lat: 40.3167, lon: 71.8833 },
        { name: "Yozyovon", nameUz: "Yozyovon", lat: 40.2000, lon: 71.5333 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.3000, lon: 71.9000 },
      ]},
      { name: "Yozyovon", nameUz: "Yozyovon tumani", towns: [
        { name: "Yozyovon", nameUz: "Yozyovon", lat: 40.2000, lon: 71.5333 },
        { name: "Oltiariq", nameUz: "Oltiariq", lat: 40.2167, lon: 71.5500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.1833, lon: 71.5167 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 6. JIZZAX VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Jizzakh Region",
    nameUz: "Jizzax viloyati",
    capital: { name: "Jizzakh", nameUz: "Jizzax", lat: 40.1158, lon: 67.8422 },
    districts: [
      { name: "Jizzakh City", nameUz: "Jizzax shahar", towns: [
        { name: "Jizzakh", nameUz: "Jizzax", lat: 40.1158, lon: 67.8422 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.1333, lon: 67.8667 },
      ]},
      { name: "Arnasoy", nameUz: "Arnasoy tumani", towns: [
        { name: "Arnasoy", nameUz: "Arnasoy", lat: 40.4333, lon: 67.1000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.4000, lon: 67.1500 },
        { name: "Dustlik", nameUz: "Do'stlik", lat: 40.4667, lon: 67.0667 },
        { name: "Mirzacho'l", nameUz: "Mirzacho'l", lat: 40.5000, lon: 67.1667 },
      ]},
      { name: "Bakhmal", nameUz: "Baxmal tumani", towns: [
        { name: "Bakhmal", nameUz: "Baxmal", lat: 40.0000, lon: 68.0833 },
        { name: "Zomin", nameUz: "Zomin", lat: 39.9500, lon: 68.4000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0167, lon: 68.1167 },
        { name: "Baxmal qishlog'i", nameUz: "Baxmal qishlog'i", lat: 39.9833, lon: 68.0667 },
      ]},
      { name: "Dustlik", nameUz: "Do'stlik tumani", towns: [
        { name: "Dustlik", nameUz: "Do'stlik", lat: 40.5097, lon: 67.9503 },
        { name: "Fotimaobod", nameUz: "Fotimaobod", lat: 40.5333, lon: 67.9833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.4833, lon: 67.9167 },
      ]},
      { name: "Forish", nameUz: "Forish tumani", towns: [
        { name: "Forish", nameUz: "Forish", lat: 39.9000, lon: 67.8333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.9167, lon: 67.8167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.8833, lon: 67.8500 },
      ]},
      { name: "Gallaorol", nameUz: "G'allaorol tumani", towns: [
        { name: "Gallaorol", nameUz: "G'allaorol", lat: 40.2819, lon: 67.9764 },
        { name: "Pakhtakor", nameUz: "Paxtakor", lat: 40.3333, lon: 67.9500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.3000, lon: 68.0000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.2667, lon: 67.9500 },
      ]},
      { name: "Mirzachol", nameUz: "Mirzacho'l tumani", towns: [
        { name: "Mirzachol", nameUz: "Mirzacho'l", lat: 40.6667, lon: 68.5000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.6500, lon: 68.5333 },
        { name: "Oq Oltin", nameUz: "Oq Oltin", lat: 40.6833, lon: 68.4667 },
      ]},
      { name: "Pakhtakor", nameUz: "Paxtakor tumani", towns: [
        { name: "Pakhtakor", nameUz: "Paxtakor", lat: 40.3333, lon: 67.9500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.3500, lon: 67.9667 },
        { name: "Guliston", nameUz: "Guliston", lat: 40.3167, lon: 67.9333 },
      ]},
      { name: "Sharofrasidov", nameUz: "Sharof Rashidov tumani", towns: [
        { name: "Sharofrasidov", nameUz: "Sharof Rashidov", lat: 40.5667, lon: 67.8167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.5833, lon: 67.8333 },
      ]},
      { name: "Yangiobod", nameUz: "Yangiobod tumani", towns: [
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0000, lon: 68.1667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.0167, lon: 68.1333 },
      ]},
      { name: "Zafarabad", nameUz: "Zafarobod tumani", towns: [
        { name: "Zafarabad", nameUz: "Zafarobod", lat: 40.5333, lon: 67.6167 },
        { name: "Dustlik", nameUz: "Do'stlik", lat: 40.5167, lon: 67.5833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.5500, lon: 67.6500 },
      ]},
      { name: "Zarbdor", nameUz: "Zarbdor tumani", towns: [
        { name: "Zarbdor", nameUz: "Zarbdor", lat: 40.0500, lon: 67.5833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0333, lon: 67.6167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.0667, lon: 67.5500 },
      ]},
      { name: "Zomin", nameUz: "Zomin tumani", towns: [
        { name: "Zomin", nameUz: "Zomin", lat: 39.9500, lon: 68.4000 },
        { name: "Zomin Resort", nameUz: "Zomin kurort", lat: 39.9833, lon: 68.4833 },
        { name: "G'allaobod", nameUz: "G'allaobod", lat: 39.9333, lon: 68.3667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.9167, lon: 68.4333 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 7. XORAZM VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Khorezm Region",
    nameUz: "Xorazm viloyati",
    capital: { name: "Urgench", nameUz: "Urganch", lat: 41.5522, lon: 60.6367 },
    districts: [
      { name: "Urgench City", nameUz: "Urganch shahar", towns: [
        { name: "Urgench", nameUz: "Urganch", lat: 41.5522, lon: 60.6367 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.5333, lon: 60.6000 },
      ]},
      { name: "Khiva City", nameUz: "Xiva shahar", towns: [
        { name: "Khiva", nameUz: "Xiva", lat: 41.3780, lon: 60.3627 },
        { name: "Ichan Qala", nameUz: "Ichon Qal'a", lat: 41.3778, lon: 60.3625 },
      ]},
      { name: "Bogot", nameUz: "Bog'ot tumani", towns: [
        { name: "Bogot", nameUz: "Bog'ot", lat: 41.6333, lon: 60.9000 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.6500, lon: 60.9333 },
        { name: "Qorovul", nameUz: "Qorovul", lat: 41.6167, lon: 60.8667 },
      ]},
      { name: "Gurlan", nameUz: "Gurlan tumani", towns: [
        { name: "Gurlan", nameUz: "Gurlan", lat: 41.8333, lon: 60.3333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.8500, lon: 60.3500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.8167, lon: 60.3167 },
        { name: "Tuproqqala", nameUz: "Tuproqqal'a", lat: 42.0000, lon: 60.3833 },
      ]},
      { name: "Hazorasp", nameUz: "Hazorasp tumani", towns: [
        { name: "Hazorasp", nameUz: "Hazorasp", lat: 41.3167, lon: 61.0167 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.3333, lon: 61.0500 },
        { name: "Qorovul", nameUz: "Qorovul", lat: 41.3000, lon: 60.9833 },
        { name: "Turtkul", nameUz: "To'rtko'l", lat: 41.5500, lon: 61.0100 },
      ]},
      { name: "Khanka", nameUz: "Xonqa tumani", towns: [
        { name: "Khanka", nameUz: "Xonqa", lat: 41.6167, lon: 60.7667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.6333, lon: 60.7833 },
        { name: "Bog'ot", nameUz: "Bog'ot", lat: 41.6333, lon: 60.9000 },
      ]},
      { name: "Kushkupir", nameUz: "Qo'shko'pir tumani", towns: [
        { name: "Kushkupir", nameUz: "Qo'shko'pir", lat: 41.4333, lon: 60.1333 },
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.4167, lon: 60.1167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.4500, lon: 60.1500 },
      ]},
      { name: "Shovot", nameUz: "Shovot tumani", towns: [
        { name: "Shovot", nameUz: "Shovot", lat: 41.4667, lon: 60.5000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.4833, lon: 60.5167 },
        { name: "Qorovul", nameUz: "Qorovul", lat: 41.4500, lon: 60.4833 },
      ]},
      { name: "Tuproqqala", nameUz: "Tuproqqal'a tumani", towns: [
        { name: "Tuproqqala", nameUz: "Tuproqqal'a", lat: 42.0000, lon: 60.3833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.0167, lon: 60.4000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.9833, lon: 60.3667 },
      ]},
      { name: "Urgench (rural)", nameUz: "Urganch tumani", towns: [
        { name: "Urgench rural", nameUz: "Urganch tumani", lat: 41.5500, lon: 60.6333 },
        { name: "Shofirkon", nameUz: "Shofirkon", lat: 41.5333, lon: 60.6167 },
      ]},
      { name: "Yangiariq", nameUz: "Yangiariq tumani", towns: [
        { name: "Yangiariq", nameUz: "Yangiariq", lat: 41.2000, lon: 60.6000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.1833, lon: 60.5833 },
        { name: "Xonqa", nameUz: "Xonqa", lat: 41.2167, lon: 60.6167 },
      ]},
      { name: "Yangibozor", nameUz: "Yangibozor tumani", towns: [
        { name: "Yangibozor", nameUz: "Yangibozor", lat: 41.9833, lon: 59.7667 },
        { name: "Qo'ng'irot", nameUz: "Qo'ng'irot", lat: 43.0722, lon: 58.8972 },
        { name: "Beruniy", nameUz: "Beruniy", lat: 41.6889, lon: 60.7500 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 8. NAMANGAN VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Namangan Region",
    nameUz: "Namangan viloyati",
    capital: { name: "Namangan", nameUz: "Namangan", lat: 41.0011, lon: 71.6728 },
    districts: [
      { name: "Namangan City", nameUz: "Namangan shahar", towns: [
        { name: "Namangan", nameUz: "Namangan", lat: 41.0011, lon: 71.6728 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.0200, lon: 71.6500 },
        { name: "Uchqo'rg'on", nameUz: "Uchqo'rg'on", lat: 41.1167, lon: 72.0833 },
      ]},
      { name: "Chortoq", nameUz: "Chortoq tumani", towns: [
        { name: "Chortoq", nameUz: "Chortoq", lat: 41.0728, lon: 71.8425 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 41.0900, lon: 71.8667 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 41.0500, lon: 71.8167 },
        { name: "Oqtepa", nameUz: "Oqtepa", lat: 41.1000, lon: 71.8333 },
      ]},
      { name: "Chust", nameUz: "Chust tumani", towns: [
        { name: "Chust", nameUz: "Chust", lat: 41.0064, lon: 71.2372 },
        { name: "Pop", nameUz: "Pop", lat: 40.8833, lon: 71.1000 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.9667, lon: 71.2167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.0333, lon: 71.2667 },
      ]},
      { name: "Davlatobod", nameUz: "Davlatobod tumani", towns: [
        { name: "Davlatobod", nameUz: "Davlatobod", lat: 40.9667, lon: 71.4667 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 40.9833, lon: 71.4833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.9500, lon: 71.4500 },
      ]},
      { name: "Kosonsoy", nameUz: "Kosonsoy tumani", towns: [
        { name: "Kosonsoy", nameUz: "Kosonsoy", lat: 41.2500, lon: 71.5500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.2667, lon: 71.5667 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 41.2333, lon: 71.5333 },
      ]},
      { name: "Mingbuloq", nameUz: "Mingbuloq tumani", towns: [
        { name: "Mingbuloq", nameUz: "Mingbuloq", lat: 41.0667, lon: 71.3833 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 41.0833, lon: 71.4000 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 41.0500, lon: 71.3667 },
      ]},
      { name: "Namangan (rural)", nameUz: "Namangan tumani", towns: [
        { name: "Uychi", nameUz: "Uychi", lat: 41.0333, lon: 71.8167 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 41.0167, lon: 71.7833 },
        { name: "Oqtepa", nameUz: "Oqtepa", lat: 41.0500, lon: 71.8000 },
      ]},
      { name: "Norin", nameUz: "Norin tumani", towns: [
        { name: "Norin", nameUz: "Norin", lat: 41.1683, lon: 73.9892 },
        { name: "Uchqorgon", nameUz: "Uchqo'rg'on", lat: 41.1167, lon: 72.0833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.1500, lon: 73.9500 },
      ]},
      { name: "Pop", nameUz: "Pop tumani", towns: [
        { name: "Pop", nameUz: "Pop", lat: 40.8833, lon: 71.1000 },
        { name: "Pap", nameUz: "Pap", lat: 40.8667, lon: 71.1167 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 40.8500, lon: 71.0833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.9000, lon: 71.1333 },
      ]},
      { name: "Toraqorgon", nameUz: "To'raqo'rg'on tumani", towns: [
        { name: "Toraqorgon", nameUz: "To'raqo'rg'on", lat: 40.9719, lon: 71.5331 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 40.9900, lon: 71.5500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.9500, lon: 71.5167 },
      ]},
      { name: "Uchqorgon", nameUz: "Uchqo'rg'on tumani", towns: [
        { name: "Uchqorgon", nameUz: "Uchqo'rg'on", lat: 41.1167, lon: 72.0833 },
        { name: "Yangiqishloq", nameUz: "Yangiqishloq", lat: 41.1333, lon: 72.1000 },
        { name: "Qoradaryo", nameUz: "Qoradaryo", lat: 41.1000, lon: 72.0667 },
      ]},
      { name: "Yangiqorgon", nameUz: "Yangiqo'rg'on tumani", towns: [
        { name: "Yangiqorgon", nameUz: "Yangiqo'rg'on", lat: 40.9167, lon: 71.9667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.9333, lon: 71.9833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.9000, lon: 71.9500 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 9. NAVOIY VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Navoi Region",
    nameUz: "Navoiy viloyati",
    capital: { name: "Navoi", nameUz: "Navoiy", lat: 40.0842, lon: 65.3791 },
    districts: [
      { name: "Navoi City", nameUz: "Navoiy shahar", towns: [
        { name: "Navoi", nameUz: "Navoiy", lat: 40.0842, lon: 65.3791 },
        { name: "Karmana", nameUz: "Karmana", lat: 40.1394, lon: 65.3625 },
        { name: "Yangirabot", nameUz: "Yangirabot", lat: 40.1000, lon: 65.4000 },
      ]},
      { name: "Zarafshan City", nameUz: "Zarafshon shahar", towns: [
        { name: "Zarafshan", nameUz: "Zarafshon", lat: 41.5649, lon: 64.2006 },
        { name: "Muruntau", nameUz: "Muruntov", lat: 41.5167, lon: 64.5833 },
      ]},
      { name: "Karmana", nameUz: "Karmana tumani", towns: [
        { name: "Karmana", nameUz: "Karmana", lat: 40.1394, lon: 65.3625 },
        { name: "Yangirabot", nameUz: "Yangirabot", lat: 40.1600, lon: 65.3900 },
        { name: "Qiziltepa", nameUz: "Qiziltepa", lat: 40.1333, lon: 65.5000 },
      ]},
      { name: "Konimex", nameUz: "Konimex tumani", towns: [
        { name: "Konimex", nameUz: "Konimex", lat: 41.4167, lon: 64.4833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.4333, lon: 64.5000 },
      ]},
      { name: "Navbahor", nameUz: "Navbahor tumani", towns: [
        { name: "Navbahor", nameUz: "Navbahor", lat: 40.2833, lon: 64.8333 },
        { name: "Qiziltepa", nameUz: "Qiziltepa", lat: 40.3000, lon: 64.8667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.2667, lon: 64.8000 },
      ]},
      { name: "Nurota", nameUz: "Nurota tumani", towns: [
        { name: "Nurota", nameUz: "Nurota", lat: 40.5694, lon: 65.6942 },
        { name: "Hayot", nameUz: "Hayot", lat: 40.5500, lon: 65.7333 },
        { name: "Yangirabot", nameUz: "Yangirabot", lat: 40.5833, lon: 65.7000 },
        { name: "Konimex", nameUz: "Konimex", lat: 40.5333, lon: 65.6500 },
      ]},
      { name: "Qiziltepa", nameUz: "Qiziltepa tumani", towns: [
        { name: "Qiziltepa", nameUz: "Qiziltepa", lat: 40.1333, lon: 65.5000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.1500, lon: 65.5333 },
        { name: "Oltiariq", nameUz: "Oltiariq", lat: 40.1167, lon: 65.4667 },
      ]},
      { name: "Tomdi", nameUz: "Tomdi tumani", towns: [
        { name: "Tomdi", nameUz: "Tomdi", lat: 41.7333, lon: 62.0833 },
        { name: "Zafarobod", nameUz: "Zafarobod", lat: 41.9000, lon: 62.2000 },
        { name: "Uchquduq", nameUz: "Uchquduq", lat: 42.1681, lon: 63.5553 },
      ]},
      { name: "Uchquduq", nameUz: "Uchquduq tumani", towns: [
        { name: "Uchquduq", nameUz: "Uchquduq", lat: 42.1681, lon: 63.5553 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.1833, lon: 63.5833 },
      ]},
      { name: "Xatirchi", nameUz: "Xatirchi tumani", towns: [
        { name: "Xatirchi", nameUz: "Xatirchi", lat: 40.0000, lon: 65.2167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0167, lon: 65.2500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.9833, lon: 65.1833 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 10. QASHQADARYO VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Kashkadarya Region",
    nameUz: "Qashqadaryo viloyati",
    capital: { name: "Karshi", nameUz: "Qarshi", lat: 38.8664, lon: 65.7921 },
    districts: [
      { name: "Karshi City", nameUz: "Qarshi shahar", towns: [
        { name: "Karshi", nameUz: "Qarshi", lat: 38.8664, lon: 65.7921 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.8833, lon: 65.8000 },
        { name: "Koson", nameUz: "Koson", lat: 38.5333, lon: 65.5833 },
      ]},
      { name: "Chirakchi", nameUz: "Chiroqchi tumani", towns: [
        { name: "Chirakchi", nameUz: "Chiroqchi", lat: 38.6167, lon: 66.5667 },
        { name: "Yangibog'", nameUz: "Yangibog'", lat: 38.6333, lon: 66.5833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.6000, lon: 66.5500 },
      ]},
      { name: "Dekhkanabad", nameUz: "Dehqonobod tumani", towns: [
        { name: "Dekhkanabad", nameUz: "Dehqonobod", lat: 38.5333, lon: 66.5333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.5167, lon: 66.5167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.5500, lon: 66.5500 },
      ]},
      { name: "Guzor", nameUz: "G'uzor tumani", towns: [
        { name: "Guzor", nameUz: "G'uzor", lat: 38.6167, lon: 66.2500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.6333, lon: 66.2667 },
        { name: "Muborak", nameUz: "Muborak", lat: 39.2667, lon: 65.1500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.6000, lon: 66.2333 },
      ]},
      { name: "Kamashi", nameUz: "Kamashi tumani", towns: [
        { name: "Kamashi", nameUz: "Kamashi", lat: 38.8500, lon: 65.9333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.8667, lon: 65.9500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.8333, lon: 65.9167 },
      ]},
      { name: "Kasbi", nameUz: "Kasbi tumani", towns: [
        { name: "Kasbi", nameUz: "Kasbi", lat: 38.5833, lon: 66.0833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.6000, lon: 66.1000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.5667, lon: 66.0667 },
      ]},
      { name: "Kitob", nameUz: "Kitob tumani", towns: [
        { name: "Kitob", nameUz: "Kitob", lat: 39.1333, lon: 66.8500 },
        { name: "Shahrisabz", nameUz: "Shahrisabz", lat: 39.0547, lon: 66.8330 },
        { name: "Chigatoy", nameUz: "Chig'atoy", lat: 39.0000, lon: 66.8000 },
        { name: "Yakkabog", nameUz: "Yakkabog'", lat: 38.9333, lon: 66.7833 },
      ]},
      { name: "Koson", nameUz: "Koson tumani", towns: [
        { name: "Koson", nameUz: "Koson", lat: 38.5333, lon: 65.5833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.5500, lon: 65.6000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.5167, lon: 65.5667 },
      ]},
      { name: "Mirishkor", nameUz: "Mirishkor tumani", towns: [
        { name: "Mirishkor", nameUz: "Mirishkor", lat: 38.7000, lon: 65.5500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.7167, lon: 65.5667 },
        { name: "Nishon", nameUz: "Nishon", lat: 38.9833, lon: 65.9667 },
      ]},
      { name: "Mubarek", nameUz: "Muborak tumani", towns: [
        { name: "Mubarek", nameUz: "Muborak", lat: 39.2667, lon: 65.1500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.2833, lon: 65.1667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.2500, lon: 65.1333 },
      ]},
      { name: "Nishon", nameUz: "Nishon tumani", towns: [
        { name: "Nishon", nameUz: "Nishon", lat: 38.9833, lon: 65.9667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.0000, lon: 65.9833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.9667, lon: 65.9500 },
      ]},
      { name: "Qamashi", nameUz: "Qamashi tumani", towns: [
        { name: "Qamashi", nameUz: "Qamashi", lat: 38.8667, lon: 66.7167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.8833, lon: 66.7333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.8500, lon: 66.7000 },
      ]},
      { name: "Shahrisabz", nameUz: "Shahrisabz tumani", towns: [
        { name: "Shahrisabz", nameUz: "Shahrisabz", lat: 39.0547, lon: 66.8330 },
        { name: "Chigatoy", nameUz: "Chig'atoy", lat: 39.0000, lon: 66.8000 },
        { name: "Kitob", nameUz: "Kitob", lat: 39.1333, lon: 66.8500 },
        { name: "Oqdarband", nameUz: "Oqdarband", lat: 39.0833, lon: 66.9000 },
      ]},
      { name: "Yakkabog", nameUz: "Yakkabog' tumani", towns: [
        { name: "Yakkabog", nameUz: "Yakkabog'", lat: 38.9333, lon: 66.7833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.9500, lon: 66.8000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.9167, lon: 66.7667 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 11. SAMARQAND VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Samarkand Region",
    nameUz: "Samarqand viloyati",
    capital: { name: "Samarkand", nameUz: "Samarqand", lat: 39.6542, lon: 66.9597 },
    districts: [
      { name: "Samarkand City", nameUz: "Samarqand shahar", towns: [
        { name: "Samarkand", nameUz: "Samarqand", lat: 39.6542, lon: 66.9597 },
        { name: "Registon", nameUz: "Registon", lat: 39.6558, lon: 66.9758 },
        { name: "Afrosiyob", nameUz: "Afrosiyob", lat: 39.6667, lon: 66.9833 },
      ]},
      { name: "Kattaqorgon City", nameUz: "Kattaqo'rg'on shahar", towns: [
        { name: "Kattaqorgon", nameUz: "Kattaqo'rg'on", lat: 39.8975, lon: 66.2534 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.9167, lon: 66.2667 },
      ]},
      { name: "Bulungur", nameUz: "Bulung'ur tumani", towns: [
        { name: "Bulungur", nameUz: "Bulung'ur", lat: 39.7667, lon: 67.2667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.7833, lon: 67.2833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.7500, lon: 67.2500 },
        { name: "Jomboy", nameUz: "Jomboy", lat: 39.7000, lon: 67.1167 },
      ]},
      { name: "Ishtixon", nameUz: "Ishtixon tumani", towns: [
        { name: "Ishtixon", nameUz: "Ishtixon", lat: 39.9833, lon: 66.4833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0000, lon: 66.5000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.9667, lon: 66.4667 },
        { name: "Kattaqo'rg'on", nameUz: "Kattaqo'rg'on", lat: 39.8975, lon: 66.2534 },
      ]},
      { name: "Jomboy", nameUz: "Jomboy tumani", towns: [
        { name: "Jomboy", nameUz: "Jomboy", lat: 39.7000, lon: 67.1167 },
        { name: "Kuylyuk", nameUz: "Ko'yliq", lat: 39.6667, lon: 67.1500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.7167, lon: 67.1333 },
        { name: "Oqdaryo", nameUz: "Oqdaryo", lat: 40.1833, lon: 66.9167 },
      ]},
      { name: "Kattaqorgon (rural)", nameUz: "Kattaqo'rg'on tumani", towns: [
        { name: "Kattaqorgon", nameUz: "Kattaqo'rg'on", lat: 39.8975, lon: 66.2534 },
        { name: "Ishtixon", nameUz: "Ishtixon", lat: 39.9833, lon: 66.4833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.9333, lon: 66.3000 },
      ]},
      { name: "Narpay", nameUz: "Narpay tumani", towns: [
        { name: "Narpay", nameUz: "Narpay", lat: 39.8000, lon: 66.9500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.8167, lon: 66.9667 },
        { name: "Oqdaryo", nameUz: "Oqdaryo", lat: 39.8333, lon: 66.9833 },
      ]},
      { name: "Nurobod", nameUz: "Nurobod tumani", towns: [
        { name: "Nurobod", nameUz: "Nurobod", lat: 39.4833, lon: 67.8667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.5000, lon: 67.8833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.4667, lon: 67.8500 },
      ]},
      { name: "Oqdaryo", nameUz: "Oqdaryo tumani", towns: [
        { name: "Oqdaryo", nameUz: "Oqdaryo", lat: 40.1833, lon: 66.9167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.2000, lon: 66.9333 },
        { name: "Jomboy", nameUz: "Jomboy", lat: 39.7000, lon: 67.1167 },
      ]},
      { name: "Pastdargom", nameUz: "Pastdarg'om tumani", towns: [
        { name: "Pastdargom", nameUz: "Pastdarg'om", lat: 39.4667, lon: 66.8333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.4833, lon: 66.8500 },
        { name: "Urgut", nameUz: "Urgut", lat: 39.4019, lon: 67.2533 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.4500, lon: 66.8167 },
      ]},
      { name: "Paxtachi", nameUz: "Paxtachi tumani", towns: [
        { name: "Paxtachi", nameUz: "Paxtachi", lat: 39.9167, lon: 67.2833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.9333, lon: 67.3000 },
        { name: "Bulungur", nameUz: "Bulung'ur", lat: 39.7667, lon: 67.2667 },
      ]},
      { name: "Payariq", nameUz: "Payariq tumani", towns: [
        { name: "Payariq", nameUz: "Payariq", lat: 39.8000, lon: 66.8667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.8167, lon: 66.8833 },
        { name: "Narpay", nameUz: "Narpay", lat: 39.8000, lon: 66.9500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.7833, lon: 66.8500 },
      ]},
      { name: "Qoshrabot", nameUz: "Qo'shrabot tumani", towns: [
        { name: "Qoshrabot", nameUz: "Qo'shrabot", lat: 40.0167, lon: 67.4667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.0333, lon: 67.4833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.0000, lon: 67.4500 },
      ]},
      { name: "Toyloq", nameUz: "Toyloq tumani", towns: [
        { name: "Toyloq", nameUz: "Toyloq", lat: 39.6167, lon: 66.5333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.6333, lon: 66.5500 },
        { name: "Kattaqo'rg'on", nameUz: "Kattaqo'rg'on", lat: 39.8975, lon: 66.2534 },
      ]},
      { name: "Urgut", nameUz: "Urgut tumani", towns: [
        { name: "Urgut", nameUz: "Urgut", lat: 39.4019, lon: 67.2533 },
        { name: "Tangitarosh", nameUz: "Tang'itarosh", lat: 39.3833, lon: 67.3000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 39.4200, lon: 67.2833 },
        { name: "Omonqo'ton", nameUz: "Omonqo'ton", lat: 39.3667, lon: 67.3333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 39.4333, lon: 67.2333 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 12. SIRDARYO VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Sirdarya Region",
    nameUz: "Sirdaryo viloyati",
    capital: { name: "Gulistan", nameUz: "Guliston", lat: 40.4894, lon: 68.7832 },
    districts: [
      { name: "Gulistan City", nameUz: "Guliston shahar", towns: [
        { name: "Gulistan", nameUz: "Guliston", lat: 40.4894, lon: 68.7832 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.5000, lon: 68.8000 },
      ]},
      { name: "Shirin City", nameUz: "Shirin shahar", towns: [
        { name: "Shirin", nameUz: "Shirin", lat: 40.5906, lon: 68.8264 },
        { name: "Yangirabot", nameUz: "Yangirabot", lat: 40.6000, lon: 68.8333 },
      ]},
      { name: "Baxt", nameUz: "Baxt tumani", towns: [
        { name: "Baxt", nameUz: "Baxt", lat: 40.6167, lon: 67.8833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.6333, lon: 67.9000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.6000, lon: 67.8667 },
      ]},
      { name: "Boyovut", nameUz: "Boyovut tumani", towns: [
        { name: "Boyovut", nameUz: "Boyovut", lat: 40.7167, lon: 68.0167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.7333, lon: 68.0333 },
        { name: "Sardoba", nameUz: "Sardoba", lat: 40.6333, lon: 67.9333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.7000, lon: 68.0000 },
      ]},
      { name: "Gulistan (rural)", nameUz: "Guliston tumani", towns: [
        { name: "Sirdaryosk", nameUz: "Sirdaryo", lat: 40.8333, lon: 68.6667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.8500, lon: 68.6833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.8167, lon: 68.6500 },
      ]},
      { name: "Mirzaabad", nameUz: "Mirzaobod tumani", towns: [
        { name: "Mirzaabad", nameUz: "Mirzaobod", lat: 40.4667, lon: 68.5667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.4833, lon: 68.5833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.4500, lon: 68.5500 },
      ]},
      { name: "Oqoltin", nameUz: "Oqoltin tumani", towns: [
        { name: "Oqoltin", nameUz: "Oqoltin", lat: 40.6667, lon: 68.7000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.6833, lon: 68.7167 },
        { name: "Shirin", nameUz: "Shirin", lat: 40.5906, lon: 68.8264 },
      ]},
      { name: "Sardoba", nameUz: "Sardoba tumani", towns: [
        { name: "Sardoba", nameUz: "Sardoba", lat: 40.6333, lon: 67.9333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.6500, lon: 67.9500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.6167, lon: 67.9167 },
      ]},
      { name: "Saykhunabad", nameUz: "Sayxunobod tumani", towns: [
        { name: "Saykhunabad", nameUz: "Sayxunobod", lat: 40.6167, lon: 68.3167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.6333, lon: 68.3333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.6000, lon: 68.3000 },
      ]},
      { name: "Xovos", nameUz: "Xovos tumani", towns: [
        { name: "Xovos", nameUz: "Xovos", lat: 40.7667, lon: 68.3667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 40.7833, lon: 68.3833 },
        { name: "Boyovut", nameUz: "Boyovut", lat: 40.7167, lon: 68.0167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 40.7500, lon: 68.3500 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 13. SURXONDARYO VILOYATI
  // ─────────────────────────────────────────────────
  {
    name: "Surkhandarya Region",
    nameUz: "Surxondaryo viloyati",
    capital: { name: "Termez", nameUz: "Termiz", lat: 37.2244, lon: 67.2783 },
    districts: [
      { name: "Termez City", nameUz: "Termiz shahar", towns: [
        { name: "Termez", nameUz: "Termiz", lat: 37.2244, lon: 67.2783 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.2400, lon: 67.2900 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.2100, lon: 67.2600 },
      ]},
      { name: "Angor", nameUz: "Angor tumani", towns: [
        { name: "Angor", nameUz: "Angor", lat: 37.3500, lon: 67.1167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.3667, lon: 67.1333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.3333, lon: 67.1000 },
      ]},
      { name: "Bandixon", nameUz: "Bandixon tumani", towns: [
        { name: "Bandixon", nameUz: "Bandixon", lat: 37.9167, lon: 67.6500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.9333, lon: 67.6667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.9000, lon: 67.6333 },
      ]},
      { name: "Boysun", nameUz: "Boysun tumani", towns: [
        { name: "Boysun", nameUz: "Boysun", lat: 38.2000, lon: 67.1833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.2167, lon: 67.2000 },
        { name: "Sariosiyo", nameUz: "Sariosiyo", lat: 38.0667, lon: 67.9833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.1833, lon: 67.1667 },
      ]},
      { name: "Denau", nameUz: "Denov tumani", towns: [
        { name: "Denau", nameUz: "Denov", lat: 38.2720, lon: 67.8891 },
        { name: "Sariosiyo", nameUz: "Sariosiyo", lat: 38.0667, lon: 67.9833 },
        { name: "Qumqo'rg'on", nameUz: "Qumqo'rg'on", lat: 37.8833, lon: 67.7667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.2900, lon: 67.9000 },
      ]},
      { name: "Jarqorgon", nameUz: "Jarqo'rg'on tumani", towns: [
        { name: "Jarqorgon", nameUz: "Jarqo'rg'on", lat: 37.5333, lon: 67.4167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.5500, lon: 67.4333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.5167, lon: 67.4000 },
        { name: "Sherobod", nameUz: "Sherobod", lat: 37.6000, lon: 67.0333 },
      ]},
      { name: "Kumqorgon", nameUz: "Kumqo'rg'on tumani", towns: [
        { name: "Kumqorgon", nameUz: "Kumqo'rg'on", lat: 37.8833, lon: 67.7667 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.9000, lon: 67.7833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.8667, lon: 67.7500 },
      ]},
      { name: "Muzrabot", nameUz: "Muzrabot tumani", towns: [
        { name: "Muzrabot", nameUz: "Muzrabot", lat: 37.7333, lon: 67.1000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.7500, lon: 67.1167 },
        { name: "Angor", nameUz: "Angor", lat: 37.3500, lon: 67.1167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.7167, lon: 67.0833 },
      ]},
      { name: "Oltinsoy", nameUz: "Oltinsoy tumani", towns: [
        { name: "Oltinsoy", nameUz: "Oltinsoy", lat: 38.5000, lon: 67.5000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.5167, lon: 67.5167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.4833, lon: 67.4833 },
      ]},
      { name: "Qiziriq", nameUz: "Qiziriq tumani", towns: [
        { name: "Qiziriq", nameUz: "Qiziriq", lat: 37.4833, lon: 67.8167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.5000, lon: 67.8333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.4667, lon: 67.8000 },
      ]},
      { name: "Sariosiyo", nameUz: "Sariosiyo tumani", towns: [
        { name: "Sariosiyo", nameUz: "Sariosiyo", lat: 38.0667, lon: 67.9833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.0833, lon: 68.0000 },
        { name: "Denov", nameUz: "Denov", lat: 38.2720, lon: 67.8891 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 38.0500, lon: 67.9667 },
      ]},
      { name: "Sherobod", nameUz: "Sherobod tumani", towns: [
        { name: "Sherobod", nameUz: "Sherobod", lat: 37.6000, lon: 67.0333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.6167, lon: 67.0500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.5833, lon: 67.0167 },
      ]},
      { name: "Shorchi", nameUz: "Sho'rchi tumani", towns: [
        { name: "Shorchi", nameUz: "Sho'rchi", lat: 37.9833, lon: 67.7833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 38.0000, lon: 67.8000 },
        { name: "Kumqorgon", nameUz: "Kumqo'rg'on", lat: 37.8833, lon: 67.7667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.9667, lon: 67.7667 },
      ]},
      { name: "Uzun", nameUz: "Uzun tumani", towns: [
        { name: "Uzun", nameUz: "Uzun", lat: 37.6333, lon: 67.6167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 37.6500, lon: 67.6333 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 37.6167, lon: 67.6000 },
        { name: "Jarqo'rg'on", nameUz: "Jarqo'rg'on", lat: 37.5333, lon: 67.4167 },
      ]},
    ],
  },

  // ─────────────────────────────────────────────────
  // 14. QORAQALPOG'ISTON RESPUBLIKASI
  // ─────────────────────────────────────────────────
  {
    name: "Karakalpakstan Republic",
    nameUz: "Qoraqalpog'iston Respublikasi",
    capital: { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
    districts: [
      { name: "Nukus City", nameUz: "Nukus shahar", towns: [
        { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
        { name: "Junaydarya", nameUz: "Junaydarya", lat: 42.3833, lon: 59.7167 },
        { name: "Taxiatash", nameUz: "Taxiatosh", lat: 42.5178, lon: 59.8875 },
      ]},
      { name: "Amudarya", nameUz: "Amudaryo tumani", towns: [
        { name: "Amudarya", nameUz: "Amudaryo", lat: 41.4333, lon: 61.1000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.4500, lon: 61.1167 },
        { name: "Turtkul", nameUz: "To'rtko'l", lat: 41.5500, lon: 61.0100 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.4167, lon: 61.0833 },
      ]},
      { name: "Beruni", nameUz: "Beruniy tumani", towns: [
        { name: "Beruni", nameUz: "Beruniy", lat: 41.6889, lon: 60.7500 },
        { name: "Birinji May", nameUz: "Birinchi May", lat: 41.6500, lon: 60.8500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.7000, lon: 60.7667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.6667, lon: 60.7333 },
      ]},
      { name: "Bozataw", nameUz: "Bo'zatov tumani", towns: [
        { name: "Bozataw", nameUz: "Bo'zatov", lat: 43.0833, lon: 59.3333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 43.1000, lon: 59.3500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 43.0667, lon: 59.3167 },
      ]},
      { name: "Chimboy", nameUz: "Chimboy tumani", towns: [
        { name: "Chimboy", nameUz: "Chimboy", lat: 42.9333, lon: 59.7833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.9500, lon: 59.8000 },
        { name: "Kegeyli", nameUz: "Kegeyli", lat: 42.7667, lon: 59.6000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 42.9167, lon: 59.7667 },
      ]},
      { name: "Ellikqala", nameUz: "Ellikkala tumani", towns: [
        { name: "Ellikqala", nameUz: "Ellikkala", lat: 41.6000, lon: 61.1667 },
        { name: "Gurlen", nameUz: "Gurlen", lat: 41.5167, lon: 61.0500 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.6167, lon: 61.1833 },
        { name: "Turtkul", nameUz: "To'rtko'l", lat: 41.5500, lon: 61.0100 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.5833, lon: 61.1500 },
      ]},
      { name: "Kegeyli", nameUz: "Kegeyli tumani", towns: [
        { name: "Kegeyli", nameUz: "Kegeyli", lat: 42.7667, lon: 59.6000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.7833, lon: 59.6167 },
        { name: "Chimboy", nameUz: "Chimboy", lat: 42.9333, lon: 59.7833 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 42.7500, lon: 59.5833 },
      ]},
      { name: "Moynaq", nameUz: "Mo'ynoq tumani", towns: [
        { name: "Moynaq", nameUz: "Mo'ynoq", lat: 43.7667, lon: 59.0333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 43.7833, lon: 59.0500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 43.7500, lon: 59.0167 },
      ]},
      { name: "Nukus (rural)", nameUz: "Nukus tumani", towns: [
        { name: "Junaydarya", nameUz: "Junaydarya", lat: 42.3833, lon: 59.7167 },
        { name: "Qoratov", nameUz: "Qoratov", lat: 42.4000, lon: 59.6833 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.4167, lon: 59.7333 },
      ]},
      { name: "Qanliqol", nameUz: "Qanliko'l tumani", towns: [
        { name: "Qanliqol", nameUz: "Qanliko'l", lat: 43.0667, lon: 58.9000 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 43.0833, lon: 58.9167 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 43.0500, lon: 58.8833 },
      ]},
      { name: "Qongirot", nameUz: "Qo'ng'irot tumani", towns: [
        { name: "Qongirot", nameUz: "Qo'ng'irot", lat: 43.0722, lon: 58.8972 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 43.0833, lon: 58.9167 },
        { name: "Qanliqol", nameUz: "Qanliko'l", lat: 43.0667, lon: 58.9000 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 43.0500, lon: 58.8833 },
      ]},
      { name: "Qaraozak", nameUz: "Qorao'zak tumani", towns: [
        { name: "Qaraozak", nameUz: "Qorao'zak", lat: 43.4333, lon: 60.0333 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 43.4500, lon: 60.0500 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 43.4167, lon: 60.0167 },
      ]},
      { name: "Shumanay", nameUz: "Shumanay tumani", towns: [
        { name: "Shumanay", nameUz: "Shumanay", lat: 42.3167, lon: 59.3167 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.3333, lon: 59.3333 },
        { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 42.3000, lon: 59.3000 },
      ]},
      { name: "Taxiatash", nameUz: "Taxiatosh tumani", towns: [
        { name: "Taxiatash", nameUz: "Taxiatosh", lat: 42.5178, lon: 59.8875 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 42.5333, lon: 59.9000 },
        { name: "Nukus", nameUz: "Nukus", lat: 42.4619, lon: 59.6166 },
      ]},
      { name: "Turtkul", nameUz: "To'rtko'l tumani", towns: [
        { name: "Turtkul", nameUz: "To'rtko'l", lat: 41.5500, lon: 61.0100 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.5667, lon: 61.0267 },
        { name: "Ellikqala", nameUz: "Ellikkala", lat: 41.6000, lon: 61.1667 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.5333, lon: 60.9933 },
      ]},
      { name: "Xojayli", nameUz: "Xo'jayli tumani", towns: [
        { name: "Xojayli", nameUz: "Xo'jayli", lat: 41.9658, lon: 60.3778 },
        { name: "Yangiobod", nameUz: "Yangiobod", lat: 41.9833, lon: 60.3933 },
        { name: "Qorabog'", nameUz: "Qorabog'", lat: 41.9500, lon: 60.3633 },
        { name: "Gurlan", nameUz: "Gurlan", lat: 41.8333, lon: 60.3333 },
      ]},
    ],
  },
];
