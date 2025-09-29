import './css/style.css'
const Blog = () => {
      const cars = [
        {
            title: '2023 Tata Harrier XZA+',
            imageSrc: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/32958/harrier-exterior-right-front-three-quarter-53.jpeg?q=80',
            specs: '18,000 km | Automatic | Diesel',
            price: '₹ 22,50,000',
            detailsLink: '#',
            isAvailable: true
        },
        {
            title: '2022 Hyundai Creta SX(O)',
            imageSrc: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Creta/8667/1744607863052/front-left-side-47.jpg',
            specs: '25,000 km | Automatic | Petrol',
            price: '₹ 17,80,000',
            detailsLink: '#',
            isAvailable: false
        },
        {
            title: '2023 Kia Seltos GTX+',
            imageSrc: 'https://imgd.aeplcdn.com/0X0/n/cw/ec/33372/seltos-exterior-right-front-three-quarter.jpeg?q=85',
            specs: '12,500 km | Automatic | Petrol',
            price: '₹ 19,20,000',
            detailsLink: '#',
            isAvailable: true
        },
        {
            title: '2024 Mahindra Scorpio-N',
            imageSrc: 'data:image/jpeg;base64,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',
            specs: '9,000 km | Manual | Diesel',
            price: '₹ 24,00,000',
            detailsLink: '#',
            isAvailable: false
        },
        {
            title: '2023 Maruti Suzuki Vitara Brezza',
            imageSrc: 'https://wallpaperaccess.com/full/6905958.jpg',
            specs: '15,000 km | Automatic | Petrol',
            price: '₹ 11,50,000',
            detailsLink: '#',
            isAvailable: true 
        }
    ];
  return (
    <section id="inventory">
      <div className="container">
        <h2>Featured Inventory</h2>
        <div className="inventory-container">
          {cars.map((car) => (
            car.isAvailable && (
              <div key={car.title} className="vehicle-tile">
                <img src={car.imageSrc} alt={car.name} />
                <div className="vehicle-tile-content">
                  <h3>{car.title}</h3>
                  <p className="details">{car.specs}</p>
                  <p className="price">{car.price}</p>
                  <a href={car.detailsLink} target="_blank" className="details-link">View Details →</a>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
};
export default Blog;