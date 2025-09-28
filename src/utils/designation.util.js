 const rentals = [
    {
      heading: 'Khatu Shyam Ji Darshan',
      from: 'Delhi',
      to: 'Khatu Shyam, Rajasthan',
      price: 3500,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes additional mileage over 300km (₹10/km extra).',
      text: 'Discover the divine aura of the Khatu Shyam Ji Temple, one of the most revered pilgrimage sites in Rajasthan. Dedicated to Lord Krishna’s manifestation as Shyam Baba, the temple is a spiritual haven where faith, devotion, and peace converge. Pilgrims from across India visit to seek blessings, chant hymns, and experience the powerful energy of this sacred place. Whether for prayer, inner peace, or cultural exploration, a visit to Khatu Shyam Ji Temple is a soul-enriching journey.',
      img1: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=600', // Temple
      img2: 'https://images.pexels.com/photos/2686558/pexels-photo-2686558.jpeg?auto=compress&cs=tinysrgb&w=600', // Religious site
    },
    {
      heading: 'Manali',
      from: 'Delhi',
      to: 'Manali, Himachal Pradesh',
      price: 12000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, driver allowance, and roadside assistance. Excludes meals and overnight stays.',
      text: 'Nestled in the majestic Himalayas, Manali is a breathtaking hill station that blends adventure, nature, and serenity. From snow-capped peaks and lush valleys to riverside charm, Manali offers something for every traveler. Whether you seek thrilling activities like paragliding, river rafting, and skiing, or simply wish to unwind amid apple orchards and scenic landscapes, Manali is the perfect destination for both adventure and relaxation..',
      img1: 'https://images.pexels.com/photos/2618804/pexels-photo-2618804.jpeg?auto=compress&cs=tinysrgb&w=600', // Mountains
      img2: 'https://images.pexels.com/photos/2686558/pexels-photo-2686558.jpeg?auto=compress&cs=tinysrgb&w=600', // Manali landscape
    },
    {
      heading: 'Jaipur – The Pink City',
      from: 'Delhi',
      to: 'Jaipur, Rajasthan',
      price: 5000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes entry fees to monuments.',
      text: 'Discover the Pink City, a dazzling blend of history, architecture, and culture. Explore magnificent forts, royal palaces, bustling bazaars, and vibrant traditions that bring Jaipur to life. From the iconic Hawa Mahal to the grand Amber Fort, every corner tells a story of Rajasthan’s rich heritage..',
      img1: 'https://images.unsplash.com/photo-1603262110263-fb8832fdc7fa?auto=format&fit=crop&w=600', // Amber Fort
      img2: 'https://images.unsplash.com/photo-1580130775562-0a6b4a6506b1?auto=format&fit=crop&w=600', // Jaipur city
    },
    {
      heading: 'Varanasi – The Spiritual Heart of India',
      from: 'Delhi',
      to: 'Varanasi, Uttar Pradesh',
      price: 15000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes adventure activity fees.',
      text:'Experience the timeless charm of Varanasi, where spirituality flows along the sacred ghats of the Ganges. Wander through ancient temples, witness rituals that have endured for centuries, and immerse yourself in the soulful rhythm of this holy city.',
      img1: 'https://images.unsplash.com/photo-1569152811496-c6d7e8f0e7f8?auto=format&fit=crop&w=600', // Ganges River
      img2: 'https://images.unsplash.com/photo-1599383303175-2b3ca856a714?auto=format&fit=crop&w=600', // Varanasi ghats
    },
    {
      heading: 'Uttarakhand',
      from: 'Delhi',
      to: 'Rishikesh, Uttarakhand',
      price: 8000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes adventure activity fees.',
      text: 'Enjoy the serene beauty of Rishikesh, nestled along the banks of the Ganges. Known as the yoga capital of the world, it offers spiritual retreats, meditation centers, and breathtaking landscapes, making it perfect for relaxation, adventure, and self-discovery.',
      img1: 'https://images.unsplash.com/photo-1622559468286-36a4f11581ed?auto=format&fit=crop&w=600', // Rishikesh
      img2: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // Uttarakhand landscape
    },
    {
      heading: 'Vrindavan',
      from: 'Delhi',
      to: 'Vrindavan, Uttar Pradesh',
      price: 4000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes temple donations.',
      text: 'Visit the divine town of Vrindavan, known for Lord Krishna’s legacy.',
      img1: 'https://images.unsplash.com/photo-1599383303175-2b3ca856a714?auto=format&fit=crop&w=600', // Temple
      img2: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // Religious site
    },
    {
      heading: 'Ujjain',
      from: 'Delhi',
      to: 'Ujjain, Madhya Pradesh',
      price: 14000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes overnight stays.',
      text: 'Explore the ancient city of Ujjain, home to the Mahakaleshwar Temple.',
      img1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // Temple
      img2: 'https://images.unsplash.com/photo-1599383303175-2b3ca856a714?auto=format&fit=crop&w=600', // Religious site
    },
    {
      heading: 'Patna',
      from: 'Delhi',
      to: 'Patna, Bihar',
      price: 16000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes return trip.',
      text: 'Discover Patna’s rich history and cultural heritage.',
      img1: 'https://images.unsplash.com/photo-1593697821352-94e53c9c4cd0?auto=format&fit=crop&w=600', // Historical site
      img2: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // City view
    },
    {
      heading: 'Lucknow',
      from: 'Delhi',
      to: 'Lucknow, Uttar Pradesh',
      price: 9000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes monument entry fees.',
      text: 'Experience the charm of Lucknow’s nawabi culture and cuisine.',
      img1: 'https://images.unsplash.com/photo-1593697821352-94e53c9c4cd0?auto=format&fit=crop&w=600', // Bara Imambara
      img2: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // Lucknow city
    },
    {
      heading: 'Chandigarh',
      from: 'Delhi',
      to: 'Chandigarh',
      price: 6000,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes parking fees.',
      text: 'Visit Chandigarh, the beautifully planned city with modern architecture.',
      img1: 'https://images.unsplash.com/photo-1593697821352-94e53c9c4cd0?auto=format&fit=crop&w=600', // Rock Garden
      img2: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600', // Cityscape
    },
    {
      heading: 'Mussoorie',
      from: 'Delhi',
      to: 'Mussoorie, Uttarakhand',
      price: 8500,
      priceDetails: 'Includes GST, fuel, insurance, tolls, and driver allowance. Excludes cable car fees.',
      text: 'Enjoy the queen of hills, Mussoorie, with its scenic beauty and cool climate.',
      img1: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=600', // Hills
      img2: 'https://images.unsplash.com/photo-1622812131889-f7c61b3a8363?auto=format&fit=crop&w=600', // Mussoorie view
    },
  ];

  export default rentals