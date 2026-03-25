import styled from "styled-components";
import { useParams } from "react-router-dom";
import { Product_Detail } from "../Data/Product_list";
import Imformation from "./Imformation";

export const Solo = () => {
  const { id } = useParams();

  const orderWhatsApp = (product) => {
    let message = `Hello, I want to order:

Product: ${product.title}
Price: ${product.price}
SKU: ${product.SKU}

My Name: 
My Address:
`;

    let url = "https://wa.me/923012468434?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
  };

  const product = Product_Detail.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <Wrapper>
      <div className="container">
        {/* Image Section */}
        <div className="image-section">
          <img src={product.image} alt={product.title} />
        </div>

        {/* Detail Section */}
        <div className="detail-section">
          <h1>{product.title}</h1>
          <p className="price">{product.price}</p>
          <p className="sku">SKU: {product.SKU}</p>
          <p className="desc">{product.detail}</p>

          <Imformation />

          <button onClick={() => orderWhatsApp(product)}>Order Now</button>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 50px 5%;
  background: #f9f9f9;

  .container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    background: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    align-items: start;
  }

  .image-section {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .image-section img {
    width: 100%;
    max-width: 400px;
    border-radius: 10px;
    object-fit: contain;
    transition: 0.3s;
  }

  .image-section img:hover {
    transform: scale(1.05);
  }

  .detail-section {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 12px;
  }

  .detail-section h1 {
    font-size: 28px;
    margin-bottom: 10px;
  }

  .price {
    font-size: 22px;
    color: green;
    font-weight: bold;
  }

  .sku {
    font-size: 14px;
    color: gray;
  }

  .desc {
    line-height: 1.6;
    margin-bottom: 15px;
  }

  button {
    padding: 12px 25px;
    background: black;
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    transition: 0.3s;
    font-size: 16px;
    width: fit-content;
  }

  button:hover {
    background: #333;
    transform: translateY(-2px);
  }

  /* Tablet / Mobile Responsive */
  @media (max-width: 1024px) {
    .container {
      grid-template-columns: 1fr;
      padding: 25px;
      gap: 25px;
    }

    .image-section img {
      max-width: 100%;
      height: auto;
    }
  }

  @media (max-width: 768px) {
    padding: 40px 5%;

    .detail-section h1 {
      font-size: 24px;
    }

    .price {
      font-size: 20px;
    }

    .desc {
      font-size: 15px;
    }

    button {
      font-size: 15px;
      padding: 10px 20px;
    }
  }

  @media (max-width: 480px) {
    padding: 20px 1%;

    .container {
      padding: 20px;
      gap: 20px;
    }

    .detail-section h1 {
      font-size: 20px;
    }

    .price {
      font-size: 18px;
    }

    .desc {
      font-size: 10px;
    }

    button {
      font-size: 14px;
      padding: 10px 18px;
    }
  }
`;
export default Solo;