import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import "../ui/Collection.css";

// One entry per card. Images: public/images/collections/collection-1.jpg ... collection-13.jpg
// Clicking a card opens /collections/<handle>
const COLLECTIONS = [
  { handle: "clothing-and-accessories", title: "Clothing and Accessories", count: 10 },
  { handle: "computers-and-printers", title: "Computers and Printers", count: 10 },
  { handle: "food-and-gift-baskets", title: "Food and Gift Baskets", count: 9 },
  { handle: "furniture", title: "Furniture", count: 10 },
  { handle: "gift-cards-and-tickets", title: "Gift Cards and Tickets", count: 10 },
  { handle: "goods-for-children", title: "Goods for Children", count: 10 },
  { handle: "health-and-beauty", title: "Health and Beauty", count: 9 },
  { handle: "home-and-decor", title: "Home and Decor", count: 10 },
  { handle: "frontpage", title: "Jewelry", count: 10 },
  { handle: "office-products", title: "Office Products", count: 9 },
  { handle: "pet-supplies", title: "Pet Supplies", count: 9 },
  { handle: "sale", title: "Sale", count: 10 },
  { handle: "sport-and-fitness", title: "Sport and Fitness", count: 10 },
];

export default function Collection() {
  return (
    <section className="collections">
      <Container>
        <h1 className="collections__title">Collections</h1>

        <ul className="collections__grid">
          {COLLECTIONS.map(({ handle, title, count }, index) => (
            <li key={handle}>
              <Link to={`/collections/${handle}`} className="collection-card">
                <span className="collection-card__media">
                  <img
                    src={`/images/collections/collection-${index + 1}.jpg`}
                    alt=""
                    loading="lazy"
                  />
                </span>
                <h2 className="collection-card__title">{title}</h2>
                <p className="collection-card__count">
                  {count} {count === 1 ? "product" : "products"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}