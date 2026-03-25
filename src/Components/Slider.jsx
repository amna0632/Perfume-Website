import styled from "styled-components";

export const Slider = () => {
    return (
        <Wrapper>
            <div className="container">
                <div className="text">
                    <h1>
                    FRESH SHOPPING 
                    <span className="gap"></span> 
                    $ GET 10% OFF YOUR FIRST ORDERS $
                    <span className="gap_1" ></span> 
                    WELCOME TO THE AURA

                     <span className="gap_1"></span> 
                    $ GET 10% OFF YOUR FIRST ORDERS $
                    <span className="gap_1"></span> 
                    WELCOME TO THE AURA


                     <span className="gap"></span> 
                    $ GET 10% OFF YOUR FIRST ORDERS $
                    <span className="gap_1"></span> 
                    WELCOME TO THE AURA


                       <span className="gap"></span> 
                    $ GET 10% OFF YOUR FIRST ORDERS $
                    <span className="gap_1"></span> 
                    WELCOME TO THE AURA

                       <span className="gap"></span> 
                    $ GET 10% OFF YOUR FIRST ORDERS $
                    <span className="gap_1"></span> 
                    WELCOME TO THE AURA
                  
                    </h1>
                </div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.section`
.container {
    width: 100%;
    height: 80px;
    background-color: black;
    // color: white;
    color : #ff6f61; 
    display: flex;
    justify-content: center;
    align-items: center;
}

.text {
animation : moveto 45s linear infinite ;
}

.text h1 {
  color: white;
  font-size: 20px;
  margin: 0;
  white-space: nowrap;

}

.gap {
  display: inline-block;
  width: 70px;  
}

.gap_1 {
  display: inline-block;
  width: 70px;
 

}
  .gap_1  span {
  color :  #ff6f61; 
  }


@keyframes moveto {
0% {
transform : translateX(100%)
}

100% {
transform : translateX(-100%)
}
}

@media (max-width: 600px) {
    .container {
        height: 50px;
    }

    .text {
        animation: moveto 18s linear infinite; /* faster for small screen */
    }

    .text h1 {
        font-size: 14px;
    }

    .gap {
        width: 25px;
    }
}


`;

export default Slider;