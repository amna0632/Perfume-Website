import styled from "styled-components";
import { FaWhatsapp } from "react-icons/fa";

export const Whatsapp = () => {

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

  return (
    <Wrapper>
      <button className="whatsapp_btn" >
        <FaWhatsapp className="icon" onClick={() => orderWhatsApp("THE BLUE")}/>
      </button>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .whatsapp_btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #25D366;
    border: none;
    border-radius: 50%;
    padding: 15px;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  }

  .icon {
    font-size: 28px;
    color: white;
  }

  .whatsapp_btn:hover {
    transform: scale(1.1);
  }
`;

export default Whatsapp;